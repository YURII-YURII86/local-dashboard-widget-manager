# Integration

## With `guarded-local-config-editor`

The Studio exports transactions shaped for `glce`:

```json
{"id":"tx-add-widget","target":"widgets","ops":[{"op":"append","path":"/widgets","value":{}}]}
```

Use a profile that allows only the widget config file and `/widgets` paths.

## With `linux-tv-kiosk-shell`

The shell should consume validated widget configs and map each `kind` to a renderer.

## With `local-dashboard-live-data-updater`

Widget fields such as `valuePath`, `itemsPath`, `seriesPath`, and `rowsPath` point at the live snapshot produced by `ldlu`.

## With `local-dashboard-widget-sdk`

The SDK remains the contract validation/export layer. This repo is the management and Studio layer on top.
