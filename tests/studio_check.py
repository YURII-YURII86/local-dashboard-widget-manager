from __future__ import annotations

import json
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"


def png_size(path: Path) -> tuple[int, int]:
    raw = path.read_bytes()
    if not raw.startswith(PNG_SIGNATURE) or raw[12:16] != b"IHDR":
        raise SystemExit("invalid PNG")
    return struct.unpack(">II", raw[16:24])


def load_data(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    prefix = "window.LDWM_STUDIO = "
    if not text.startswith(prefix) or not text.rstrip().endswith(";"):
        raise SystemExit("studio data must assign window.LDWM_STUDIO")
    return json.loads(text[len(prefix):].rstrip().rstrip(";"))


def main() -> int:
    for rel in ["index.html", "studio.css", "studio.js", "studio-data.js"]:
        if not (ROOT / "examples" / "widget-studio" / rel).is_file():
            raise SystemExit(f"missing widget-studio/{rel}")
    data = load_data(ROOT / "examples" / "widget-studio" / "studio-data.js")
    if data["schema"] != "local-dashboard-widget-manager.studio-data.v1":
        raise SystemExit("bad studio data schema")
    if data["registry"]["count"] < 20 or len(data["examples"]) < 20:
        raise SystemExit("studio needs at least 20 types/examples")
    kinds = {item["kind"] for item in data["registry"]["types"]}
    expected = {"stat-card", "sparkline", "line-chart", "table", "iframe-card", "log-tail", "remote-hints"}
    if expected - kinds:
        raise SystemExit(f"missing expected widget kinds: {expected - kinds}")
    js = (ROOT / "examples" / "widget-studio" / "studio.js").read_text(encoding="utf-8")
    for marker in ["window.LDWM_WIDGET_STUDIO", "transactionFromForm", "guarded-local-config-editor"]:
        if marker not in js:
            raise SystemExit(f"studio js missing {marker}")
    width, height = png_size(ROOT / "docs" / "assets" / "widget-studio-demo.png")
    if width < 1000 or height < 700:
        raise SystemExit(f"screenshot too small: {width}x{height}")
    print(f"studio ok types={data['registry']['count']} examples={len(data['examples'])} screenshot={width}x{height}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
