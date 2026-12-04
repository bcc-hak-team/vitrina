#!/usr/bin/env bash
# Проверяет, что каждая P0-фича из FEATURES.md упомянута в DESIGN.md.
# Запуск: bash concierge/check-design.sh
set -euo pipefail
cd "$(dirname "$0")"
missing=0
for id in $(grep -oE '^\| <a id="[a-z]-[0-9]+"></a>[A-Z]-[0-9]+ \| P0' FEATURES.md | grep -oE '[A-Z]-[0-9]+' ; \
            grep -oE '^- <a id="[a-z]-[0-9]+"></a>[A-Z]-[0-9]+ · \*\*P0' FEATURES.md | grep -oE '[A-Z]-[0-9]+'); do
  if ! grep -q "\[$id\]" DESIGN.md; then
    echo "нет в DESIGN.md: $id"
    missing=1
  fi
done
[ "$missing" -eq 0 ] && echo "Все P0-фичи есть в DESIGN.md"
exit "$missing"
