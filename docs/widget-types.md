# Widget types

The registry intentionally contains multiple different widget classes, not copies of one card.

Run:

```bash
ldwm list
ldwm describe stat-card
```

Current families:

| Family | Types |
| --- | --- |
| Metrics | stat-card, sparkline, progress-ring, gauge |
| Charts | line-chart, bar-chart |
| Data | table |
| Ops | status-list, alert-banner, network-status, log-tail |
| Planning | timeline, calendar |
| Content | rss-news, weather-card, markdown-card |
| Media | image-card, iframe-card, media-tile |
| Utility | qr-card, remote-hints |
| Time | clock |

Each type declares:

- required fields;
- default widget example;
- data source class;
- risk notes when relevant.
