from __future__ import annotations

from typing import Any

from .registry import get_widget_type


class WidgetValidationError(ValueError):
    pass


def validate_widget(widget: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(widget, dict):
        raise WidgetValidationError("widget root must be an object")
    kind = widget.get("kind") or widget.get("renderer")
    if not isinstance(kind, str) or not kind:
        raise WidgetValidationError("widget.kind is required")
    try:
        spec = get_widget_type(kind)
    except KeyError as exc:
        raise WidgetValidationError(f"unknown widget kind: {kind}") from exc
    errors: list[str] = []
    for name, field in spec.fields.items():
        value = widget.get(name)
        if field.get("required") and value is None:
            errors.append(f"{name}: required")
            continue
        if value is not None:
            check_field(name, value, field, errors)
    if errors:
        raise WidgetValidationError("; ".join(errors))
    return {"valid": True, "kind": spec.kind, "title": widget.get("title"), "riskCount": len(spec.risks)}


def check_field(name: str, value: Any, field: dict[str, Any], errors: list[str]) -> None:
    expected = field.get("type")
    if expected == "string" and not isinstance(value, str):
        errors.append(f"{name}: expected string")
    if expected == "boolean" and not isinstance(value, bool):
        errors.append(f"{name}: expected boolean")
    if expected == "integer" and (not isinstance(value, int) or isinstance(value, bool)):
        errors.append(f"{name}: expected integer")
    if expected == "number" and (not isinstance(value, (int, float)) or isinstance(value, bool)):
        errors.append(f"{name}: expected number")
    if expected == "array" and not isinstance(value, list):
        errors.append(f"{name}: expected array")
    if isinstance(value, str):
        if "minLength" in field and len(value) < int(field["minLength"]):
            errors.append(f"{name}: too short")
        if "maxLength" in field and len(value) > int(field["maxLength"]):
            errors.append(f"{name}: too long")
        if "enum" in field and value not in field["enum"]:
            errors.append(f"{name}: expected one of {field['enum']}")
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        if "minimum" in field and value < field["minimum"]:
            errors.append(f"{name}: below minimum")
        if "maximum" in field and value > field["maximum"]:
            errors.append(f"{name}: above maximum")
    if isinstance(value, list) and field.get("items") == "string":
        if not all(isinstance(item, str) for item in value):
            errors.append(f"{name}: expected string items")


def scaffold_widget(kind: str, *, widget_id: str | None = None, title: str | None = None) -> dict[str, Any]:
    spec = get_widget_type(kind)
    out = {"kind": spec.kind, **spec.defaults}
    if widget_id:
        out["id"] = widget_id
    if title:
        out["title"] = title
    return out
