# Architecture

```text
registry.py
  ↓
examples/widgets/*.json
  ↓
studio-data.js
  ↓
examples/widget-studio/index.html
  ↓
exported glce transaction
  ↓
guarded-local-config-editor
  ↓
validated widget config on disk
  ↓
linux-tv-kiosk-shell renderer
```

The repo is intentionally dependency-light:

- Python CLI for registry/validation/generation;
- static browser Studio;
- no npm build;
- no runtime database;
- no direct production hardware access.
