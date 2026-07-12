#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
fail(){ echo "FAIL: $1" >&2; exit 1; }
printf 'repo quality gate: local-dashboard-widget-manager\n'

printf '\n[1/9] Python compile and tests\n'
./scripts/smoke_test.sh

printf '\n[2/9] registry depth\n'
PYTHONPATH=src python3 - <<'PY'
from local_dashboard_widget_manager.registry import all_widget_types
items=all_widget_types()
assert len(items) >= 20
assert len({x.category for x in items}) >= 8
assert len({x.data_source for x in items}) >= 10
print('ok')
PY

printf '\n[3/9] studio data freshness\n'
PYTHONPATH=src python3 -m local_dashboard_widget_manager.cli build-studio --root . --output /tmp/ldwm-quality-studio-data.js
cmp -s examples/widget-studio/studio-data.js /tmp/ldwm-quality-studio-data.js
printf 'ok\n'

printf '\n[4/9] README/docs required sections\n'
python3 - <<'PY'
from pathlib import Path
checks={
 'README.md':['Widget Studio','Widget types','Safe save model','Quality gate','Part of Linux Kiosk Stack'],
 'docs/widget-types.md':['Widget types','Metrics','Utility'],
 'docs/studio.md':['Widget Studio','What it does','What it does not do'],
 'docs/security.md':['Security model','Higher-risk widget types','Save path'],
 'docs/integration.md':['Integration','guarded-local-config-editor','linux-tv-kiosk-shell'],
 'docs/architecture.md':['Architecture'],
 'docs/roadmap.md':['Roadmap'],
}
for path, markers in checks.items():
    text=Path(path).read_text()
    for marker in markers:
        assert marker in text, (path, marker)
print('ok')
PY

printf '\n[5/9] local markdown links\n'
python3 - <<'PY'
from pathlib import Path
import re
errors=[]
for p in Path('.').rglob('*.md'):
    if '.git' in p.parts or '.ai_context' in p.parts: continue
    text=p.read_text(errors='replace')
    for m in re.finditer(r'(?<!!)\[[^\]]+\]\(([^)]+)\)', text):
        target=m.group(1).split('#',1)[0]
        if not target or target.startswith(('http://','https://','mailto:')): continue
        if not (p.parent/target).exists(): errors.append(f'{p}:{target}')
if errors:
    print('\n'.join(errors)); raise SystemExit(1)
print('ok')
PY

printf '\n[6/9] public privacy scan\n'
python3 - <<'PY'
from pathlib import Path
needles=['gh'+'p_','github'+'_pat_','/mnt/'+'usb','Мои '+'Приложения','SL'+'ANE','slane'+'-stick','14'+':ab','Keen'+'etic']
hits=[]
for p in Path('.').rglob('*'):
    if not p.is_file() or '.git' in p.parts or '.ai_context' in p.parts or '__pycache__' in p.parts: continue
    if p.name in {'AGENTS.md','CLAUDE.md'}: continue
    text=p.read_text(errors='ignore')
    for n in needles:
        if n in text: hits.append((str(p), n))
if hits:
    print(hits[:50]); raise SystemExit(1)
print('ok')
PY

printf '\n[7/9] examples coverage\n'
python3 - <<'PY'
from pathlib import Path
import json
examples=list(Path('examples/widgets').glob('*.json'))
assert len(examples) >= 20
for path in examples:
    data=json.loads(path.read_text())
    assert data.get('kind'), path
print('ok')
PY

printf '\n[8/9] CI workflow hygiene\n'
grep -q 'permissions:' .github/workflows/ci.yml
grep -q 'contents: read' .github/workflows/ci.yml
grep -q 'ubuntu-24.04' .github/workflows/ci.yml
grep -q 'Repository quality gate' .github/workflows/ci.yml
printf 'ok\n'

printf '\n[9/9] changelog\n'
grep -q '## 0.1.0' CHANGELOG.md
printf 'ok\n\nrepo quality gate ok\n'
