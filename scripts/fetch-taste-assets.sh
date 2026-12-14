#!/bin/sh
# Fetch taste-skill's 38 MB asset kit at the pinned commit into a git-ignored folder.
# The skill itself (SKILL.md without its Stop hook, references, library, scripts) is vendored.
set -eu
COMMIT=952435f63acece7d2fcb4b4d3c1786c1c43603e0
DEST=.claude/skills/design-taste-frontend/assets
[ -d "$DEST" ] && { echo "assets present"; exit 0; }
TMP=$(mktemp -d)
git clone --quiet --filter=blob:none https://github.com/Leonxlnx/taste-skill "$TMP/t"
git -C "$TMP/t" checkout --quiet "$COMMIT"
cp -r "$TMP/t/skills/taste-skill/assets" "$DEST"
rm -rf "$TMP"
echo "taste-skill assets at $COMMIT copied to $DEST"
