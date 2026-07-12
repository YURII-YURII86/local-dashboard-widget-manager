# Widget Studio

The Studio is a static browser UI:

```bash
python3 -m http.server 8768
# open http://127.0.0.1:8768/examples/widget-studio/
```

![Widget Studio demo](assets/widget-studio-demo.png)

## What it does

- shows 22 widget types;
- filters by category and text search;
- builds a form from each type's field schema;
- renders a lightweight preview;
- validates required fields and enums;
- exports widget JSON;
- exports a `guarded-local-config-editor` transaction.

## What it does not do

- it does not write files directly;
- it does not bypass profile/config schema checks;
- it does not execute custom widget code;
- it does not manage users or remote cloud state.
