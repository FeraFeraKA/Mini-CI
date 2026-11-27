#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
# TODO: add logging, parameters and report handling.
pnpm runner "$@"
