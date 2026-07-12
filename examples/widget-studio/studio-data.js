window.LDWM_STUDIO = {
  "schema": "local-dashboard-widget-manager.studio-data.v1",
  "registry": {
    "schema": "local-dashboard-widget-manager.registry.v1",
    "count": 22,
    "types": [
      {
        "kind": "stat-card",
        "title": "Stat card",
        "category": "metrics",
        "description": "One big number with label and delta.",
        "dataSource": "live.metric",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "valuePath": {
            "type": "string",
            "required": true
          },
          "unit": {
            "type": "string"
          },
          "deltaPath": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "cpu-load",
          "title": "CPU load",
          "enabled": true,
          "valuePath": "data.system.cpu",
          "unit": "%"
        },
        "risks": []
      },
      {
        "kind": "sparkline",
        "title": "Sparkline",
        "category": "metrics",
        "description": "Tiny trend line for recent values.",
        "dataSource": "live.series",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "seriesPath": {
            "type": "string",
            "required": true
          },
          "unit": {
            "type": "string"
          },
          "window": {
            "type": "integer",
            "minimum": 2,
            "maximum": 200,
            "default": 30
          }
        },
        "defaults": {
          "id": "cpu-trend",
          "title": "CPU trend",
          "enabled": true,
          "seriesPath": "data.system.cpuHistory",
          "unit": "%",
          "window": 30
        },
        "risks": []
      },
      {
        "kind": "line-chart",
        "title": "Line chart",
        "category": "charts",
        "description": "Full trend chart for one or more series.",
        "dataSource": "live.series",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "seriesPath": {
            "type": "string",
            "required": true
          },
          "min": {
            "type": "number"
          },
          "max": {
            "type": "number"
          }
        },
        "defaults": {
          "id": "traffic-line",
          "title": "Network traffic",
          "enabled": true,
          "seriesPath": "data.network.traffic"
        },
        "risks": []
      },
      {
        "kind": "bar-chart",
        "title": "Bar chart",
        "category": "charts",
        "description": "Bar comparison for categories.",
        "dataSource": "live.table",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "itemsPath": {
            "type": "string",
            "required": true
          },
          "labelKey": {
            "type": "string",
            "default": "label"
          },
          "valueKey": {
            "type": "string",
            "default": "value"
          }
        },
        "defaults": {
          "id": "storage-bars",
          "title": "Storage usage",
          "enabled": true,
          "itemsPath": "data.storage.mounts",
          "labelKey": "name",
          "valueKey": "usedPct"
        },
        "risks": []
      },
      {
        "kind": "table",
        "title": "Table",
        "category": "data",
        "description": "Compact table for service or business data.",
        "dataSource": "live.table",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "rowsPath": {
            "type": "string",
            "required": true
          },
          "columns": {
            "type": "array",
            "required": true,
            "items": "string"
          }
        },
        "defaults": {
          "id": "service-table",
          "title": "Services",
          "enabled": true,
          "rowsPath": "data.services",
          "columns": [
            "name",
            "state",
            "uptime"
          ]
        },
        "risks": []
      },
      {
        "kind": "status-list",
        "title": "Status list",
        "category": "ops",
        "description": "List of OK/warn/bad components.",
        "dataSource": "live.status",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "itemsPath": {
            "type": "string",
            "required": true
          },
          "stateKey": {
            "type": "string",
            "default": "state"
          }
        },
        "defaults": {
          "id": "system-status",
          "title": "System status",
          "enabled": true,
          "itemsPath": "data.status.items",
          "stateKey": "state"
        },
        "risks": []
      },
      {
        "kind": "alert-banner",
        "title": "Alert banner",
        "category": "ops",
        "description": "Prominent warning/error banner.",
        "dataSource": "live.alerts",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "messagePath": {
            "type": "string",
            "required": true
          },
          "severityPath": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "top-alert",
          "title": "Alert",
          "enabled": true,
          "messagePath": "data.alert.message",
          "severityPath": "data.alert.level"
        },
        "risks": []
      },
      {
        "kind": "progress-ring",
        "title": "Progress ring",
        "category": "metrics",
        "description": "Circular progress for quota, battery, task progress.",
        "dataSource": "live.metric",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "valuePath": {
            "type": "string",
            "required": true
          },
          "max": {
            "type": "number",
            "default": 100
          },
          "unit": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "disk-ring",
          "title": "Disk",
          "enabled": true,
          "valuePath": "data.storage.usedPct",
          "max": 100,
          "unit": "%"
        },
        "risks": []
      },
      {
        "kind": "gauge",
        "title": "Gauge",
        "category": "metrics",
        "description": "Semi-circular gauge for load/temperature/speed.",
        "dataSource": "live.metric",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "valuePath": {
            "type": "string",
            "required": true
          },
          "min": {
            "type": "number",
            "default": 0
          },
          "max": {
            "type": "number",
            "default": 100
          },
          "unit": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "temp-gauge",
          "title": "Temperature",
          "enabled": true,
          "valuePath": "data.system.temp",
          "min": 0,
          "max": 100,
          "unit": "°C"
        },
        "risks": []
      },
      {
        "kind": "clock",
        "title": "Clock/date",
        "category": "time",
        "description": "Large local time/date card.",
        "dataSource": "local.time",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "format": {
            "type": "string",
            "default": "HH:mm"
          },
          "timezone": {
            "type": "string",
            "default": "local"
          }
        },
        "defaults": {
          "id": "clock",
          "title": "Clock",
          "enabled": true,
          "format": "HH:mm",
          "timezone": "local"
        },
        "risks": []
      },
      {
        "kind": "timeline",
        "title": "Timeline",
        "category": "planning",
        "description": "Recent or upcoming events timeline.",
        "dataSource": "live.events",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "itemsPath": {
            "type": "string",
            "required": true
          },
          "timeKey": {
            "type": "string",
            "default": "time"
          },
          "titleKey": {
            "type": "string",
            "default": "title"
          }
        },
        "defaults": {
          "id": "timeline",
          "title": "Timeline",
          "enabled": true,
          "itemsPath": "data.events",
          "timeKey": "time",
          "titleKey": "title"
        },
        "risks": []
      },
      {
        "kind": "calendar",
        "title": "Calendar",
        "category": "planning",
        "description": "Upcoming events/day agenda.",
        "dataSource": "live.events",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "eventsPath": {
            "type": "string",
            "required": true
          },
          "days": {
            "type": "integer",
            "minimum": 1,
            "maximum": 31,
            "default": 7
          }
        },
        "defaults": {
          "id": "agenda",
          "title": "Agenda",
          "enabled": true,
          "eventsPath": "data.calendar.events",
          "days": 7
        },
        "risks": []
      },
      {
        "kind": "rss-news",
        "title": "RSS/news",
        "category": "content",
        "description": "Headline feed from a redacted live data source.",
        "dataSource": "live.rss",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "itemsPath": {
            "type": "string",
            "required": true
          },
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 20,
            "default": 5
          }
        },
        "defaults": {
          "id": "news",
          "title": "News",
          "enabled": true,
          "itemsPath": "data.news.items",
          "limit": 5
        },
        "risks": []
      },
      {
        "kind": "weather-card",
        "title": "Weather-style card",
        "category": "content",
        "description": "Weather/current conditions style card from local JSON.",
        "dataSource": "live.json",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "conditionPath": {
            "type": "string",
            "required": true
          },
          "tempPath": {
            "type": "string"
          },
          "location": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "weather",
          "title": "Weather",
          "enabled": true,
          "conditionPath": "data.weather.condition",
          "tempPath": "data.weather.temp",
          "location": "Local"
        },
        "risks": []
      },
      {
        "kind": "markdown-card",
        "title": "Markdown/text",
        "category": "content",
        "description": "Safe text/markdown note card.",
        "dataSource": "static.text",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "text": {
            "type": "string",
            "required": true,
            "maxLength": 5000
          }
        },
        "defaults": {
          "id": "note",
          "title": "Note",
          "enabled": true,
          "text": "## Local dashboard\nEverything is running."
        },
        "risks": [
          "markdown must be sanitized by renderer"
        ]
      },
      {
        "kind": "image-card",
        "title": "Image/photo",
        "category": "media",
        "description": "Static image tile from local path or safe URL.",
        "dataSource": "static.asset",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "src": {
            "type": "string",
            "required": true
          },
          "alt": {
            "type": "string",
            "required": true
          }
        },
        "defaults": {
          "id": "image",
          "title": "Image",
          "enabled": true,
          "src": "assets/example.png",
          "alt": "Example image"
        },
        "risks": [
          "remote image URLs should be allowlisted"
        ]
      },
      {
        "kind": "iframe-card",
        "title": "Iframe/webview",
        "category": "media",
        "description": "Embedded local/safe page.",
        "dataSource": "browser.embed",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "src": {
            "type": "string",
            "required": true
          },
          "sandbox": {
            "type": "string",
            "default": "allow-scripts"
          }
        },
        "defaults": {
          "id": "iframe",
          "title": "Embedded page",
          "enabled": false,
          "src": "about:blank",
          "sandbox": "allow-scripts"
        },
        "risks": [
          "dangerous unless src is allowlisted and sandboxed"
        ]
      },
      {
        "kind": "qr-card",
        "title": "QR/info",
        "category": "utility",
        "description": "QR code or short setup/info tile.",
        "dataSource": "static.text",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "payload": {
            "type": "string",
            "required": true
          },
          "caption": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "qr",
          "title": "Wi-Fi QR",
          "enabled": true,
          "payload": "https://example.local",
          "caption": "Open dashboard"
        },
        "risks": []
      },
      {
        "kind": "network-status",
        "title": "Network/device status",
        "category": "ops",
        "description": "IP, connectivity and device status summary.",
        "dataSource": "live.system",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "itemsPath": {
            "type": "string",
            "required": true
          }
        },
        "defaults": {
          "id": "network",
          "title": "Network",
          "enabled": true,
          "itemsPath": "data.network.interfaces"
        },
        "risks": []
      },
      {
        "kind": "remote-hints",
        "title": "Remote-control hints",
        "category": "utility",
        "description": "Shows button hints for TV remote users.",
        "dataSource": "static.help",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "layout": {
            "type": "string",
            "enum": [
              "compact",
              "full"
            ],
            "default": "compact"
          }
        },
        "defaults": {
          "id": "remote-hints",
          "title": "Remote hints",
          "enabled": true,
          "layout": "compact"
        },
        "risks": []
      },
      {
        "kind": "log-tail",
        "title": "Log tail",
        "category": "ops",
        "description": "Last lines from pre-filtered local logs.",
        "dataSource": "live.logs",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "linesPath": {
            "type": "string",
            "required": true
          },
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 50,
            "default": 10
          }
        },
        "defaults": {
          "id": "logs",
          "title": "Recent logs",
          "enabled": false,
          "linesPath": "data.logs.lines",
          "limit": 10
        },
        "risks": [
          "must never expose raw secrets or private paths"
        ]
      },
      {
        "kind": "media-tile",
        "title": "Media tile",
        "category": "media",
        "description": "Artwork/title/status tile for now-playing or signage.",
        "dataSource": "live.media",
        "fields": {
          "id": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Widget ID"
          },
          "title": {
            "type": "string",
            "required": true,
            "minLength": 1,
            "label": "Title"
          },
          "enabled": {
            "type": "boolean",
            "default": true,
            "label": "Enabled"
          },
          "titlePath": {
            "type": "string",
            "required": true
          },
          "imagePath": {
            "type": "string"
          },
          "statusPath": {
            "type": "string"
          }
        },
        "defaults": {
          "id": "media",
          "title": "Now playing",
          "enabled": true,
          "titlePath": "data.media.title",
          "imagePath": "data.media.image",
          "statusPath": "data.media.status"
        },
        "risks": []
      }
    ]
  },
  "examples": [
    {
      "path": "examples/widgets/alert-banner.json",
      "widget": {
        "kind": "alert-banner",
        "id": "top-alert",
        "title": "Alert",
        "enabled": true,
        "messagePath": "data.alert.message",
        "severityPath": "data.alert.level"
      }
    },
    {
      "path": "examples/widgets/bar-chart.json",
      "widget": {
        "kind": "bar-chart",
        "id": "storage-bars",
        "title": "Storage usage",
        "enabled": true,
        "itemsPath": "data.storage.mounts",
        "labelKey": "name",
        "valueKey": "usedPct"
      }
    },
    {
      "path": "examples/widgets/calendar.json",
      "widget": {
        "kind": "calendar",
        "id": "agenda",
        "title": "Agenda",
        "enabled": true,
        "eventsPath": "data.calendar.events",
        "days": 7
      }
    },
    {
      "path": "examples/widgets/clock.json",
      "widget": {
        "kind": "clock",
        "id": "clock",
        "title": "Clock",
        "enabled": true,
        "format": "HH:mm",
        "timezone": "local"
      }
    },
    {
      "path": "examples/widgets/gauge.json",
      "widget": {
        "kind": "gauge",
        "id": "temp-gauge",
        "title": "Temperature",
        "enabled": true,
        "valuePath": "data.system.temp",
        "min": 0,
        "max": 100,
        "unit": "°C"
      }
    },
    {
      "path": "examples/widgets/iframe-card.json",
      "widget": {
        "kind": "iframe-card",
        "id": "iframe",
        "title": "Embedded page",
        "enabled": false,
        "src": "about:blank",
        "sandbox": "allow-scripts"
      }
    },
    {
      "path": "examples/widgets/image-card.json",
      "widget": {
        "kind": "image-card",
        "id": "image",
        "title": "Image",
        "enabled": true,
        "src": "assets/example.png",
        "alt": "Example image"
      }
    },
    {
      "path": "examples/widgets/line-chart.json",
      "widget": {
        "kind": "line-chart",
        "id": "traffic-line",
        "title": "Network traffic",
        "enabled": true,
        "seriesPath": "data.network.traffic"
      }
    },
    {
      "path": "examples/widgets/log-tail.json",
      "widget": {
        "kind": "log-tail",
        "id": "logs",
        "title": "Recent logs",
        "enabled": false,
        "linesPath": "data.logs.lines",
        "limit": 10
      }
    },
    {
      "path": "examples/widgets/markdown-card.json",
      "widget": {
        "kind": "markdown-card",
        "id": "note",
        "title": "Note",
        "enabled": true,
        "text": "## Local dashboard\nEverything is running."
      }
    },
    {
      "path": "examples/widgets/media-tile.json",
      "widget": {
        "kind": "media-tile",
        "id": "media",
        "title": "Now playing",
        "enabled": true,
        "titlePath": "data.media.title",
        "imagePath": "data.media.image",
        "statusPath": "data.media.status"
      }
    },
    {
      "path": "examples/widgets/network-status.json",
      "widget": {
        "kind": "network-status",
        "id": "network",
        "title": "Network",
        "enabled": true,
        "itemsPath": "data.network.interfaces"
      }
    },
    {
      "path": "examples/widgets/progress-ring.json",
      "widget": {
        "kind": "progress-ring",
        "id": "disk-ring",
        "title": "Disk",
        "enabled": true,
        "valuePath": "data.storage.usedPct",
        "max": 100,
        "unit": "%"
      }
    },
    {
      "path": "examples/widgets/qr-card.json",
      "widget": {
        "kind": "qr-card",
        "id": "qr",
        "title": "Wi-Fi QR",
        "enabled": true,
        "payload": "https://example.local",
        "caption": "Open dashboard"
      }
    },
    {
      "path": "examples/widgets/remote-hints.json",
      "widget": {
        "kind": "remote-hints",
        "id": "remote-hints",
        "title": "Remote hints",
        "enabled": true,
        "layout": "compact"
      }
    },
    {
      "path": "examples/widgets/rss-news.json",
      "widget": {
        "kind": "rss-news",
        "id": "news",
        "title": "News",
        "enabled": true,
        "itemsPath": "data.news.items",
        "limit": 5
      }
    },
    {
      "path": "examples/widgets/sparkline.json",
      "widget": {
        "kind": "sparkline",
        "id": "cpu-trend",
        "title": "CPU trend",
        "enabled": true,
        "seriesPath": "data.system.cpuHistory",
        "unit": "%",
        "window": 30
      }
    },
    {
      "path": "examples/widgets/stat-card.json",
      "widget": {
        "kind": "stat-card",
        "id": "cpu-load",
        "title": "CPU load",
        "enabled": true,
        "valuePath": "data.system.cpu",
        "unit": "%"
      }
    },
    {
      "path": "examples/widgets/status-list.json",
      "widget": {
        "kind": "status-list",
        "id": "system-status",
        "title": "System status",
        "enabled": true,
        "itemsPath": "data.status.items",
        "stateKey": "state"
      }
    },
    {
      "path": "examples/widgets/table.json",
      "widget": {
        "kind": "table",
        "id": "service-table",
        "title": "Services",
        "enabled": true,
        "rowsPath": "data.services",
        "columns": [
          "name",
          "state",
          "uptime"
        ]
      }
    },
    {
      "path": "examples/widgets/timeline.json",
      "widget": {
        "kind": "timeline",
        "id": "timeline",
        "title": "Timeline",
        "enabled": true,
        "itemsPath": "data.events",
        "timeKey": "time",
        "titleKey": "title"
      }
    },
    {
      "path": "examples/widgets/weather-card.json",
      "widget": {
        "kind": "weather-card",
        "id": "weather",
        "title": "Weather",
        "enabled": true,
        "conditionPath": "data.weather.condition",
        "tempPath": "data.weather.temp",
        "location": "Local"
      }
    }
  ],
  "safeSave": {
    "via": "guarded-local-config-editor",
    "transactionShape": {
      "id": "tx-add-widget",
      "target": "widgets",
      "ops": [
        {
          "op": "append",
          "path": "/widgets",
          "value": {}
        }
      ]
    },
    "notes": [
      "Studio exports a transaction; glce validates profile and configSchema before writing."
    ]
  }
};
