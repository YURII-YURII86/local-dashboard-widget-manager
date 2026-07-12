#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -m py_compile src/local_dashboard_widget_manager/*.py
PYTHONPATH=src python3 -m unittest discover -s tests -v
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli --version | grep -q '0.1.0'
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli list --json >/tmp/ldwm-registry.json
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli scaffold stat-card --id smoke --title Smoke --output /tmp/ldwm-smoke.json
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli validate /tmp/ldwm-smoke.json
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli build-studio --root . --output /tmp/ldwm-studio-data.js
cmp -s examples/widget-studio/studio-data.js /tmp/ldwm-studio-data.js
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli validate examples/widgets/*.json --json >/tmp/ldwm-examples.json
python3 tests/studio_check.py
if command -v node >/dev/null 2>&1; then
  node --check examples/widget-studio/studio.js
fi
