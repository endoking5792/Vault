#!/bin/bash
# Back up the Jarvis vault to its PRIVATE GitHub repository.
# Usage: jarvis-backup.sh [vault path]     Default: ~/jarvis-vault
set -euo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
VAULT="${1:-$HOME/jarvis-vault}"
# Only these are ever pushed. system/ and .obsidian/ are left out on purpose.
KEEP=(daily-notes inbox projects content wiki ops _index.md AGENTS.md CLAUDE.md .claude/settings.json)

die() { echo "STOPPED: $*" >&2; exit 1; }
cd "$VAULT" 2>/dev/null || die "no vault at $VAULT"
[ "$(git rev-parse --show-toplevel 2>/dev/null)" = "$(pwd -P)" ] || die "$VAULT is not its own git repository"
URL="$(git remote get-url origin 2>/dev/null)" || die "no GitHub remote named origin"
VIS="$(gh repo view "$URL" --json visibility --jq .visibility)" || die "could not check the repository's visibility"
[ "$VIS" = "PRIVATE" ] || die "the repository is $VIS, not PRIVATE. Nothing was pushed."

git diff --cached --quiet || die "files are already staged. Commit or unstage them first."
for item in "${KEEP[@]}"; do
  if [ -e "$item" ] || [ -n "$(git ls-files -- "$item")" ]; then git add -A -- "$item"; fi
done

PATTERN='sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AIza[A-Za-z0-9_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY'
HITS="$(git grep --cached -lIE -e "$PATTERN" || true)"
if [ -n "$HITS" ]; then
  if git rev-parse -q --verify HEAD >/dev/null; then git reset -q; else git rm -rq --cached .; fi
  die "possible key or token in: $HITS"
fi

if git diff --cached --quiet; then echo "No note changes."
else git commit -qm "Jarvis backup $(date '+%Y-%m-%d %H:%M')"; fi
git push -q -u origin HEAD
echo "Backed up to $URL (private)."
