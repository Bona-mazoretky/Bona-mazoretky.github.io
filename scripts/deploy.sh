#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/Bona-mazoretky/Bona-mazoretky.github.io.git"
COMMIT_MSG="${1:-Deploy Mažoretky BONA website}"

echo "1/4 Overujem TypeScript, testy a GitHub Pages build..."
npm run typecheck
npm run test
npm run build:pages

echo "2/4 Kontrolujem git remote origin..."
if git remote get-url origin >/dev/null 2>&1; then
  CURRENT_URL="$(git remote get-url origin)"
  if [ "$CURRENT_URL" != "$REPO_URL" ]; then
    git remote set-url origin "$REPO_URL"
    echo "    Remote origin aktualizovaný na $REPO_URL"
  fi
else
  git remote add origin "$REPO_URL"
  echo "    Remote origin pridaný: $REPO_URL"
fi

echo "3/4 Pripravujem commit na vetvu main..."
git branch -M main
git add -A

if ! git diff --cached --quiet; then
  git commit -m "$COMMIT_MSG"
else
  echo "    Žiadne nové zmeny na commit."
fi

echo "4/4 Odosielam na GitHub (spustí sa GitHub Actions deploy na Pages)..."
git push -u origin main

echo ""
echo "Hotovo! Po dobehnutí GitHub Actions bude stránka na:"
echo "https://bona-mazoretky.github.io/"
