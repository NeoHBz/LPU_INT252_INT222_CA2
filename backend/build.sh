#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ARTIFACTS_DIR="$ROOT_DIR/artifacts"
ZIP_PATH="$ARTIFACTS_DIR/backend.zip"

if ! command -v bun >/dev/null 2>&1; then
  echo "bun is required (https://bun.sh)." >&2
  exit 1
fi

if ! command -v zip >/dev/null 2>&1; then
  echo "zip is required (install via brew/apt)." >&2
  exit 1
fi

cd "$ROOT_DIR"

rm -rf dist

bun install
bun run build

rm -rf node_modules
bun install --production

mkdir -p "$ARTIFACTS_DIR"

zip_inputs=(dist node_modules package.json prisma)
if [[ -f "$ROOT_DIR/bun.lockb" ]]; then
  zip_inputs+=(bun.lockb)
fi
if [[ -f "$ROOT_DIR/package-lock.json" ]]; then
  zip_inputs+=(package-lock.json)
fi

zip -qr "$ZIP_PATH" "${zip_inputs[@]}"

echo "Packaged backend to $ZIP_PATH"
