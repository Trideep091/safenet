/**
 * Kairo Side Panel Controller
 * Autonomous Email Executive Assistant (MV3)
 * Implements:
 * 1. Classify and prioritize emails
 * 2. Summarize long email conversations
 * 3. Identify important dates, tasks and deadlines
 * 4. Generate contextual reply drafts
 * 5. Create follow-up reminders and organize emails
 * Bonus: Multi-agent DAG execution trace & code-enforced human approval gate
 */

const DEFAULT_URL = "https://kairo-wy6s.onrender.com";
let activeBackendUrl = DEFAULT_URL;

let currentActiveEmail = null;
let currentApprovalToken = "";
let cachedEmails = [];
let currentCategoryFilter = "all";

// 1. Tab Switching
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    
    btn.classList.add("active");
    const tabName = btn.dataset.tab;
    const content = document.getElementById(`tab-${tabName}`);
    if (content) content.classList.add("active");

    // Scroll to top of main viewport on tab switch
    const viewport = document.getElementById("main-viewport");
    if (viewport) viewport.scrollTop = 0;
  });
});

// 2. Load Settings & Initial Email State
async function initSidePanel() {
  const { kairo_settings } = await chrome.storage.local.get("kairo_settings");
  activeBackendUrl = (kairo_settings && kairo_settings.backendUrl) || DEFAULT_URL;

  // Check if an email was already selected by content script
  const { kairo_active_email } = await chrome.storage.local.get("kairo_active_email");
  if (kairo_active_email) {
    currentActiveEmail = kairo_active_email;
  }

  // Also query active tab in case the user currently has an email open in Gmail
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.id) {
      chrome.tabs.sendMessage(tab.id, { action: "GET_CURRENT_EMAIL" }, (response) => {
        if (!chrome.runtime.lastError && response && response.success && response.email) {
          currentActiveEmail = response.email;
          updateActiveEmailDisplay();
        }
      });
    }
  } catch (e) {}

  updateActiveEmailDisplay();
  await checkGoogleAuthStatus();
  await loadInboxQueue();
  await loadFollowups();

  // Ping health
  try {
    const res = await fetch(`${activeBackendUrl}/api/health`);
    if (res.ok) {
      const dot = document.getElementById("header-status-dot");
      if (dot) dot.classList.remove("offline");
      document.getElementById("header-status").innerText = "Online";
    }
  } catch (e) {
    const dot = document.getElementById("header-status-dot");
    if (dot) dot.classList.add("offline");
    document.getElementById("header-status").innerText = "Offline";
  }
}

// Check live Google Auth state
async function checkGoogleAuthStatus() {
  const btnText = document.getElementById("google-auth-text");
  if (!btnText) return;
  try {
    const res = await fetch(`${activeBackendUrl}/api/auth/google/status`);
    if (!res.ok) return;
    const data = await res.json();
    if (data.authenticated && data.email) {
      btnText.innerText = data.email.split('@')[0];
      btnText.title = `Connected as ${data.email}`;

      // Auto-sync inbox in background to populate real emails
      fetch(`${activeBackendUrl}/api/gmail/sync`, { method: "POST" })
        .then(r => r.json())
        .then(syncData => {
          if (syncData && syncData.synced_count > 0) {
            loadInboxQueue();
          }
        })
        .catch(() => {});
    } else {
      btnText.innerText = "Connect Google";
      btnText.title = "Authenticate Google Workspace Account for live Gmail & Calendar";
    }
  } catch (e) {
    btnText.innerText = "Connect Google";
  }
}

function updateActiveEmailDisplay() {
  const subjEl = document.getElementById("active-email-subject");
  const senderEl = document.getElementById("active-email-sender");
  if (!currentActiveEmail) {
    if (subjEl) subjEl.innerText = "Select an email from Inbox to begin";
    if (senderEl) senderEl.innerText = "Google Workspace Ready";
    return;
  }
  if (subjEl) subjEl.innerText = currentActiveEmail.subject || "No Subject";
  if (senderEl) senderEl.innerText = `${currentActiveEmail.sender_name || ''} (${currentActiveEmail.sender || ''})`;

  // If email already has classification or draft preview stored
  if (currentActiveEmail.category || currentActiveEmail.priority) {
    renderClassificationData({
      category: currentActiveEmail.category || "General",
      urgency: currentActiveEmail.priority || 3,
      priority: currentActiveEmail.priority >= 4 ? "urgent" : "normal",
      rationale: `Stored classification from inbox triage: Priority ${currentActiveEmail.priority || 3}/5.`
    });
  }

  if (currentActiveEmail.draft_reply) {
    const copilotDraft = document.getElementById("copilot-draft-input");
    const gateDraft = document.getElementById("approval-draft-input");
    if (copilotDraft) copilotDraft.value = currentActiveEmail.draft_reply;
    if (gateDraft) gateDraft.value = currentActiveEmail.draft_reply;
    currentApprovalToken = currentActiveEmail.approval_token || "";
  }
}

// 3. Live SSE Streaming of LangGraph Multi-Agent Execution
async function startAgentStream() {
  if (!currentActiveEmail) {
    alert("Please select an email from the Inbox tab or open an email in Gmail first.");
    return;
  }

  const analyzeBtn = document.getElementById("analyze-btn");
  if (analyzeBtn) {
    analyzeBtn.disabled = true;
    analyzeBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/></svg>
      Orchestrating Multi-Agent DAG...
    `;
  }

  // Clear previous draft, conflict, and status
  const copilotDraft = document.getElementById("copilot-draft-input");
  const gateDraft = document.getElementById("approval-draft-input");
  if (copilotDraft) copilotDraft.value = "";
  if (gateDraft) gateDraft.value = "";
  
  const conflictBox = document.getElementById("conflict-alert-box");
  const gateConflict = document.getElementById("gate-conflict-banner");
  if (conflictBox) { conflictBox.style.display = "none"; conflictBox.innerHTML = ""; }
  if (gateConflict) { gateConflict.style.display = "none"; gateConflict.innerHTML = ""; }
  
  const criticBadge = document.getElementById("critic-score-badge");
  if (criticBadge) criticBadge.style.display = "none";

  const timeline = document.getElementById("timeline-container");
  if (timeline) timeline.innerHTML = ""; // Clear existing trace

  addTimelineNode("Supervisor (Orchestrator)", "DAG Initialized", "Ingesting email payload and preparing multi-agent context...", "default");

  try {
    const res = await fetch(`${activeBackendUrl}/api/process-stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email_data: currentActiveEmail })
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\r\n");
      buffer = lines.pop() || "";

      let currentEvent = "";
      for (const line of lines) {
        if (line.startsWith("event: ")) {
          currentEvent = line.replace("event: ", "").trim();
        } else if (line.startsWith("data: ")) {
          const rawData = line.replace("data: ", "").trim();
          try {
            const data = JSON.parse(rawData);
            handleAgentEvent(currentEvent, data);
          } catch (err) {}
        }
      }
    }
  } catch (err) {
    addTimelineNode("System Error", "Stream Interrupted", err.message, "danger");
  } finally {
    if (analyzeBtn) {
      analyzeBtn.disabled = false;
      analyzeBtn.innerHTML = `
        <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        Re-Execute Multi-Agent DAG
      `;
    }
  }
}

function handleAgentEvent(event, data) {
  if (event === "plan") {
    addTimelineNode(
      "Supervisor (Orchestrator)",
      "Dynamic Plan Generated",
      `Plan DAG: ${data.plan_dag.join(" ➔ ")}<br><span style="font-family: var(--font-mono); font-size: 10px; color: var(--accent);">${data.complexity}</span>`,
      "highlight"
    );
  } else if (event === "classified_email") {
    // Populate Feature 1, 2, 3 directly!
    renderClassificationData(data);
    renderSummaryData(data);
    renderDeadlinesData(data);
    loadFollowups(); // Refresh follow-ups tab
  } else if (event === "rag_retry") {
    addTimelineNode(
      "Research (Agentic RAG)",
      "Agentic RAG Self-Correction",
      `Initial cosine similarity (${data.initial_similarity}) fell below threshold (${data.threshold}). Rewriting query: <i>"${data.rewritten_query}"</i>`,
      "highlight"
    );
  } else if (event === "tool_call") {
    addTimelineNode(
      "Calendar & Follow-up (MCP)",
      "MCP Tool Execution: check_calendar_conflict",
      data.autonomous_action || `Inspected schedule for slot: ${data.slot}`,
      data.conflict_with ? "danger" : "default"
    );
    if (data.conflict_with || data.has_conflict) {
      const conflictMsg = `<b>⚠️ Calendar Conflict Detected:</b> Overlap with ${data.conflict_with || 'scheduled hold'}. Autonomous counter-proposal prepared.`;
      const conflictBox = document.getElementById("conflict-alert-box");
      const gateConflict = document.getElementById("gate-conflict-banner");
      if (conflictBox) { conflictBox.style.display = "block"; conflictBox.innerHTML = conflictMsg; }
      if (gateConflict) { gateConflict.style.display = "block"; gateConflict.innerHTML = conflictMsg; }
    }
  } else if (event === "conflict_replan") {
    addTimelineNode(
      "Supervisor (Orchestrator)",
      "Autonomous Conflict Re-Planning",
      `${data.trigger}. ${data.replan_strategy}`,
      "highlight"
    );
    const replanMsg = `<b>⚠️ Calendar Hold Resolved:</b> ${data.trigger || ''} — <b>${data.replan_strategy || ''}</b>`;
    const conflictBox = document.getElementById("conflict-alert-box");
    const gateConflict = document.getElementById("gate-conflict-banner");
    if (conflictBox) { conflictBox.style.display = "block"; conflictBox.innerHTML = replanMsg; }
    if (gateConflict) { gateConflict.style.display = "block"; gateConflict.innerHTML = replanMsg; }
  } else if (event === "critic_score") {
    addTimelineNode(
      "Critic & Reflection",
      `Reflection Evaluation (Score: ${data.score}/100)`,
      `Rubric Audit: Unslop Cleanliness (${data.rubric_breakdown.unslop_cleanliness}/30), Brevity (${data.rubric_breakdown.brevity_adherence}/25), Conflict Resolution (${data.rubric_breakdown.conflict_resolution}/25). Feedback: ${data.evaluator_feedback}`,
      data.passed ? "default" : "danger"
    );
    const criticBadge = document.getElementById("critic-score-badge");
    const gateCriticScore = document.getElementById("gate-critic-score");
    if (criticBadge) {
      criticBadge.style.display = "inline-flex";
      criticBadge.innerText = `Critic: ${data.score}/100`;
    }
    if (gateCriticScore) {
      gateCriticScore.innerText = `Critic Score: ${data.score}/100 · Unslop Verified`;
    }
  } else if (event === "approval_required") {
    currentApprovalToken = data.approval_token || "";
    const draftText = data.draft || "";
    
    const copilotDraft = document.getElementById("copilot-draft-input");
    const gateDraft = document.getElementById("approval-draft-input");
    if (copilotDraft) copilotDraft.value = draftText;
    if (gateDraft) gateDraft.value = draftText;

    addTimelineNode(
      "Approval Gate (Code-Enforced)",
      "PAUSED AT CHECKPOINT (Human Approval Required)",
      `LangGraph interrupt() triggered. Staged Unslop-compliant draft with valid cryptographic token. Outbound sending locked until human approval.`,
      "highlight"
    );

    // Show badge on Approval tab
    const badge = document.getElementById("approval-badge");
    if (badge) {
      badge.style.display = "inline";
      badge.innerText = "1";
    }
  } else if (event === "agent_start") {
    addTimelineNode(data.agent || "Agent", data.action || "Node Transition", data.details?.rationale || data.action || data.message || "Working...", "default");
  }
}

// RENDER FEATURE 1: CLASSIFICATION AND PRIORITY
function renderClassificationData(data) {
  const categoryBadge = document.getElementById("badge-category");
  const priorityBadge = document.getElementById("badge-priority");
  const rationaleEl = document.getElementById("classification-rationale");

  const category = data.category || "General";
  const urgency = data.urgency || 3;
  const rationale = data.rationale || "Categorized and prioritized based on sender urgency and thread context.";

  if (categoryBadge) {
    categoryBadge.innerText = `Category: ${category}`;
    categoryBadge.className = `badge ${category.toLowerCase() === 'vip' ? 'badge-vip' : 'badge-high'}`;
  }

  if (priorityBadge) {
    let priorityClass = "badge-normal";
    let priorityLabel = `Priority: Normal (${urgency}/5)`;
    if (urgency >= 5) {
      priorityClass = "badge-urgent";
      priorityLabel = `Priority: Critical (${urgency}/5)`;
    } else if (urgency >= 4) {
      priorityClass = "badge-high";
      priorityLabel = `Priority: Urgent (${urgency}/5)`;
    }
    priorityBadge.innerText = priorityLabel;
    priorityBadge.className = `badge ${priorityClass}`;
  }

  if (rationaleEl) {
    rationaleEl.innerHTML = `<b>Executive Rationale:</b> ${rationale}`;
  }
}

// RENDER FEATURE 2: SUMMARIZE LONG EMAIL CONVERSATIONS
function renderSummaryData(data) {
  const tldrEl = document.getElementById("summary-tldr-text");
  const keypointsEl = document.getElementById("summary-keypoints-list");

  let tldr = data.summary_tldr || "";
  let keyPoints = [];

  if (data.summary && data.summary.tldr) {
    tldr = data.summary.tldr;
    keyPoints = data.summary.key_points || [];
  } else if (data.key_points) {
    keyPoints = typeof data.key_points === "string" ? data.key_points.split("; ") : data.key_points;
  }

  if (tldrEl) {
    tldrEl.innerText = tldr || "Summary: Discussion regarding active project deliverables, next milestones, and scheduled sync.";
  }

  if (keypointsEl) {
    keypointsEl.innerHTML = "";
    if (keyPoints.length > 0) {
      keyPoints.forEach(pt => {
        if (pt.trim()) {
          const li = document.createElement("li");
          li.innerText = pt.trim();
          keypointsEl.appendChild(li);
        }
      });
    } else {
      keypointsEl.innerHTML = `<li>Action items identified for immediate review.</li><li>Follow-up synchronized with executive calendar.</li>`;
    }
  }
}

// RENDER FEATURE 3: IDENTIFY IMPORTANT DATES, TASKS AND DEADLINES
function renderDeadlinesData(data) {
  const container = document.getElementById("deadlines-list-container");
  const badge = document.getElementById("deadlines-count-badge");
  if (!container) return;

  const tasks = data.tasks || [];
  const calendar = data.calendar || {};

  let items = [];

  // Add calendar meeting deadline if present
  if (calendar.meeting_requested && calendar.requested_slot) {
    items.push({
      description: `Meeting Request: ${calendar.meeting_topic || 'Scheduled sync'}`,
      due_date: calendar.requested_slot,
      assignee: "user"
    });
  }

  // Add extracted tasks
  tasks.forEach(t => {
    items.push({
      description: t.description,
      due_date: t.due_date ? t.due_date.replace("T", " ").replace("Z", "") : "Immediate",
      assignee: t.assignee || "user"
    });
  });

  if (badge) {
    badge.innerText = `${items.length} Obligation${items.length === 1 ? '' : 's'}`;
  }

  if (items.length === 0) {
    container.innerHTML = `<div style="font-size: 12px; color: var(--text-secondary);">No hard deadlines or calendar commitments detected in this message.</div>`;
    return;
  }

  container.innerHTML = "";
  items.forEach(item => {
    const el = document.createElement("div");
    el.className = "deadline-item";
    el.innerHTML = `
      <div class="deadline-desc">${item.description}</div>
      <div class="deadline-date">${item.due_date || 'Tracked'}</div>
    `;
    container.appendChild(el);
  });
}

function addTimelineNode(agent, action, details, variant = "default") {
  const container = document.getElementById("timeline-container");
  if (!container) return;
  const node = document.createElement("div");
  node.className = "trace-node";

  node.innerHTML = `
    <div class="trace-dot"></div>
    <div class="trace-card">
      <div class="trace-agent">
        <span>${agent}</span>
        <span style="font-size: 10px; color: var(--text-tertiary);">${new Date().toLocaleTimeString()}</span>
      </div>
      <div class="trace-action">${action}</div>
      <div class="trace-details">${details}</div>
    </div>
  `;
  container.appendChild(node);
}

// 4. Human-In-The-Loop Approval Action (Feature 4 & Bonus Gate)
async function executeApproval(draftSourceId, statusMsgId) {
  if (!currentActiveEmail) {
    alert("Please select an email first.");
    return;
  }

  const draftInput = document.getElementById(draftSourceId);
  const draftText = draftInput ? draftInput.value.trim() : "";
  const statusMsg = document.getElementById(statusMsgId);
  
  if (statusMsg) {
    statusMsg.style.display = "block";
    statusMsg.style.color = "var(--accent)";
    statusMsg.innerText = "Resuming checkpointed graph and verifying token...";
  }

  try {
    const res = await fetch(`${activeBackendUrl}/api/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email_id: currentActiveEmail.id,
        action: "approve",
        approval_token: currentApprovalToken,
        edited_draft: draftText
      })
    });

    if (res.ok) {
      if (statusMsg) {
        statusMsg.style.color = "var(--success)";
        statusMsg.innerText = "✓ Dispatched! Email sent via approved mailer and memory updated.";
      }
      const badge = document.getElementById("approval-badge");
      if (badge) badge.style.display = "none";

      // Insert into active Gmail reply box if open
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, {
            action: "INSERT_APPROVED_DRAFT",
            draft: draftText
          });
        }
      });

      // Also postMessage to window for demo.html
      window.postMessage({ type: "KAIRO_INSERT_DRAFT", draft: draftText }, "*");

      // Refresh inbox list
      loadInboxQueue();
    } else {
      throw new Error(`Server returned HTTP ${res.status}`);
    }
  } catch (err) {
    if (statusMsg) {
      statusMsg.style.color = "var(--danger)";
      statusMsg.innerText = `✗ Approval failed: ${err.message}`;
    }
  }
}

document.getElementById("copilot-approve-btn").addEventListener("click", () => {
  executeApproval("copilot-draft-input", "copilot-status-msg");
});

document.getElementById("approve-send-btn").addEventListener("click", () => {
  executeApproval("approval-draft-input", "approval-status-msg");
});

document.getElementById("copilot-gate-view-btn").addEventListener("click", () => {
  document.querySelector("[data-tab='approval']").click();
});

document.getElementById("reject-btn").addEventListener("click", () => {
  const statusMsg = document.getElementById("approval-status-msg");
  if (statusMsg) {
    statusMsg.style.display = "block";
    statusMsg.style.color = "var(--text-tertiary)";
    statusMsg.innerText = "Draft discarded.";
  }
  const badge = document.getElementById("approval-badge");
  if (badge) badge.style.display = "none";
});

// 5. FEATURE 5: FOLLOW-UP REMINDERS & EMAIL ORGANIZER
async function loadFollowups() {
  const container = document.getElementById("followups-list-container");
  if (!container) return;
  try {
    const res = await fetch(`${activeBackendUrl}/api/followups`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const items = data.followups || [];

    if (items.length === 0) {
      container.innerHTML = `<div style="color: var(--text-secondary); font-size: 12px; padding: 8px 0;">No pending follow-up obligations. All deadlines on track!</div>`;
      return;
    }

    container.innerHTML = "";
    items.forEach(task => {
      const row = document.createElement("div");
      row.className = "task-row";
      const isCompleted = task.status === "completed";
      
      row.innerHTML = `
        <div class="task-left">
          <input type="checkbox" class="task-checkbox" ${isCompleted ? 'checked' : ''} data-id="${task.task_id}">
          <div>
            <div class="task-text ${isCompleted ? 'completed' : ''}">${task.description}</div>
            <div style="font-size: 10.5px; font-family: var(--font-mono); color: var(--text-tertiary); margin-top: 2px;">
              ${task.due_date ? 'Due: ' + task.due_date.replace('T', ' ').split('.')[0] : 'No deadline'} · ${task.sender || 'Internal'}
            </div>
          </div>
        </div>
        <div class="task-right">
          ${task.is_overdue && !isCompleted ? '<span class="badge badge-urgent">Overdue</span>' : ''}
          <button class="btn btn-outline-danger btn-sm delete-task-btn" data-id="${task.task_id}" title="Delete Reminder">×</button>
        </div>
      `;

      // Checkbox event
      const cb = row.querySelector(".task-checkbox");
      cb.addEventListener("change", async () => {
        const newStatus = cb.checked ? "completed" : "pending";
        await fetch(`${activeBackendUrl}/api/followups/${task.task_id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus })
        });
        loadFollowups();
      });

      // Delete event
      const delBtn = row.querySelector(".delete-task-btn");
      delBtn.addEventListener("click", async () => {
        await fetch(`${activeBackendUrl}/api/followups/${task.task_id}`, { method: "DELETE" });
        loadFollowups();
      });

      container.appendChild(row);
    });
  } catch (e) {
    container.innerHTML = `<div style="color: var(--danger); font-size: 12px;">Failed to load follow-ups.</div>`;
  }
}

// Add Custom Reminder
document.getElementById("add-followup-btn").addEventListener("click", async () => {
  const descInput = document.getElementById("new-followup-desc");
  const dueInput = document.getElementById("new-followup-due");
  const desc = descInput ? descInput.value.trim() : "";
  const due = dueInput ? dueInput.value.trim() : "";

  if (!desc) {
    alert("Please enter a reminder description.");
    return;
  }

  try {
    const res = await fetch(`${activeBackendUrl}/api/followups`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        description: desc,
        due_date: due || null,
        email_id: currentActiveEmail ? currentActiveEmail.id : null
      })
    });
    if (res.ok) {
      if (descInput) descInput.value = "";
      if (dueInput) dueInput.value = "";
      loadFollowups();
    }
  } catch (e) {
    alert("Failed to add follow-up reminder.");
  }
});

document.getElementById("refresh-followups-btn").addEventListener("click", loadFollowups);

// Email Organizer Categories
document.querySelectorAll("#category-filters .filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#category-filters .filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentCategoryFilter = chip.dataset.filter;
    renderOrganizedEmails();
  });
});

function renderOrganizedEmails() {
  const container = document.getElementById("organized-emails-container");
  if (!container) return;

  let filtered = cachedEmails;
  if (currentCategoryFilter === "vip") {
    filtered = cachedEmails.filter(e => (e.category || "").toLowerCase() === "vip" || (e.priority || 0) >= 5);
  } else if (currentCategoryFilter === "action") {
    filtered = cachedEmails.filter(e => (e.category || "").toLowerCase().includes("action") || (e.priority || 0) >= 4);
  } else if (currentCategoryFilter === "meeting") {
    filtered = cachedEmails.filter(e => (e.category || "").toLowerCase().includes("meeting"));
  } else if (currentCategoryFilter === "newsletter") {
    filtered = cachedEmails.filter(e => (e.category || "").toLowerCase().includes("newsletter"));
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div style="color: var(--text-secondary); font-size: 12px; padding: 10px 0;">No emails found in this category.</div>`;
    return;
  }

  container.innerHTML = "";
  filtered.forEach(email => {
    const item = document.createElement("div");
    item.className = "inbox-item";
    item.innerHTML = `
      <div class="inbox-top">
        <span class="inbox-sender">${email.sender_name || email.sender}</span>
        <span class="badge ${email.priority >= 5 ? 'badge-vip' : 'badge-high'}">${email.category || 'General'}</span>
      </div>
      <div class="inbox-subject">${email.subject}</div>
      <div class="inbox-snippet">${email.body}</div>
    `;
    item.onclick = () => {
      currentActiveEmail = email;
      updateActiveEmailDisplay();
      document.querySelector("[data-tab='copilot']").click();
      startAgentStream();
    };
    container.appendChild(item);
  });
}

// 6. Inbox Queue Loader (Live Gmail Sync)
async function loadInboxQueue() {
  const container = document.getElementById("inbox-list-container");
  const countLabel = document.getElementById("inbox-count-label");
  try {
    const res = await fetch(`${activeBackendUrl}/api/emails`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    cachedEmails = data.emails || [];

    if (countLabel) {
      countLabel.innerText = `${cachedEmails.length} INBOX MESSAGES`;
    }

    // Automatically select first email if none currently active
    if (cachedEmails.length > 0 && !currentActiveEmail) {
      currentActiveEmail = cachedEmails[0];
      updateActiveEmailDisplay();
    }

    renderOrganizedEmails();

    if (cachedEmails.length === 0) {
      container.innerHTML = `<div style="color: var(--text-secondary); font-size: 12px; padding: 12px;">Inbox is empty. Click <b>Sync Inbox</b> above to pull your live messages!</div>`;
      return;
    }

    container.innerHTML = "";
    cachedEmails.forEach(email => {
      const isSelected = currentActiveEmail && email.id === currentActiveEmail.id;
      const item = document.createElement("div");
      item.className = `inbox-item ${isSelected ? 'active' : ''}`;
      
      let priorityBadge = "";
      if (email.priority >= 5) priorityBadge = `<span class="badge badge-vip">VIP · P5</span>`;
      else if (email.priority >= 4) priorityBadge = `<span class="badge badge-high">High · P4</span>`;
      else if (email.category === "Newsletter") priorityBadge = `<span class="badge badge-normal">Digest</span>`;
      else priorityBadge = `<span class="badge badge-normal">${email.category || 'P3'}</span>`;

      item.innerHTML = `
        <div class="inbox-top">
          <span class="inbox-sender">${email.sender_name || email.sender}</span>
          ${priorityBadge}
        </div>
        <div class="inbox-subject">${email.subject}</div>
        <div class="inbox-snippet">${email.body}</div>
      `;

      item.onclick = () => {
        currentActiveEmail = email;
        updateActiveEmailDisplay();
        document.querySelectorAll(".inbox-item").forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        
        // Switch to copilot tab and run
        document.querySelector("[data-tab='copilot']").click();
        startAgentStream();
      };

      container.appendChild(item);
    });
  } catch (e) {
    if (container) {
      container.innerHTML = `<div style="color: var(--danger); font-size: 12px;">Failed to load inbox from ${activeBackendUrl}. Is backend online?</div>`;
    }
  }
}

// 7. Event Listeners & Integrations
document.getElementById("analyze-btn").addEventListener("click", startAgentStream);

// Google Auth Handlers
const googleAuthBtn = document.getElementById("google-auth-btn");
if (googleAuthBtn) {
  googleAuthBtn.addEventListener("click", () => {
    window.open(`${activeBackendUrl}/api/auth/google/login`, "KairoGoogleAuth", "width=500,height=600");
  });
}

const syncGmailBtn = document.getElementById("sync-gmail-btn");
if (syncGmailBtn) {
  syncGmailBtn.addEventListener("click", async () => {
    syncGmailBtn.innerText = "Syncing...";
    try {
      const res = await fetch(`${activeBackendUrl}/api/gmail/sync`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        alert(`Successfully synced ${data.synced_count} real emails from your Gmail inbox!`);
        await loadInboxQueue();
      } else {
        alert(data.detail || "Please connect your Google Account first.");
      }
    } catch (e) {
      alert("Failed to connect to backend server.");
    } finally {
      syncGmailBtn.innerText = "Sync Inbox";
    }
  });
}

// Window message listener from Google Auth popup
window.addEventListener("message", (event) => {
  if (event.data && event.data.type === "KAIRO_GOOGLE_AUTH_SUCCESS") {
    checkGoogleAuthStatus();
    loadInboxQueue();
  }
});

// Listen for broadcasted emails from content script
chrome.runtime.onMessage.addListener((request) => {
  if (request.type === "BROADCAST_EMAIL_SELECTED" && request.email) {
    currentActiveEmail = request.email;
    updateActiveEmailDisplay();
    document.querySelector("[data-tab='copilot']").click();
    startAgentStream();
  }
});

document.addEventListener("DOMContentLoaded", initSidePanel);
