#!/usr/bin/env bash
set -euo pipefail
shopt -s nullglob

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

errors=0

fail() {
  echo "ERROR: $1"
  errors=$((errors + 1))
}

search_lines() {
  local pattern="$1"
  shift
  if [[ $# -eq 0 ]]; then
    return 1
  fi

  if command -v rg >/dev/null 2>&1; then
    rg -n -e "$pattern" "$@"
  else
    grep -nHE -- "$pattern" "$@"
  fi
}

search_quiet() {
  local pattern="$1"
  local file="$2"

  if command -v rg >/dev/null 2>&1; then
    rg -q -e "$pattern" "$file"
  else
    grep -qE -- "$pattern" "$file"
  fi
}

print_matches_and_fail() {
  local message="$1"
  local pattern="$2"
  shift 2
  if [[ $# -eq 0 ]]; then
    return
  fi

  local matches
  matches="$(search_lines "$pattern" "$@" 2>/dev/null || true)"
  if [[ -n "$matches" ]]; then
    echo "$matches"
    fail "$message"
  fi
}

check_required_front_matter() {
  local file="$1"
  shift
  local field
  for field in "$@"; do
    if ! search_quiet "^[[:space:]]*${field}:[[:space:]]*.+$" "$file"; then
      fail "${file} is missing required front matter field: ${field}"
    fi
  done
}

find_markdown_files() {
  local dir="$1"
  if [[ ! -d "$dir" ]]; then
    return 0
  fi

  find "$dir" -maxdepth 1 -type f -name "*.md" ! -name "_index.md" | sort
}

echo "Running content QA checks..."

if [[ ! -d src/content/courses ]]; then
  fail "Missing required directory: src/content/courses"
fi

while IFS= read -r file; do
  check_required_front_matter "$file" title location holes
done < <(find_markdown_files src/content/courses)

while IFS= read -r file; do
  check_required_front_matter "$file" title date author
done < <(find_markdown_files src/content/news)

if (( errors > 0 )); then
  echo "Content QA failed with ${errors} issue(s)."
  exit 1
fi

echo "Content QA passed."
