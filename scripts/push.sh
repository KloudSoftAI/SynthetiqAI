#!/usr/bin/env bash
# Quick push script — run after any working session
# Usage: ./scripts/push.sh "your commit message"

set -e

MSG="${1:-auto: update $(date '+%Y-%m-%d %H:%M')}"

echo "📦 Staging all changes..."
git add .

echo "✅ Committing: $MSG"
git commit -m "$MSG" || echo "Nothing to commit"

echo "🚀 Pushing to GitHub..."
git push origin main

echo "✓ Done — https://github.com/KloudSoftAI/SynthetiqAI/actions"
