#!/usr/bin/env bash
# تحويل صفحة واحدة: bash scripts/t14-6/page.sh about About hero story ...
set -e
page=$1
node scripts/t14-6/convert.mjs "$@"
node scripts/t14-6/css.mjs "$page"
bunx prettier --write "apps/web/src/features/site/pages/$page/"*.tsx \
  "apps/web/content/pages/$page.ts" apps/web/src/features/site/{art,icon}.tsx \
  apps/web/src/features/site/pages/*/art.tsx >/dev/null
wc -l "apps/web/src/features/site/pages/$page/"*.tsx "apps/web/content/pages/$page.ts"
