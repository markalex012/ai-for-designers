# One-time generator for book-based modules (Part 2 onward). Reads the PRIVATE extract
# private/book-extract/book_text.md (never committed) and line-numbered translation files
# (tr/<locale>/<id>.txt, kept outside the repo). After generation the MDX files are the source
# of truth: edit them directly; re-running would overwrite manual edits.
# Build one module MDX for one locale from the private book extract.
# Structure is classified from the Russian source line; text comes from a
# translation file (tr/<locale>/<id>.txt, lines "NNNNN<TAB>text") when given.
# usage: build_module.py <book_text.md> <modules.json> <module id> <locale> <out_root>
import json, re, sys, os
sys.stdout.reconfigure(encoding='utf-8')
book, cfgp, mid, loc, root = sys.argv[1:6]
HERE = os.environ.get('TR_ROOT', os.path.dirname(os.path.abspath(__file__)))
B, CONT, last = {}, {}, None
for l in open(book, encoding='utf-8'):
    m = re.match(r'^(\d{5})  (.*)$', l.rstrip('\n'))
    if m: B[int(m.group(1))] = m.group(2); last = int(m.group(1))
    elif l.strip() and last is not None: CONT.setdefault(last, []).append(l.strip())  # soft-break continuation of the previous numbered line
cfg = next(m for m in json.load(open(cfgp, encoding='utf-8')) if m['id'] == mid)
for k, (a, b) in cfg.get('fixes', {}).items(): B[int(k)] = B[int(k)].replace(a, b)
S, E = cfg['start'], cfg['end']
TR, TRC = {}, {}
trp = os.path.join(HERE, 'tr', loc, mid + '.txt')
if os.path.exists(trp):
    for l in open(trp, encoding='utf-8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'): continue
        n, t = l.split('\t', 1)
        if '.' in n: TRC[(int(n.split('.')[0]), int(n.split('.')[1]))] = t
        else: TR[int(n)] = t
skip = set(cfg.get('skip', []))
# Continuation lines must be handled explicitly (contList), never dropped silently.
for n in range(S + 1, E + 1):
    if n in CONT and n not in cfg.get('contList', []) and n not in skip:
        raise SystemExit(f'{mid}: line {n} has {len(CONT[n])} soft-break continuation line(s); add it to contList')
def ctxt(n, i):
    if loc != 'ru' and (n, i) not in TRC: raise SystemExit(f'{loc} {mid}: missing translation for line {n}.{i}')
    return TRC.get((n, i), CONT[n][i - 1])

# '--' is written as entities so the Markdown typographer (smartypants) keeps Midjourney flags like --v intact.
def esc(s): return s.replace('{', '&#123;').replace('}', '&#125;').replace('<', '&lt;').replace('>', '&gt;').replace('--', '&#45;&#45;')
def txt(n):
    if loc != 'ru' and n not in TR: raise SystemExit(f'{loc} {mid}: missing translation for line {n}: {B[n][:60]}')
    return TR.get(n, B[n])
def bul(s): return s[2:] if s.startswith('- ') else s
PROMPT = re.compile(r'^- (?:([^"]{1,70}?): )?["«](.*)["»](?:\s*\([^"]*\))?\.?$')
BULLET_KEYS = ['Пример использования'] + cfg.get('bulletKeys', [])
def is_prompt(n): return n in B and bool(PROMPT.match(B[n]))
def is_label(n): return n in cfg.get('labels', []) or n + 1 not in cfg.get('listItems', []) and B[n].startswith('- ') and (B[n].endswith(':') or (': ' not in B[n] and len(B[n]) < 90 and not B[n].endswith(('.', '!', '?')))) and is_prompt(n + 1)
def is_heading(n):
    s = B[n]
    if n in cfg.get('headings', []): return True
    if s.startswith('- ') or s.startswith('[IMAGE') or re.match(r'^\d+\. ', s) or s.startswith('#'): return False
    if len(s) > 90 or '. ' in s.rstrip('.'): return False
    if s.endswith(':'):
        return n + 1 <= E and not B[n + 1].startswith('- ') and not re.match(r'^\d+\. ', B[n + 1])
    return not s.endswith('.') and not s.endswith('!') and not s.endswith(';')

out, block, blines, label, mode = [], [], [], None, None
def flush():
    global block, blines
    if block:
        a, b = blines[0], blines[-1]
        rng = f'L{a}' if a == b else f'L{a}-L{b}'
        out.append(f'<Block origin="book" lines="{rng}">\n\n' + '\n'.join(block).strip('\n') + '\n\n</Block>\n')
    block, blines = [], []
def add(line, n, kind):
    global mode
    if block and block[-1] != '' and (kind == 'p' or kind != mode): block.append('')
    block.append(line); blines.append(n); mode = kind if kind in ('ul', 'ol', 'table') else None

INS = {i['after']: i for i in cfg.get('inserts', [])}
def insert(n):
    i = INS.get(n)
    if not i: return
    flush()
    body = i['text'][loc].strip()
    if i.get('kind') == 'update':
        body = f'<UpdateNote checked="{i["checked"]}" source="{i["source"]}">\n\n{body}\n\n</UpdateNote>'
    out.append(f'<Block origin="new" lines="after L{n}">\n\n' + body + '\n\n</Block>\n')
for n in range(S + 1, E + 1):
    insert(n - 1)
    if n in skip: continue
    s = B[n]
    code = next((c for c in cfg.get('code', []) if c['start'] <= n <= c['end']), None)
    if code:
        if n == code['start']:
            flush(); mode = None
            cl = []
            for k in range(code['start'], code['end'] + 1):
                t = re.sub(r'^\{Normal \(Web\)\} ', '', TR.get(k, B[k]))
                cl.append(' ' * code.get('indent', {}).get(str(k), 0) + t)
            out.append(f'<Block origin="book" lines="L{code["start"]}-L{code["end"]}">\n\n```{code["lang"]}\n' + '\n'.join(cl) + '\n```\n\n</Block>\n')
        continue
    if n in cfg.get('contList', []):
        add('- ' + esc(txt(n)), n, 'ul')
        for i in range(1, len(CONT[n]) + 1): add('- ' + esc(ctxt(n, i)), n, 'ul')
        continue
    if s.startswith('<<TABLE') or s.startswith('<<END TABLE'): continue
    if s.startswith('| '):
        cells = [c.strip() for c in txt(n).strip().strip('|').split('|')]
        add('| ' + ' | '.join(esc(c) for c in cells) + ' |', n, 'table')
        if not B.get(n - 1, '').startswith('| '): add('|' + '---|' * len(cells), n, 'table')
        continue
    if n in cfg.get('replies', []):
        r = bul(txt(n)).strip()
        if len(r) > 1 and r[0] in '"«“' and r[-1] in '"»”': r = r[1:-1]
        add(f'<p class="ai-reply">{esc(r)}</p>', n, 'p'); continue
    pb = next((c for c in cfg.get('promptBlocks', []) if c['start'] <= n <= c['end']), None)
    if pb:
        if n == pb['start']:
            body = '\n'.join(txt(k) for k in range(pb['start'], pb['end'] + 1)).strip()
            if body[:1] in '"«“' and body[-1:] in '"»”': body = body[1:-1]
            attr = f' label="{label.replace(chr(34), "&quot;")}"' if label else ''
            add(f'<Prompt{attr}>{{{json.dumps(body, ensure_ascii=False)}}}</Prompt>', n, 'p'); label = None
        continue
    if n in cfg.get('boldLines', []):
        add(f'**{esc(bul(txt(n)).rstrip(":").strip())}**', n, 'p'); continue
    if n in cfg.get('keyParas', []):
        k, _, r = bul(txt(n)).partition(': ')
        add(f'**{esc(k)}:** {esc(r)}', n, 'p'); continue
    if n in cfg.get('keyReplies', []):
        k, _, r = bul(txt(n)).partition(': ')
        r = r.strip()
        if r[:1] in '"«“' and r[-1:] in '"»”': r = r[1:-1]
        add(f'<p class="ai-reply"><strong>{esc(k)}:</strong> {esc(r)}</p>', n, 'p'); continue
    if n in cfg.get('keyItems', []):
        k, _, r = bul(txt(n)).partition(': ')
        add(f'- **{esc(k.strip())}:** {esc(r.strip())}', n, 'ul'); continue
    if n in cfg.get('keyPrompts', []):
        k, _, r = bul(txt(n)).partition(': ')
        r = r.strip().rstrip('.').strip()
        if r[:1] in '"«“' and r[-1:] in '"»”': r = r[1:-1].strip()
        attr = f' label="{k.strip().replace(chr(34), "&quot;")}"'
        if loc == 'he' and not re.search('[֐-׿]', r): attr += ' ltr'
        add(f'<Prompt{attr}>{esc(r)}</Prompt>', n, 'p'); continue
    if n in cfg.get('labelLines', []):
        label = bul(txt(n)).rstrip(':').strip(); continue
    if n in cfg.get('listItems', []) and is_prompt(n):
        add('- ' + esc(bul(txt(n))), n, 'ul'); continue
    pm = re.match(r'^(Промпт|Промт|Prompt): ', s)
    if pm or n in cfg.get('promptLines', []):
        r = txt(n).split(': ', 1)[1].strip() if pm else txt(n).strip()
        q = r.rstrip('. ')
        if len(q) > 1 and q[0] in '"«“' and q[-1] in '"»”': r = q[1:-1].strip()
        attr = ' ltr' if loc == 'he' and not re.search('[֐-׿]', r) else ''
        if label: attr = f' label="{label.replace(chr(34), "&quot;")}"' + attr; label = None
        add(f'<Prompt{attr}>{esc(r)}</Prompt>', n, 'p'); continue
    if s.startswith('[IMAGE'):
        fid = re.search(r'fig-\d+', s).group(0)
        if fid == cfg.get('hero'): continue
        add(f'<Figure id="{fid}" caption />', n, 'p'); continue
    if n in cfg.get('subheads', []):
        flush(); mode = None
        out.append('### ' + esc(re.sub(r'^\d+\. ', '', bul(txt(n))).rstrip(':').strip()) + '\n'); continue
    if is_prompt(n) and PROMPT.match(B[n]).group(1) in BULLET_KEYS:
        k, _, r = bul(txt(n)).partition(': ')
        add(f'- **{esc(k)}:** {esc(r)}', n, 'ul'); continue
    if is_heading(n):
        flush(); mode = None
        out.append('## ' + esc(bul(txt(n)).rstrip(':').strip()) + '\n'); continue
    if is_label(n):
        lt = bul(txt(n)).rstrip(':').strip().rstrip('.')
        if PROMPT.match(B[n + 1]).group(1) in ('Промпт', 'Промт', 'Prompt', 'Пример', None) and n + 1 not in cfg.get('subheads', []): label = lt
        else: add(f'**{esc(lt)}**', n, 'p')
        continue
    if s.startswith('- Результат: '):
        k, _, r = bul(txt(n)).partition(': ')
        if len(r) > 1 and r[0] == '"' and r.rstrip('.')[-1] == '"': r = r.rstrip('.')[1:-1]
        add(f'<p class="ai-reply"><strong>{esc(k)}:</strong> {esc(r)}</p>', n, 'p'); continue
    if is_prompt(n):
        t = bul(txt(n))
        if PROMPT.match(B[n]).group(1) is None: key, rest = 'Промпт', t
        else: key, _, rest = t.partition(': ')
        a, b = rest.find('"'), rest.rfind('"')
        body = rest[a + 1:b] if 0 <= a < b else rest.strip('«»" ')
        rukey = PROMPT.match(B[n]).group(1) or 'Промпт'
        if rukey.startswith('Ответ'):
            if label: add(f'**{esc(label)}**', n, 'p'); label = None
            add(f'<p class="ai-reply"><strong>{esc(key)}:</strong> {esc(body)}</p>', n, 'p'); continue
        lab = label or (None if rukey in ('Промпт', 'Промт', 'Prompt') else key)
        attr = f' label="{lab.replace(chr(34), "&quot;")}"' if lab else ''
        if loc == 'he' and not re.search('[֐-׿]', body): attr += ' ltr'
        add(f'<Prompt{attr}>{esc(body)}</Prompt>', n, 'p'); label = None
        tail = rest[b + 1:].strip().rstrip('.') if 0 <= a < b else ''
        if tail.startswith('('): add(f'<p class="prompt-note">{esc(tail.strip("()"))}</p>', n, 'p')
        continue
    t = txt(n)
    if s.startswith('- '):
        t = bul(t)
        k, sep, r = t.partition(': ')
        if n in cfg.get('listItems', []): add('- ' + esc(t), n, 'ul')
        elif sep and len(k) <= 70 and ':' not in k: add(f'- **{esc(k)}:** {esc(r)}', n, 'ul')
        elif t.endswith(':'): add(f'**{esc(t.rstrip(":"))}**', n, 'p')
        elif ': ' not in B[n] and not B[n].endswith(('.', '!', '?')) and len(B[n]) < 90 and B.get(n + 1, '').startswith('- '): add(f'**{esc(t)}**', n, 'p')
        else: add('- ' + esc(t), n, 'ul')
    elif re.match(r'^\d+\. ', s):
        num, _, r = t.partition('. ')
        k, sep, rr = r.partition(': ')
        body = f'**{esc(k)}:** {esc(rr)}' if sep and len(k) <= 70 else esc(r)
        add(f'{num}. {body}', n, 'ol')
    else:
        add(esc(t), n, 'p')
insert(E)
flush()

fm = ['---', f'id: "{mid}"', 'section: prompt-engineering' if not cfg.get('section') else f'section: {cfg["section"]}',
      f'title: {json.dumps(cfg["title"][loc], ensure_ascii=False)}',
      f'description: {json.dumps(cfg["description"][loc], ensure_ascii=False)}',
      f'sourceLines: L{S}-L{E}', 'origin: book']
if cfg.get('hero'): fm.append(f'hero: {cfg["hero"]}')
if 'order' in cfg: fm.append(f'order: {cfg["order"]}')
fm.append('status: draft')
if loc != 'ru': fm += ['translation:', '  from: ru']
fm += ['figures: []', '---']
body = '\n'.join(out)
imports = ["import Block from '../../../../components/Block.astro';"]
if '<Prompt' in body: imports.append("import Prompt from '../../../../components/Prompt.astro';")
if '<UpdateNote' in body: imports.append("import UpdateNote from '../../../../components/UpdateNote.astro';")
if '<Figure' in body: imports.append("import Figure from '../../../../components/Figure.astro';")
note = cfg.get('note', {}).get(loc)
res = '\n'.join(fm) + '\n' + '\n'.join(imports) + '\n\n' + (f'{{/* {note} */}}\n\n' if note else '') + body
p = os.path.join(root, loc, cfg.get('section', 'prompt-engineering'), cfg['slug'] + '.mdx')
os.makedirs(os.path.dirname(p), exist_ok=True)
open(p, 'w', encoding='utf-8').write(res)
print('ok', loc, mid, p, len(res))
