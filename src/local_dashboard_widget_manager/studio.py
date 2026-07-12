from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from .registry import registry_json


def build_studio_data(root: Path, output: Path) -> dict[str, Any]:
    examples = []
    widgets_dir = root / "examples" / "widgets"
    for path in sorted(widgets_dir.glob("*.json")):
        examples.append({"path": path.relative_to(root).as_posix(), "widget": json.loads(path.read_text(encoding="utf-8"))})
    data = {
        "schema": "local-dashboard-widget-manager.studio-data.v1",
        "registry": registry_json(),
        "examples": examples,
        "safeSave": {
            "via": "guarded-local-config-editor",
            "transactionShape": {"id": "tx-add-widget", "target": "widgets", "ops": [{"op": "append", "path": "/widgets", "value": {}}]},
            "notes": ["Studio exports a transaction; glce validates profile and configSchema before writing."],
        },
    }
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text("window.LDWM_STUDIO = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    return data
