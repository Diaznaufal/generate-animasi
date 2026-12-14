#!/bin/bash
set -e

cd "$(dirname "$0")"
echo "=== Harness Initialization ==="

if command -v ai-memory >/dev/null 2>&1; then
  if ai-memory status >/dev/null 2>&1; then
    echo "ai-memory: active"
  else
    echo "WARNING: ai-memory is installed but not running. Run: ai-memory setup"
  fi
else
  echo "WARNING: ai-memory is not installed. feature_list.json#active_context still carries the checkpoint."
fi

if [ ! -d motion-video-plugin/node_modules ]; then
  (cd motion-video-plugin && npm install --no-audit --no-fund --loglevel=error)
fi

echo "=== (cd motion-video-plugin && npm test && npm run validate) ==="
(cd motion-video-plugin && npm test && npm run validate)

echo "=== Skill mirror check (motion-video-plugin/skills == .claude/skills) ==="
for dir in motion-video-plugin/skills/*/; do
  name="$(basename "$dir")"
  diff -rq "$dir" ".claude/skills/$name" >/dev/null || { echo "Skill out of sync: $name (copy motion-video-plugin/skills/$name to .claude/skills/$name)"; exit 1; }
done
echo "Skills in sync."

echo "=== Old-skill check (removed TimeForge/Dedaun skills) ==="
OLD_SKILLS="timeforge-2d-short timeforge-qa timeforge-style dedaun-2d-short channel-atm animation-director viral-3d-explainer"
stale=""
for name in $OLD_SKILLS; do
  for base in ".claude/skills" "$HOME/.claude/skills" "$HOME/.agents/skills" "$HOME/.codex/skills" "$HOME/.gemini/skills"; do
    [ -e "$base/$name" ] && stale="$stale $base/$name"
  done
done
for dir in .claude/skills/*/; do
  name="$(basename "$dir")"
  [ -n "$(git ls-files ".claude/skills/$name" | head -1)" ] || stale="$stale .claude/skills/$name(untracked)"
done
if [ -n "$stale" ]; then
  echo "Old or untracked skills found. They make agents copy the old TimeForge/Dedaun look. Delete them:"
  for s in $stale; do echo "  $s"; done
  exit 1
fi
echo "No old skills."

echo "=== Verification Complete ==="
echo ""
echo "Next steps:"
echo "1. Review ai-memory context / active handoffs and feature_list.json#active_context"
echo "2. Pick ONE unfinished feature from feature_list.json to work on"
echo "3. Implement only that feature"
echo "4. Re-run ./init.sh and update feature_list.json (evidence + active_context) before claiming done"
