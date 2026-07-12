from __future__ import annotations

import argparse
import json
from pathlib import Path

from . import __version__
from .registry import get_widget_type, registry_json, widget_type_json
from .studio import build_studio_data
from .validation import WidgetValidationError, scaffold_widget, validate_widget


def cmd_list(args: argparse.Namespace) -> int:
    data = registry_json()
    if args.json:
        print(json.dumps(data, ensure_ascii=False, indent=2))
    else:
        for item in data["types"]:
            print(f"{item['kind']:<18} {item['category']:<10} {item['title']}")
    return 0


def cmd_describe(args: argparse.Namespace) -> int:
    data = widget_type_json(get_widget_type(args.kind))
    print(json.dumps(data, ensure_ascii=False, indent=2))
    return 0


def cmd_scaffold(args: argparse.Namespace) -> int:
    widget = scaffold_widget(args.kind, widget_id=args.id, title=args.title)
    text = json.dumps(widget, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        out = Path(args.output)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding="utf-8")
        print(f"wrote {out}")
    else:
        print(text, end="")
    return 0


def cmd_validate(args: argparse.Namespace) -> int:
    ok = True
    results = []
    for raw in args.files:
        path = Path(raw)
        try:
            widget = json.loads(path.read_text(encoding="utf-8"))
            result = validate_widget(widget)
            results.append({"path": raw, **result})
        except (json.JSONDecodeError, WidgetValidationError) as exc:
            ok = False
            results.append({"path": raw, "valid": False, "error": str(exc)})
    if args.json:
        print(json.dumps({"valid": ok, "results": results}, ensure_ascii=False, indent=2))
    else:
        for result in results:
            print(("OK" if result.get("valid") else "FAIL"), result["path"], result.get("error", result.get("kind", "")))
    return 0 if ok else 1


def cmd_build_studio(args: argparse.Namespace) -> int:
    data = build_studio_data(Path(args.root).resolve(), Path(args.output))
    print(f"wrote {args.output} types={data['registry']['count']} examples={len(data['examples'])}")
    return 0


def cmd_self_test(args: argparse.Namespace) -> int:
    data = registry_json()
    assert data["count"] >= 20
    for item in data["types"]:
        validate_widget({"kind": item["kind"], **item["defaults"]})
    print("self-test ok")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Manage local dashboard widget contracts and browser studio data.")
    parser.add_argument("--version", action="version", version=f"local-dashboard-widget-manager {__version__}")
    sub = parser.add_subparsers(required=True)
    p = sub.add_parser("list")
    p.add_argument("--json", action="store_true")
    p.set_defaults(func=cmd_list)
    p = sub.add_parser("describe")
    p.add_argument("kind")
    p.set_defaults(func=cmd_describe)
    p = sub.add_parser("scaffold")
    p.add_argument("kind")
    p.add_argument("--id")
    p.add_argument("--title")
    p.add_argument("--output")
    p.set_defaults(func=cmd_scaffold)
    p = sub.add_parser("validate")
    p.add_argument("files", nargs="+")
    p.add_argument("--json", action="store_true")
    p.set_defaults(func=cmd_validate)
    p = sub.add_parser("build-studio")
    p.add_argument("--root", default=".")
    p.add_argument("--output", default="examples/widget-studio/studio-data.js")
    p.set_defaults(func=cmd_build_studio)
    p = sub.add_parser("self-test")
    p.set_defaults(func=cmd_self_test)
    args = parser.parse_args(argv)
    return int(args.func(args))


if __name__ == "__main__":
    raise SystemExit(main())
