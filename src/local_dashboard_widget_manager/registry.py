from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class WidgetType:
    kind: str
    title: str
    category: str
    description: str
    data_source: str
    fields: dict[str, dict[str, Any]]
    defaults: dict[str, Any]
    risks: list[str]


BASE_FIELDS: dict[str, dict[str, Any]] = {
    "id": {"type": "string", "required": True, "minLength": 1, "label": "Widget ID"},
    "title": {"type": "string", "required": True, "minLength": 1, "label": "Title"},
    "enabled": {"type": "boolean", "default": True, "label": "Enabled"},
}


def fields(extra: dict[str, dict[str, Any]]) -> dict[str, dict[str, Any]]:
    merged = dict(BASE_FIELDS)
    merged.update(extra)
    return merged


WIDGET_TYPES: list[WidgetType] = [
    WidgetType("stat-card", "Stat card", "metrics", "One big number with label and delta.", "live.metric", fields({"valuePath": {"type":"string","required":True}, "unit":{"type":"string"}, "deltaPath":{"type":"string"}}), {"id":"cpu-load","title":"CPU load","enabled":True,"valuePath":"data.system.cpu","unit":"%"}, []),
    WidgetType("sparkline", "Sparkline", "metrics", "Tiny trend line for recent values.", "live.series", fields({"seriesPath":{"type":"string","required":True}, "unit":{"type":"string"}, "window":{"type":"integer","minimum":2,"maximum":200,"default":30}}), {"id":"cpu-trend","title":"CPU trend","enabled":True,"seriesPath":"data.system.cpuHistory","unit":"%","window":30}, []),
    WidgetType("line-chart", "Line chart", "charts", "Full trend chart for one or more series.", "live.series", fields({"seriesPath":{"type":"string","required":True}, "min":{"type":"number"}, "max":{"type":"number"}}), {"id":"traffic-line","title":"Network traffic","enabled":True,"seriesPath":"data.network.traffic"}, []),
    WidgetType("bar-chart", "Bar chart", "charts", "Bar comparison for categories.", "live.table", fields({"itemsPath":{"type":"string","required":True}, "labelKey":{"type":"string","default":"label"}, "valueKey":{"type":"string","default":"value"}}), {"id":"storage-bars","title":"Storage usage","enabled":True,"itemsPath":"data.storage.mounts","labelKey":"name","valueKey":"usedPct"}, []),
    WidgetType("table", "Table", "data", "Compact table for service or business data.", "live.table", fields({"rowsPath":{"type":"string","required":True}, "columns":{"type":"array","required":True,"items":"string"}}), {"id":"service-table","title":"Services","enabled":True,"rowsPath":"data.services","columns":["name","state","uptime"]}, []),
    WidgetType("status-list", "Status list", "ops", "List of OK/warn/bad components.", "live.status", fields({"itemsPath":{"type":"string","required":True}, "stateKey":{"type":"string","default":"state"}}), {"id":"system-status","title":"System status","enabled":True,"itemsPath":"data.status.items","stateKey":"state"}, []),
    WidgetType("alert-banner", "Alert banner", "ops", "Prominent warning/error banner.", "live.alerts", fields({"messagePath":{"type":"string","required":True}, "severityPath":{"type":"string"}}), {"id":"top-alert","title":"Alert","enabled":True,"messagePath":"data.alert.message","severityPath":"data.alert.level"}, []),
    WidgetType("progress-ring", "Progress ring", "metrics", "Circular progress for quota, battery, task progress.", "live.metric", fields({"valuePath":{"type":"string","required":True}, "max":{"type":"number","default":100}, "unit":{"type":"string"}}), {"id":"disk-ring","title":"Disk","enabled":True,"valuePath":"data.storage.usedPct","max":100,"unit":"%"}, []),
    WidgetType("gauge", "Gauge", "metrics", "Semi-circular gauge for load/temperature/speed.", "live.metric", fields({"valuePath":{"type":"string","required":True}, "min":{"type":"number","default":0}, "max":{"type":"number","default":100}, "unit":{"type":"string"}}), {"id":"temp-gauge","title":"Temperature","enabled":True,"valuePath":"data.system.temp","min":0,"max":100,"unit":"°C"}, []),
    WidgetType("clock", "Clock/date", "time", "Large local time/date card.", "local.time", fields({"format":{"type":"string","default":"HH:mm"}, "timezone":{"type":"string","default":"local"}}), {"id":"clock","title":"Clock","enabled":True,"format":"HH:mm","timezone":"local"}, []),
    WidgetType("timeline", "Timeline", "planning", "Recent or upcoming events timeline.", "live.events", fields({"itemsPath":{"type":"string","required":True}, "timeKey":{"type":"string","default":"time"}, "titleKey":{"type":"string","default":"title"}}), {"id":"timeline","title":"Timeline","enabled":True,"itemsPath":"data.events","timeKey":"time","titleKey":"title"}, []),
    WidgetType("calendar", "Calendar", "planning", "Upcoming events/day agenda.", "live.events", fields({"eventsPath":{"type":"string","required":True}, "days":{"type":"integer","minimum":1,"maximum":31,"default":7}}), {"id":"agenda","title":"Agenda","enabled":True,"eventsPath":"data.calendar.events","days":7}, []),
    WidgetType("rss-news", "RSS/news", "content", "Headline feed from a redacted live data source.", "live.rss", fields({"itemsPath":{"type":"string","required":True}, "limit":{"type":"integer","minimum":1,"maximum":20,"default":5}}), {"id":"news","title":"News","enabled":True,"itemsPath":"data.news.items","limit":5}, []),
    WidgetType("weather-card", "Weather-style card", "content", "Weather/current conditions style card from local JSON.", "live.json", fields({"conditionPath":{"type":"string","required":True}, "tempPath":{"type":"string"}, "location":{"type":"string"}}), {"id":"weather","title":"Weather","enabled":True,"conditionPath":"data.weather.condition","tempPath":"data.weather.temp","location":"Local"}, []),
    WidgetType("markdown-card", "Markdown/text", "content", "Safe text/markdown note card.", "static.text", fields({"text":{"type":"string","required":True,"maxLength":5000}}), {"id":"note","title":"Note","enabled":True,"text":"## Local dashboard\nEverything is running."}, ["markdown must be sanitized by renderer"]),
    WidgetType("image-card", "Image/photo", "media", "Static image tile from local path or safe URL.", "static.asset", fields({"src":{"type":"string","required":True}, "alt":{"type":"string","required":True}}), {"id":"image","title":"Image","enabled":True,"src":"assets/example.png","alt":"Example image"}, ["remote image URLs should be allowlisted"]),
    WidgetType("iframe-card", "Iframe/webview", "media", "Embedded local/safe page.", "browser.embed", fields({"src":{"type":"string","required":True}, "sandbox":{"type":"string","default":"allow-scripts"}}), {"id":"iframe","title":"Embedded page","enabled":False,"src":"about:blank","sandbox":"allow-scripts"}, ["dangerous unless src is allowlisted and sandboxed"]),
    WidgetType("qr-card", "QR/info", "utility", "QR code or short setup/info tile.", "static.text", fields({"payload":{"type":"string","required":True}, "caption":{"type":"string"}}), {"id":"qr","title":"Wi-Fi QR","enabled":True,"payload":"https://example.local","caption":"Open dashboard"}, []),
    WidgetType("network-status", "Network/device status", "ops", "IP, connectivity and device status summary.", "live.system", fields({"itemsPath":{"type":"string","required":True}}), {"id":"network","title":"Network","enabled":True,"itemsPath":"data.network.interfaces"}, []),
    WidgetType("remote-hints", "Remote-control hints", "utility", "Shows button hints for TV remote users.", "static.help", fields({"layout":{"type":"string","enum":["compact","full"],"default":"compact"}}), {"id":"remote-hints","title":"Remote hints","enabled":True,"layout":"compact"}, []),
    WidgetType("log-tail", "Log tail", "ops", "Last lines from pre-filtered local logs.", "live.logs", fields({"linesPath":{"type":"string","required":True}, "limit":{"type":"integer","minimum":1,"maximum":50,"default":10}}), {"id":"logs","title":"Recent logs","enabled":False,"linesPath":"data.logs.lines","limit":10}, ["must never expose raw secrets or private paths"]),
    WidgetType("media-tile", "Media tile", "media", "Artwork/title/status tile for now-playing or signage.", "live.media", fields({"titlePath":{"type":"string","required":True}, "imagePath":{"type":"string"}, "statusPath":{"type":"string"}}), {"id":"media","title":"Now playing","enabled":True,"titlePath":"data.media.title","imagePath":"data.media.image","statusPath":"data.media.status"}, []),
]


def all_widget_types() -> list[WidgetType]:
    return list(WIDGET_TYPES)


def get_widget_type(kind: str) -> WidgetType:
    for item in WIDGET_TYPES:
        if item.kind == kind:
            return item
    raise KeyError(kind)


def registry_json() -> dict[str, Any]:
    return {
        "schema": "local-dashboard-widget-manager.registry.v1",
        "count": len(WIDGET_TYPES),
        "types": [widget_type_json(item) for item in WIDGET_TYPES],
    }


def widget_type_json(item: WidgetType) -> dict[str, Any]:
    return {
        "kind": item.kind,
        "title": item.title,
        "category": item.category,
        "description": item.description,
        "dataSource": item.data_source,
        "fields": item.fields,
        "defaults": item.defaults,
        "risks": item.risks,
    }
