# Security model

The manager is designed around a safe local-first save boundary.

## Safe defaults

- Studio is static HTML/CSS/JS.
- No backend is required to browse and build widgets.
- Studio exports transactions instead of writing files.
- Real saves should go through `guarded-local-config-editor`.
- Widget types can include risk notes.

## Higher-risk widget types

Some types need extra care:

- `iframe-card`: allowlist `src` and use sandboxing;
- `image-card`: prefer local assets or allowlisted URLs;
- `markdown-card`: renderer must sanitize markdown/html;
- `log-tail`: never expose raw logs with secrets or private paths.

## Save path

Recommended flow:

```text
Studio export transaction
↓
glce preview with workspace profile
↓
profile path/op checks
↓
profile configSchema result validation
↓
exact approval phrase
↓
checkpointed apply
```
