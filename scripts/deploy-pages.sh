#!/usr/bin/env bash
# Build the static GitHub Pages preview and publish it to the gh-pages branch.
# Usage: ./scripts/deploy-pages.sh
set -euo pipefail
cd "$(dirname "$0")/.."

REMOTE_URL="$(git remote get-url origin)"
GIT_NAME="$(git config user.name)"
GIT_EMAIL="$(git config user.email)"

rm -rf out
PAGES=1 npm run build
touch out/.nojekyll   # GitHub Pages must not ignore the _next folder

TMP="$(mktemp -d)"
cp -R out/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git config user.name "$GIT_NAME"
git config user.email "$GIT_EMAIL"
git add -A
git commit -q -m "Deploy static preview"
git push -f -q "$REMOTE_URL" gh-pages
rm -rf "$TMP"
echo "Published to the gh-pages branch."
