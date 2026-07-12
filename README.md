# Local Dashboard Widget Manager

A widget registry and browser Studio for local Linux kiosk dashboards.

![Widget Studio demo](docs/assets/widget-studio-demo.png)

## Why this exists

`local-dashboard-widget-sdk` defines and validates widget contracts. This repo adds the missing product layer:

- many different widget types, not one repeated card;
- a renderer/type registry;
- schema-driven browser editor forms;
- live visual preview;
- safe export as `guarded-local-config-editor` transactions;
- a static Studio that needs no backend, npm, or build step.

## Quick start

```bash
python3 -m venv .venv
. .venv/bin/activate
pip install -e .
ldwm list
ldwm scaffold stat-card --id cpu --title CPU --output /tmp/cpu-widget.json
ldwm validate /tmp/cpu-widget.json
```

Open the Studio:

```bash
python3 -m http.server 8768
# open http://127.0.0.1:8768/examples/widget-studio/
```

## Widget types

The registry currently includes 22 widget types across 9 categories:

- stat card;
- sparkline;
- line chart;
- bar chart;
- table;
- status list;
- alert banner;
- progress ring;
- gauge;
- clock/date;
- timeline;
- calendar;
- RSS/news;
- weather-style card;
- markdown/text;
- image/photo;
- iframe/webview;
- QR/info;
- network/device status;
- remote-control hints;
- log tail;
- media tile.

See `docs/widget-types.md`.

## Safe save model

The Studio does not write files directly.

It exports a transaction like:

```json
{
  "id": "tx-add-cpu-load",
  "target": "widgets",
  "ops": [
    {"op": "append", "path": "/widgets", "value": {}}
  ]
}
```

`guarded-local-config-editor` should do the real save with profile checks, `configSchema`, checkpoint, approval phrase, and rollback.

See `docs/security.md` and `docs/integration.md`.

## Commands

```bash
ldwm list [--json]
ldwm describe <kind>
ldwm scaffold <kind> [--id ID] [--title TITLE] [--output widget.json]
ldwm validate <widget.json> [...]
ldwm build-studio --root . --output examples/widget-studio/studio-data.js
ldwm self-test
```

## Browser Studio

The dependency-free Studio lives at:

```text
examples/widget-studio/
```

It shows the registry, field forms, previews, validation output, and `glce` transaction export. See `docs/studio.md`.

## Quality gate

```bash
./scripts/repo_quality_gate.sh
```

The gate checks registry size, example freshness, widget validation, Studio data, screenshot artifact, docs, privacy, and CI workflow hygiene.

## Part of Linux Kiosk Stack

This repo fills the gap between low-level widget contracts and a real user-facing dashboard management experience. It is designed to work with:

- `linux-tv-kiosk-shell`;
- `local-dashboard-widget-sdk`;
- `local-dashboard-live-data-updater`;
- `guarded-local-config-editor`.

## Honest scope

This is a registry and Studio MVP. It is not yet a full multi-user dashboard builder, marketplace, or remote cloud service.
