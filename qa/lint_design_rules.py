#!/usr/bin/env python3
"""
SafeNet Design & Quality Rule Linter
Enforces strict design rules outlined in Section 6:
1. No em dashes in UI, i18n, or docs
2. No emoji characters anywhere in frontend, i18n, or docs
3. No Lucide icon imports (must use @phosphor-icons/react regular)
4. No box-shadow or Tailwind shadow-* classes
5. No backdrop-blur
6. No gradient classes or styles
7. No border-l- stripe utilities on cards
8. No forbidden font names (Inter, Geist, Space Grotesk)
9. No pure white backgrounds
"""

import os
import re
import sys

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

# Extensions to check
EXTENSIONS = {".ts", ".tsx", ".js", ".jsx", ".html", ".css", ".json", ".md", ".yaml", ".yml"}

# Directories and files to skip
SKIP_DIRS = {".git", ".next", "node_modules", ".venv", "venv", "__pycache__", "dist", "build"}
SKIP_FILES = {"package-lock.json"}

# Regex for emojis (excluding normal punctuation, symbols, and basic ASCII)
EMOJI_PATTERN = re.compile(
    r"[\U0001F600-\U0001F64F"  # emoticons
    r"\U0001F300-\U0001F5FF"  # symbols & pictographs
    r"\U0001F680-\U0001F6FF"  # transport & map
    r"\U0001F1E0-\U0001F1FF"  # flags
    r"\U00002702-\U000027B0"  # dingbats
    r"\U0001F900-\U0001F9FF"  # supplemental symbols
    r"\U0001FA00-\U0001FA6F"  # chess, symbols
    r"\U0001FA70-\U0001FAFF"  # symbols and pictographs extended-a
    r"\U00002600-\U000026FF"  # misc symbols
    r"]",
    flags=re.UNICODE
)

FORBIDDEN_FONTS = ["Inter", "Geist", "Space Grotesk"]

def check_file(filepath):
    errors = []
    relpath = os.path.relpath(filepath, ROOT_DIR)
    basename = os.path.basename(filepath)

    if basename in SKIP_FILES:
        return []

    with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
        lines = f.readlines()

    for idx, line in enumerate(lines, 1):
        # 1. Em dash check
        if "\u2014" in line:
            # allow this file itself to mention em dash in comments
            if not relpath.endswith("lint_design_rules.py"):
                errors.append(f"{relpath}:{idx}: Contains forbidden em dash character. Use commas, colons, periods, or parentheses.")

        # 2. Emoji check (skip lint script and binary files)
        if not relpath.endswith("lint_design_rules.py"):
            emojis_found = EMOJI_PATTERN.findall(line)
            if emojis_found:
                errors.append(f"{relpath}:{idx}: Contains forbidden emoji character(s): {', '.join(emojis_found)}")

        # 3. Lucide check in code
        if "lucide" in line.lower() and ("import" in line or "from" in line or "require" in line):
            errors.append(f"{relpath}:{idx}: Contains forbidden Lucide icon import. Use @phosphor-icons/react at regular weight.")

        # 4. Shadow check in UI / CSS / TSX
        if relpath.startswith("frontend/"):
            if re.search(r"\bshadow(-[a-z0-9]+)?\b", line) and not "box-shadow: none" in line and not "shadows" in line.lower() and not "drop shadow" in line.lower():
                if not line.strip().startswith("//") and not line.strip().startswith("/*"):
                    errors.append(f"{relpath}:{idx}: Contains forbidden drop shadow or shadow-* class.")

            # 5. Backdrop blur check
            if "backdrop-blur" in line:
                errors.append(f"{relpath}:{idx}: Contains forbidden backdrop-blur class or property.")

            # 6. Gradient check
            if re.search(r"\b(bg-gradient|from-|to-|via-|linear-gradient|radial-gradient)\b", line):
                errors.append(f"{relpath}:{idx}: Contains forbidden gradient class or property. Use flat solid paper fills.")

            # 7. border-l- stripe utility check on cards
            if re.search(r"\bborder-l-[2-9]\b", line):
                errors.append(f"{relpath}:{idx}: Contains forbidden border-l- stripe utility. Use full 1px borders.")

            # 8. Forbidden font check (exact word match)
            for font in FORBIDDEN_FONTS:
                if re.search(rf"\b{re.escape(font)}\b", line) and not line.strip().startswith("//"):
                    errors.append(f"{relpath}:{idx}: Contains forbidden font name '{font}'. Use Source Serif 4, IBM Plex Sans, IBM Plex Mono.")

            # 9. Pure white background check
            if re.search(r"(bg-\[#fff(fff)?\]|background:\s*#fff(fff)?|background-color:\s*#fff(fff)?)", line, re.I):
                errors.append(f"{relpath}:{idx}: Contains forbidden pure white background. Background must be warm off-white paper (#F3EFE6 or #FAF8F5).")

    return errors

def main():
    all_errors = []
    for root, dirs, files in os.walk(ROOT_DIR):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            ext = os.path.splitext(f)[1]
            if ext in EXTENSIONS:
                filepath = os.path.join(root, f)
                all_errors.extend(check_file(filepath))

    if all_errors:
        print(f"FAILED: Found {len(all_errors)} design and quality rule violation(s):")
        for err in all_errors:
            print(f"  - {err}")
        sys.exit(1)
    else:
        print("PASSED: SafeNet design and quality linter passed with 0 violations.")
        sys.exit(0)

if __name__ == "__main__":
    main()
