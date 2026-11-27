import io
import re
import zipfile
import logging
from typing import Dict, List, Any, Optional

logger = logging.getLogger(__name__)

# Android dangerous permissions map with risk rating and plain-language descriptions
DANGEROUS_PERMISSIONS_CATALOG = {
    "BIND_ACCESSIBILITY_SERVICE": {
        "name": "Accessibility Service (Keylogger and Remote Control)",
        "risk_level": "critical",
        "description": "Can read everything on screen, record keystrokes, and automatically interact with applications.",
        "abuse_scenario": "Scammers and banking trojans use this to steal UPI PIN and Netbanking passwords as you type them."
    },
    "BIND_DEVICE_ADMIN": {
        "name": "Device Administrator Privileges",
        "risk_level": "critical",
        "description": "Grants full administrative control over the mobile device, preventing uninstallation.",
        "abuse_scenario": "Malware locks the device, resets lockscreen passwords, or wipes data to extort victims."
    },
    "RECEIVE_SMS": {
        "name": "Receive SMS (OTP Interception)",
        "risk_level": "critical",
        "description": "Allows the app to intercept incoming SMS messages before the user sees them.",
        "abuse_scenario": "Fraudulent banking APKs use this to secretly intercept bank OTPs and authorize money transfers."
    },
    "READ_SMS": {
        "name": "Read SMS Messages",
        "risk_level": "high",
        "description": "Can read personal and banking SMS messages.",
        "abuse_scenario": "Used to monitor bank balances, UPI transaction alerts, and private verification codes."
    },
    "SEND_SMS": {
        "name": "Send SMS in Background",
        "risk_level": "high",
        "description": "Can send outgoing SMS from the SIM card without prompting.",
        "abuse_scenario": "Used to send paid premium SMS or register your phone number on unauthorized services."
    },
    "SYSTEM_ALERT_WINDOW": {
        "name": "Display Over Other Apps (Fake Screen Overlay)",
        "risk_level": "high",
        "description": "Can draw fake windows and login screens on top of genuine apps.",
        "abuse_scenario": "Draws a realistic fake bank or UPI login screen over your genuine app to harvest credentials."
    },
    "READ_CONTACTS": {
        "name": "Read Full Contacts List",
        "risk_level": "high",
        "description": "Uploads contacts to remote servers.",
        "abuse_scenario": "Rogue instant loan apps use this to blackmail victims by calling and threatening family members."
    },
    "READ_CALL_LOG": {
        "name": "Read Call Logs",
        "risk_level": "medium",
        "description": "Monitors call history and frequently contacted numbers.",
        "abuse_scenario": "Used by predatory loan collectors to map closest contacts for harassment."
    },
    "REQUEST_INSTALL_PACKAGES": {
        "name": "Install Other Unknown APKs (Dropper)",
        "risk_level": "high",
        "description": "Can download and install secondary packages in the background.",
        "abuse_scenario": "Acts as a Trojan dropper that pulls in additional spyware without consent."
    },
    "RECORD_AUDIO": {
        "name": "Record Audio and Microphone",
        "risk_level": "medium",
        "description": "Can listen to background conversations and calls.",
        "abuse_scenario": "Eavesdrops on confidential phone calls and private conversations."
    }
}

# Predatory loan keywords commonly found embedded in illegal instant loan APKs
PREDATORY_LOAN_KEYWORDS = [
    r'(?i)\b7\s*days?\s*loan\b',
    r'(?i)\binstant\s*cash\s*without\s*cibil\b',
    r'(?i)\bcontact\s*list\s*upload\b',
    r'(?i)\bphoto\s*gallery\s*access\b',
    r'(?i)\bprocessing\s*fee\s*(?:of\s*)?\d{2,3}%\b',
    r'(?i)\bpenalty\s*per\s*day\b',
    r'(?i)\bcollection\s*agent\b',
    r'(?i)\bwhatsapp\s*contacts\s*harassment\b',
    r'(?i)\bpan\s*card\s*upload\s*immediate\b'
]

MAX_UNCOMPRESSED_SIZE = 80 * 1024 * 1024  # 80 MB safety limit
MAX_ZIP_ENTRIES = 5000                     # Entry count limit to prevent zip bombs


class SafeApkInspector:
    """Safe static APK inspector that analyzes zip headers and strings without executing code."""

    def __init__(self, max_apk_bytes: int = 40 * 1024 * 1024):
        self.max_apk_bytes = max_apk_bytes

    def inspect_apk(self, apk_bytes: bytes, filename: str = "app.apk") -> Dict[str, Any]:
        """Perform static analysis on an uploaded APK binary."""
        if len(apk_bytes) > self.max_apk_bytes:
            return {
                "error": f"File size exceeds maximum permitted limit of {self.max_apk_bytes // (1024*1024)} MB.",
                "valid_apk": False,
                "score": 0,
                "risk_level": "low"
            }

        try:
            zip_buffer = io.BytesIO(apk_bytes)
            if not zipfile.is_zipfile(zip_buffer):
                return {
                    "error": "The provided file is not a valid zip or Android APK package.",
                    "valid_apk": False,
                    "score": 0,
                    "risk_level": "low"
                }

            with zipfile.ZipFile(zip_buffer, 'r') as zf:
                infolist = zf.infolist()
                
                # Check zip bomb thresholds
                if len(infolist) > MAX_ZIP_ENTRIES:
                    return {
                        "error": "APK rejected: excessive file count detected (possible zip bomb).",
                        "valid_apk": False,
                        "score": 85,
                        "risk_level": "critical"
                    }

                total_uncompressed = sum(info.file_size for info in infolist)
                if total_uncompressed > MAX_UNCOMPRESSED_SIZE:
                    return {
                        "error": "APK rejected: uncompressed payload exceeds safe size threshold.",
                        "valid_apk": False,
                        "score": 85,
                        "risk_level": "critical"
                    }

                # Look for AndroidManifest.xml and classes.dex
                has_manifest = any(info.filename == "AndroidManifest.xml" for info in infolist)
                has_dex = any(info.filename.startswith("classes") and info.filename.endswith(".dex") for info in infolist)

                if not has_manifest:
                    return {
                        "error": "Invalid APK: AndroidManifest.xml was not found in the archive.",
                        "valid_apk": False,
                        "score": 20,
                        "risk_level": "low"
                    }

                detected_permissions: List[Dict[str, Any]] = []
                predatory_loan_clauses: List[str] = []
                extracted_strings_count = 0

                # 1. Scan AndroidManifest.xml for permission strings
                try:
                    manifest_data = zf.read("AndroidManifest.xml")
                    manifest_text = manifest_data.decode("latin-1", errors="ignore")
                    
                    for perm_key, perm_meta in DANGEROUS_PERMISSIONS_CATALOG.items():
                        perm_pattern = rf'(?:android\.permission\.)?{re.escape(perm_key)}'
                        if re.search(perm_pattern, manifest_text, re.IGNORECASE):
                            detected_permissions.append({
                                "permission": f"android.permission.{perm_key}",
                                "name": perm_meta["name"],
                                "risk_level": perm_meta["risk_level"],
                                "description": perm_meta["description"],
                                "abuse_scenario": perm_meta["abuse_scenario"]
                            })
                except Exception as e:
                    logger.warning("Error inspecting AndroidManifest.xml: %s", str(e))

                # 2. Scan DEX files or readable assets for predatory loan strings
                for info in infolist:
                    if info.filename.endswith((".dex", ".txt", ".json")) and info.file_size < 10 * 1024 * 1024:
                        try:
                            content = zf.read(info.filename).decode("latin-1", errors="ignore")
                            extracted_strings_count += len(content)
                            
                            for kw in PREDATORY_LOAN_KEYWORDS:
                                m = re.findall(kw, content)
                                if m:
                                    predatory_loan_clauses.extend(m)
                        except Exception:
                            continue

                # 3. Compute Risk Assessment
                score = 0
                indicators = []

                critical_perms = [p for p in detected_permissions if p["risk_level"] == "critical"]
                high_perms = [p for p in detected_permissions if p["risk_level"] == "high"]
                medium_perms = [p for p in detected_permissions if p["risk_level"] == "medium"]

                if critical_perms:
                    score += len(critical_perms) * 35
                    for cp in critical_perms:
                        indicators.append(f"CRITICAL_PERMISSION: Requests '{cp['name']}' ({cp['permission']}).")

                if high_perms:
                    score += len(high_perms) * 20
                    for hp in high_perms:
                        indicators.append(f"HIGH_RISK_PERMISSION: Requests '{hp['name']}' ({hp['permission']}).")

                if medium_perms:
                    score += len(medium_perms) * 10

                unique_clauses = list(dict.fromkeys(predatory_loan_clauses))
                if unique_clauses:
                    score += 40
                    indicators.append(f"PREDATORY_LOAN_CLAUSES: Found predatory lending phrases in binary: {', '.join(unique_clauses[:4])}.")

                # Categorization
                if unique_clauses or ("READ_CONTACTS" in [p["permission"] for p in detected_permissions] and "READ_SMS" in [p["permission"] for p in detected_permissions]):
                    category = "PREDATORY_LOAN_APK"
                else:
                    category = "OTHER"

                final_score = min(score, 100)
                if final_score >= 80:
                    risk_level = "critical"
                elif final_score >= 50:
                    risk_level = "high"
                elif final_score >= 25:
                    risk_level = "medium"
                else:
                    risk_level = "low"

                return {
                    "valid_apk": True,
                    "filename": filename,
                    "file_size_bytes": len(apk_bytes),
                    "score": final_score,
                    "risk_level": risk_level,
                    "category": category,
                    "detected_permissions": detected_permissions,
                    "predatory_loan_clauses": unique_clauses,
                    "indicators": indicators,
                    "has_classes_dex": has_dex
                }

        except Exception as e:
            logger.error("Failed to process APK: %s", str(e))
            return {
                "error": f"Analysis failed: {str(e)}",
                "valid_apk": False,
                "score": 0,
                "risk_level": "low"
            }
