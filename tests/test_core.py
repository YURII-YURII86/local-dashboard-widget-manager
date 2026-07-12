from __future__ import annotations

import unittest

from local_dashboard_widget_manager.registry import all_widget_types, get_widget_type, registry_json
from local_dashboard_widget_manager.validation import WidgetValidationError, scaffold_widget, validate_widget


class WidgetManagerTests(unittest.TestCase):
    def test_registry_has_many_distinct_types(self) -> None:
        types = all_widget_types()
        self.assertGreaterEqual(len(types), 20)
        self.assertGreaterEqual(len({item.category for item in types}), 8)
        self.assertIn("iframe-card", {item.kind for item in types})
        self.assertIn("sparkline", {item.kind for item in types})

    def test_scaffold_and_validate(self) -> None:
        widget = scaffold_widget("stat-card", widget_id="cpu", title="CPU")
        self.assertEqual(validate_widget(widget)["kind"], "stat-card")

    def test_unknown_kind_rejected(self) -> None:
        with self.assertRaises(WidgetValidationError):
            validate_widget({"kind": "unknown", "id": "x", "title": "X"})

    def test_required_field_rejected(self) -> None:
        with self.assertRaises(WidgetValidationError):
            validate_widget({"kind": "stat-card", "id": "cpu", "title": "CPU"})

    def test_registry_json_shape(self) -> None:
        data = registry_json()
        self.assertEqual(data["schema"], "local-dashboard-widget-manager.registry.v1")
        self.assertGreaterEqual(data["count"], 20)

    def test_risk_notes_exist_for_dangerous_widgets(self) -> None:
        self.assertTrue(get_widget_type("iframe-card").risks)
        self.assertTrue(get_widget_type("log-tail").risks)


if __name__ == "__main__":
    unittest.main()
