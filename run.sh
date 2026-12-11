#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

IMAGE_NAME="research-portal:latest"
CONTAINER_NAME="research-portal"
PORT="${PORT:-8082}"

case "${1:-docker}" in
  stop)
    echo "Stopping ${CONTAINER_NAME}..."
    docker rm -f "${CONTAINER_NAME}" >/dev/null 2>&1 || true
    echo "Stopped."
    ;;
  dev)
    if ! command -v mdbook >/dev/null 2>&1; then
      echo "mdbook not found in PATH. Install mdBook (e.g. cargo install mdbook) and retry."
      exit 1
    fi
    mdbook serve --port "${PORT}" --dest-dir /tmp/research
    ;;
  docker|"")
    echo "Building ${IMAGE_NAME}..."
    docker build -t "${IMAGE_NAME}" .

    echo "Restarting ${CONTAINER_NAME} on http://localhost:${PORT}/research/ ..."
    docker rm -f "${CONTAINER_NAME}" >/dev/null 2>&1 || true
    docker run -d \
      --name "${CONTAINER_NAME}" \
      --restart unless-stopped \
      -p "${PORT}:80" \
      "${IMAGE_NAME}" >/dev/null

    echo "Ready: http://localhost:${PORT}/research/"
    echo "To stop: ./run.sh stop"
    ;;
  *)
    echo "Usage: ./run.sh [docker|dev|stop]"
    exit 1
    ;;
esac
