# Jarvis on a Mac: instructions for Claude Code

You are Claude Code running on the owner's Mac. Follow this file top to bottom. It installs the public kit behind the "Personal Jarvis" carousel (`ctskool/agentic-os-starter-v2`, MIT licence) and adds four things the kit does not do: a separate private vault, tighter permissions, a private GitHub backup, and two study and research skills.

Files next to this one:

| File | Purpose |
|---|---|
| `vault-settings.json` | Permission rules for the Jarvis vault |
| `jarvis-backup.sh` | Backs the vault up to a private GitHub repository |
| `skills/viva-drill/` | Oral exam practice from the question bank |
| `skills/citation-check/` | Checks a manuscript's citations against PubMed |

## Rules for you

1. Ask one question at a time. Stop at every **GATE** and wait for the owner's answer.
2. Never ask for a key or password in chat. Never print or read a credential file.
3. Never write inside `~/Vault`, `~/mds-answer-engine`, `~/mds-answer-bank` or `~/mds-textbooks`. Other people work in some of these.
4. Never put Jarvis output in a public or shared repository.
5. Do not edit the kit's source. Its own `update` command refuses modified copies.
6. If the same step fails twice with the same error, stop. Show the exact error and your best next step.
7. Report what you observed. "Installed" is not "working" until its check in this file passes.

## Decisions already made

| Choice | Setting | Reason |
|---|---|---|
| Vault | New, at `~/jarvis-vault` | `~/Vault` is a public repository with collaborators. Daily notes and calendar data must not land there. |
| Existing notes | Readable, not writable | Jarvis can study from `~/Vault` without changing it. |
| Provider | Claude | One subscription is enough. |
| Voice | Local (Whisper and Kokoro) | No speech API charge. About 1.3 GB to download. |
| Jev, Live voice, Codex, Antigravity | Off | The first two bill separately and send text or audio to third parties. None is needed for a working system. |
| Gmail and Drive | Blocked | See Phase 3. |

## Phase 0: check the Mac

Run these and show the results as one table. Install only what is missing, with the owner's approval.

```bash
sw_vers -productVersion; uname -m; df -h ~ | tail -1
xcode-select -p; brew --version | head -1; git --version
node --version            # needs 22 or later
python3.12 --version      # voice needs 3.10 to 3.13, not 3.14
claude --version; gh --version | head -1; gh auth status
ls -d /Applications/Obsidian.app
ls -d ~/agentic-os ~/jarvis-vault ~/Vault 2>/dev/null
```

| Missing | Fix |
|---|---|
| Compiler tools | `xcode-select --install` (the owner confirms a dialog) |
| Homebrew | The owner installs it from https://brew.sh because it asks for their password |
| Node, Python, GitHub CLI | `brew install node python@3.12 gh` |
| Obsidian | `brew install --cask obsidian` |
| GitHub sign-in | The owner runs `gh auth login` |

Needs roughly 3 GB of free disk and 8 GB of RAM.

**GATE 1.** If `~/agentic-os` or `~/jarvis-vault` already exists, say so and ask what to do. Do not install over either.

## Phase 1: get the kit and look for changes

```bash
git clone https://github.com/ctskool/agentic-os-starter-v2 ~/agentic-os
cd ~/agentic-os && git log -1 --format='%H %ad'
git diff --stat 756c883d29d7b53b9fc3c60cc39b506755c23f2c HEAD
```

These instructions were written against commit `756c883` (27 November 2026). If anything has changed since, read the diff of `obsidian-v2/runner/adapters.mjs`. That file decides what background workers may do without asking. Tell the owner about any newly pre-approved tool.

Keep `~/agentic-os` out of iCloud, OneDrive and Dropbox, and outside any vault.

## Phase 2: create the private vault and its guard rails

Do this **before** the installer runs, so no worker ever starts without the rules. `SETUP` is the folder holding this file.

```bash
SETUP="<absolute path of this folder>"
mkdir -p ~/jarvis-vault/.claude ~/jarvis-vault/ops
cp "$SETUP/vault-settings.json" ~/jarvis-vault/.claude/settings.json
cp -R "$SETUP" ~/jarvis-vault/ops/jarvis-setup
```

Then have the owner run `claude` once inside `~/jarvis-vault`, accept the folder trust prompt, and exit.

## Phase 3: prove the guard rails work

Why this matters: the kit starts background workers with every Gmail, Calendar and Drive tool pre-approved, plus `python` and `gh` commands. Nobody is there to approve anything. A hostile email or web page could try to steer such a worker. The kit's prompts tell workers not to send or delete, but a prompt is not a lock. A deny rule is: Claude Code checks deny rules before allow rules.

Run this from the vault. It reads the tool list from the session itself, so it does not depend on the model's word:

```bash
cd ~/jarvis-vault
claude -p "Reply with OK" --output-format stream-json --verbose \
  --permission-mode acceptEdits \
  --allowedTools "mcp__claude_ai_Gmail__*,mcp__claude_ai_Google_Drive__*,mcp__claude_ai_Google_Calendar__*" \
| node -e '
let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{
 const i=s.split("\n").filter(Boolean).map(l=>{try{return JSON.parse(l)}catch{return {}}}).find(e=>e.subtype==="init");
 const t=(i&&i.tools||[]).filter(n=>/Gmail|Google_Drive|Google_Calendar/.test(n));
 console.log(t.length?t.join("\n"):"NO GOOGLE TOOLS LISTED");
});'
```

| Result | Meaning |
|---|---|
| Calendar read tools only | **PASS** |
| Any Gmail or Drive tool, or a Calendar create, update, delete or respond tool | **FAIL.** Stop. Fix the rule names in `.claude/settings.json` and repeat. |
| `NO GOOGLE TOOLS LISTED` | **INCONCLUSIVE.** Calendar may not be connected, or connectors had not loaded. Check `/mcp`, then repeat. If the owner does not want Calendar, record "not tested" and go on. |

**GATE 2.** Show the result. Do not continue on a FAIL.

What this does not cover: a worker can still read calendar entries and fetch web pages. An invitation from a stranger is untrusted text too. Keep patient-identifiable information out of this vault, the calendar titles it reads, and voice requests.

## Phase 4: install

**GATE 3.** Ask: "Start Jarvis automatically at login?" Recommend **no** for the first week.

```bash
cd ~/agentic-os
node aos.mjs setup --vault "$HOME/jarvis-vault" --provider claude --voice yes --autostart no
```

If Python is not found, prefix the command with `AOS_V2_PYTHON="$(brew --prefix python@3.12)/bin/python3.12"`.

For any failure, use `~/agentic-os/setup/PLAYBOOK.md` and `docs/TROUBLESHOOTING.md`. This file wins where they disagree on vault location, permissions, Gmail, Jev or Live voice.

Clicks only the owner can do:

1. Obsidian: **Open folder as vault**, choose `~/jarvis-vault`, then **Trust**.
2. Open http://127.0.0.1:3217 for the Jarvis dashboard.
3. Allow the microphone when macOS or the browser asks.

## Phase 5: prove Jarvis works

```bash
cd ~/agentic-os && node aos.mjs doctor --full
```

`--full` runs one real workflow on the owner's Claude plan. Every FAIL names its fix.

Then the owner tests by hand. Record PASS, FAIL or NOT CHECKED for each:

- [ ] Click **Deep Research** with a small topic. The report appears in the vault.
- [ ] With another app in front, press **Control-Option-J** once, say "What is two plus two?", and pause. One request, one spoken reply.
- [ ] `git -C ~/Vault status --short` shows nothing new.

A doctor PASS on the shortcut proves it is registered. It does not prove the microphone works.

## Phase 6: add the skills

```bash
mkdir -p ~/.claude/skills
for s in viva-drill citation-check; do
  [ -e ~/.claude/skills/$s ] && echo "EXISTS, not replaced: $s" || cp -R "$SETUP/skills/$s" ~/.claude/skills/
done
cd ~/agentic-os && node aos.mjs dashboard list
```

Register each new skill, reading the latest `revision` from the previous output every time:

```bash
node aos.mjs dashboard add --path "$HOME/.claude/skills/viva-drill/SKILL.md" --provider claude --revision "<revision>"
node aos.mjs dashboard add --path "$HOME/.claude/skills/citation-check/SKILL.md" --provider claude --revision "<revision>"
```

**GATE 4.** Propose five buttons: Plan Today (only if Calendar is connected), Deep Research, Viva Drill, Citation Check, Weekly Review. Save the owner's choice with `node aos.mjs dashboard select --skills "<ids>" --revision "<revision>"`.

Do not add `dental-study-material` as a button. It publishes to several shared repositories, and this vault's rules block that on purpose. Keep running it from `~/mds-answer-engine`.

Skill test: run Viva Drill for one question, and Citation Check on a paragraph with one deliberately wrong reference. Citation Check fails this test if it misses the wrong one.

## Phase 7: back up to a private GitHub repository

**GATE 5.** Confirm: "Create a **private** repository named `jarvis-vault` on your GitHub account and push this vault to it?"

Run from outside the vault, because the vault's rules block `gh`:

```bash
cd ~
git -C ~/jarvis-vault init -b main
gh repo create jarvis-vault --private --source "$HOME/jarvis-vault" --remote origin
chmod +x ~/jarvis-vault/ops/jarvis-setup/jarvis-backup.sh
~/jarvis-vault/ops/jarvis-setup/jarvis-backup.sh
```

The script pushes only named note folders. It stops if the repository is not private or if a staged file looks like it contains a key. The owner can run it any time. Confirm on GitHub that the repository shows **Private**.

## Phase 8: automate one thing, after three days

Only after three days of real use, and only if the owner asks:

```bash
cd ~/agentic-os && node aos.mjs schedule add plan-today 07:00 --days weekdays
```

It needs the Mac awake and the services running. A missed run is caught up the same day, up to three hours late.

**Stop rule.** After 14 days, count the buttons used in the last week. Remove any button used fewer than twice. If fewer than two remain, uninstall the dashboard and keep the skills: they work in plain Claude Code without it.

## Daily use

| Task | Command, from `~/agentic-os` |
|---|---|
| Start, stop, check | `node aos.mjs start`, `stop`, `status` |
| Something broke | `node aos.mjs doctor` |
| Update the kit | `node aos.mjs update`, then repeat Phase 3 |
| Back up | `~/jarvis-vault/ops/jarvis-setup/jarvis-backup.sh` |

## Remove it

```bash
cd ~/agentic-os && node aos.mjs autostart off && node aos.mjs stop
```

Then the owner deletes `~/agentic-os`. The notes in `~/jarvis-vault` are plain Markdown and stay usable.

## Final report

End with a table: each phase, PASS, FAIL or NOT CHECKED, and the evidence. List anything skipped.
