/* REASONING ENGINE: tokenizer, graph search, answer writer */
/* ================= 1. TOKENIZER ================= */
const STOP = new Set('a an the is are was were be been of to in on at for and or but do does did can could would should will what how why when where which who this that these those it its as by with from into than then so i you me my we our your there their them they he she'.split(' '));
const SUF = ['ations','ation','ings','ing','edly','ed','ers','er','es','s','ly','e'];
function stem(w){
  if (w.length <= 3) return w;
  let r = w;
  for (const s of SUF) if (r.endsWith(s) && r.length - s.length >= 3) { r = r.slice(0, -s.length); break; }
  return r.slice(0, 6);
}
const tok = s => s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/[\s-]+/).filter(Boolean);
function ed1(a, b){ // within one typo
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
const same = (a, b) => a === b || (a.length >= 6 && b.length >= 6 && ed1(a, b));
const stems = list => new Set(list.map(w => stem(w)));

const OUT = {}, INN = {};
EDGES.forEach(e => { (OUT[e.f] ??= []).push(e); (INN[e.t] ??= []).push(e); });

// alias list (tokenized + stemmed once)
const AL = [];
for (const id in N) for (const a of N[id].a) AL.push({id, s: tok(a).map(stem)});

const UP = stems(['increase','more','higher','high','rise','raise','grow','double','warmer','hotter','extra','excess','boost','intense','intensify','heavy','strong','stronger','surge','climb']);
const DOWN = stems(['stop','stopped','stopping','without','no','not','remove','removed','disappear','less','lower','low','decrease','drop','reduce','shrink','halt','vanish','end','cut','deforestation','drought','fewer','absent','zero','weaker','colder','cooler']);
const INT = {
  why:stems(['why','cause','reason']), how:stems(['how','process','mechanism','work']),
  whatif:stems(['if','suppose','imagine','happen','scenario']), effect:stems(['change','affect','effect','impact','influence','alter','result','lead']),
  compare:stems(['difference','versus','vs','compare','between']), where:stems(['where','location','place'])
};

/* ================= 3. UNDERSTANDING ================= */
function scan(st){
  const found = new Map();
  for (let i = 0; i < st.length; i++)
    for (const al of AL)
      if (al.s.every((w, k) => i + k < st.length && same(st[i + k], w)) && !found.has(al.id))
        found.set(al.id, {id: al.id, pos: i});
  return [...found.values()].sort((a, b) => a.pos - b.pos);
}
function dirAt(st, pos){
  for (const d of [0, 1, -1, 2, -2, 3, -3]) {
    const w = st[pos + d]; if (w === undefined) continue;
    if (UP.has(w)) return 1; if (DOWN.has(w)) return -1;
  }
  return 0;
}
const l = id => N[id].l, cap = s => s[0].toUpperCase() + s.slice(1), B = s => `<strong>${s}</strong>`;
const arrow = s => s > 0 ? '↑' : s < 0 ? '↓' : '↕';
const verb = s => s > 0 ? 'increases' : 'decreases';

// all simple causal paths from src (depth-limited)
function reach(src, maxD = 8){
  const res = {};
  (function dfs(n, sign, path, seen){
    if (path.length >= maxD) return;
    for (const e of OUT[n] || []) {
      if (seen.has(e.t)) continue;
      const s = sign * e.s, p = [...path, e];
      (res[e.t] ??= []).push({p, s});
      dfs(e.t, s, p, new Set([...seen, e.t]));
    }
  })(src, 1, [], new Set([src]));
  return res;
}
const netSigns = list => { const m = Math.min(...list.map(x => x.p.length)); return new Set(list.filter(x => x.p.length <= m + 1).map(x => x.s)); };
const best = (list, sign) => list.filter(x => x.s === sign).sort((a, b) => a.p.length - b.p.length)[0];

/* ================= 4. REASONING + WRITING ================= */
let seed = 0;
const pick = arr => arr[seed++ % arr.length];
function narrate(path, startSign){
  let s = startSign;
  return path.map((e, i) => {
    s *= e.s;
    const lead = i === 0 ? '' : pick(['Next, ', 'That in turn means ', 'Following the chain, ', 'Downstream, ']);
    const body = `${i === 0 || lead.startsWith('That') ? '' : ''}${l(e.t)} ${verb(s)}, because ${e.r}.`;
    return lead ? lead + body : cap(body);
  }).join(' ');
}
function consequence(src, dir, targets, assumed){
  const out = [];
  out.push(`Suppose ${B(l(src))} ${dir > 0 ? 'increases' : 'decreases'}${assumed ? ' (your question did not say which way, so I assumed this direction)' : ''}. Tracing what follows through the water-cycle graph:`);
  const r = reach(src);
  let mixed = false;
  if (targets.length) {
    for (const t of targets) {
      const list = r[t];
      if (!list) { out.push(`In my model ${l(src)} has no causal route to ${B(l(t))}, so I can't say it is affected through the water cycle.`); continue; }
      const pos = best(list, 1), neg = best(list, -1);
      if (pos && neg && Math.abs(pos.p.length - neg.p.length) <= 1) {
        mixed = true;
        out.push(`${B(cap(l(t)))} is pulled in two directions by competing pathways:`);
        out.push('<ul class="list-disc pl-5 space-y-1">' + [pos, neg].map(x => `<li>${narrate(x.p, dir)} <span class="text-cyan-300">(net: ${l(t)} ${arrow(dir * x.s)})</span></li>`).join('') + '</ul>');
      } else {
        const x = (pos && neg) ? (pos.p.length <= neg.p.length ? pos : neg) : (pos || neg);
        out.push(`${B(cap(l(t)))} ${arrow(dir * x.s)} — ${narrate(x.p, dir)}`);
      }
    }
    const shown = new Set(targets);
    const rest = Object.keys(r).filter(id => !shown.has(id)).map(id => {
      const sg = netSigns(r[id]); if (sg.size > 1) mixed = true;
      return `${l(id)} ${sg.size > 1 ? '↕' : arrow(dir * [...sg][0])}`;
    });
    if (rest.length) out.push(`Wider ripple effects: ${rest.map(o => `<span class="chip c">${o}</span>`).join('')}`);
  } else {
    const ids = Object.keys(r);
    if (!ids.length) out.push(`${cap(l(src))} has no downstream effects in my model.`);
    else {
      const depth = id => Math.min(...r[id].map(x => x.p.length));
      const far = ids.sort((a, b) => depth(b) - depth(a))[0];
      const x = best(r[far], 1) || best(r[far], -1);
      out.push(narrate(x.p, dir));
      const onChain = new Set(x.p.map(e => e.t));
      const others = Object.keys(r).filter(id => !onChain.has(id)).map(id => {
        const sg = netSigns(r[id]); if (sg.size > 1) mixed = true;
        return `${l(id)} ${sg.size > 1 ? '↕' : arrow(dir * [...sg][0])}`;
      });
      if (others.length) out.push(`Other affected parts: ${others.map(o => `<span class="chip c">${o}</span>`).join('')}`);
    }
  }
  out.push(mixed
    ? 'Since pathways pull in opposite directions here, which one wins depends on their relative strength, so a real answer needs measurement or a quantitative model.'
    : pick(['Because mass and energy are conserved at every link, a change at one point propagates through the whole cycle.', 'This shows how tightly coupled the cycle is: one change ripples outward through several processes.', 'Effects like this are why local changes can shift regional climate.']));
  return out;
}
function relate(a, b){
  const out = [];
  let ra = reach(a)[b], from = a, to = b;
  if (!ra) { ra = reach(b)[a]; from = b; to = a; }
  if (!ra) { out.push(`In my model, ${B(l(a))} and ${B(l(b))} aren't linked by a direct causal route, though both are parts of the water cycle: ${N[a].d} ${N[b].d}`); return out; }
  const x = best(ra, 1) || best(ra, -1);
  out.push(`Here is how ${B(l(from))} connects to ${B(l(to))}. Taking an increase in ${l(from)} as the starting point:`);
  out.push(narrate(x.p, 1));
  if (ra.some(y => y.s !== x.s)) out.push('A competing pathway also exists with the opposite effect, so the net result depends on which is stronger.');
  return out;
}
function single(id, it){
  const out = [N[id].d];
  const inn = (INN[id] || []).slice(0, 3), outs = (OUT[id] || []).slice(0, 3);
  if (it.why || (!it.how && inn.length)) if (inn.length) out.push(`What drives it: ` + inn.map(e => `${l(e.f)} (${e.s > 0 ? 'more' : 'less'} of it gives ${e.s > 0 ? 'more' : 'less'} ${l(id)}, since ${e.r})`).join('; ') + '.');
  if (it.how || !it.why) if (outs.length) out.push(`What it does: ` + outs.map(e => `it ${e.s > 0 ? 'raises' : 'lowers'} ${l(e.t)} because ${e.r}`).join('; ') + '.');
  return out;
}

/* fallback: TF-IDF retrieval over the knowledge base when no concept is recognised */
const DOCS = Object.keys(N).map(id => {
  const text = [N[id].d, N[id].l, ...(INN[id] || []).map(e => e.r), ...(OUT[id] || []).map(e => e.r)].join(' ');
  return {id, set: new Set(tok(text).filter(w => !STOP.has(w)).map(stem))};
});
const df = {}; DOCS.forEach(d => d.set.forEach(w => df[w] = (df[w] || 0) + 1));
function retrieve(st){
  const sc = DOCS.map(d => ({id: d.id, s: st.reduce((a, w) => a + (d.set.has(w) ? Math.log(1 + DOCS.length / df[w]) : 0), 0)}));
  sc.sort((a, b) => b.s - a.s);
  return sc[0].s >= 2.5 ? sc[0].id : null;
}

/* ================= 5. MAIN ================= */
let lastNodes = [];
function respond(q){
  const toks = tok(q), st = toks.map(stem);
  seed = st.join('').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const it = {}; for (const k in INT) it[k] = st.some(w => INT[k].has(w));
  let found = scan(st);
  let usedContext = false;
  if (!found.length && lastNodes.length && st.some(w => ['it','that','this','then','those','they'].includes(w))) { found = lastNodes.map((id, i) => ({id, pos: i})); usedContext = true; }
  found.forEach(f => f.dir = dirAt(st, f.pos));
  let mode, out = [];
  if (!found.length) {
    const guess = retrieve(st.filter(w => !STOP.has(w)));
    if (guess) { mode = 'retrieval (closest concept)'; out = [`I didn't recognise a specific concept, but the closest one in my knowledge is ${B(l(guess))}.`, ...single(guess, it)]; lastNodes = [guess]; }
    else { mode = 'out of scope'; out = [`I can't reason about that, since I only know the water cycle and its physics. Try asking about: ` + Object.keys(N).map(k => `<span class="chip c">${l(k)}</span>`).join('') + 'and how they affect each other.']; }
  } else {
    lastNodes = found.map(f => f.id);
    const withDir = found.find(f => f.dir !== 0);
    if (withDir || it.whatif || it.effect) {
      const src = withDir || found[0];
      const dir = withDir ? withDir.dir : (it.whatif ? -1 : 1);
      const targets = found.filter(f => f.id !== src.id).map(f => f.id);
      mode = 'consequence tracing'; out = consequence(src.id, dir, targets, !withDir);
    } else if (found.length >= 2) {
      mode = it.compare ? 'comparison' : 'path finding';
      if (it.compare) out.push(`${B(cap(l(found[0].id)))}: ${N[found[0].id].d}`, `${B(cap(l(found[1].id)))}: ${N[found[1].id].d}`);
      out.push(...relate(found[0].id, found[1].id));
    } else { mode = 'explanation of one concept'; out = single(found[0].id, it); }
  }
  const trace = `<details class="pt-2 border-t border-slate-700/50 mt-2"><summary>How I read your question</summary><div class="mt-2 text-xs text-slate-400 space-y-1">
    <div>Tokens → stems: ${toks.map((t, i) => `<span class="chip">${t} → ${st[i]}</span>`).join('')}</div>
    <div>Concepts found: ${found.map(f => `<span class="chip c">${l(f.id)}${f.dir ? ' ' + arrow(f.dir) : ''}</span>`).join('') || 'none'}${usedContext ? ' (carried over from your previous question)' : ''}</div>
    <div>Question type: ${Object.keys(it).filter(k => it[k]).join(', ') || 'general'} · Reasoning mode: ${mode}</div></div></details>`;
  return out.map(p => p.startsWith('<ul') ? p : `<p>${p}</p>`).join('') + trace;
}

