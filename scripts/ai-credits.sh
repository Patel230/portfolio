#!/bin/sh
# Keeps AI credit lines ("Co-authored-by: Claude ...", "Generated with ...") out of commits.
#   strip <file>   remove them from a commit message (.githooks/commit-msg)
#   check <range>  fail if a commit in the range has one (CI)
set -eu

# Co-authors are matched by address or bot name, so people called Claude or Devin are safe.
bots='(noreply|claude)@anthropic\.com|(noreply|codex)@openai\.com|copilot|@cursor\.com'
bots="$bots|gemini-(code-assist|cli)|google-labs-jules|@aider\.chat|devin-ai-integration"
bots="$bots|@ampcode\.com|@warp\.dev|@windsurf\.com|coderabbitai"
tools='claude|codex|chatgpt|copilot|cursor|gemini|jules|aider|devin|windsurf'
pattern="^[[:space:]]*co-authored-by:.*($bots)"
pattern="$pattern|^[^[:alnum:]]*generated (with|by) \[?($tools)|^claude-session:"

case ${1:-} in
  strip)
    grep -qiE "$pattern" "$2" || exit 0
    kept=$(grep -viE "$pattern" "$2" || true)
    printf '%s\n' "$kept" > "$2"
    echo 'commit-msg: removed the AI credit from this commit message' >&2
    ;;
  check)
    found=$(git log -E -i --grep="$pattern" --format='  %H %s' "$2")
    [ -n "$found" ] || exit 0
    printf 'These commits credit an AI tool:\n%s\n' "$found" >&2
    echo 'Remove the line with "git rebase -i" (choose reword), then push again.' >&2
    exit 1
    ;;
  *)
    echo "usage: $0 strip <file> | check <range>" >&2
    exit 2
    ;;
esac
