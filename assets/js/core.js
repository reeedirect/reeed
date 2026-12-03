/* ============ 849 核心：工具、markdown渲染、存储、数据合并、路由、知识卡 ============ */
(function () {
  const App = (window.App = window.App || {});

  /* ---------- 工具 ---------- */
  const U = App.util = {
    $(s, r) { return (r || document).querySelector(s); },
    $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    },
    today() {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    },
    addDays(base, n) {
      const d = new Date(base + 'T00:00:00');
      d.setDate(d.getDate() + n);
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    },
    diffDays(a, b) {
      return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
    },
    pct(a, b) { return b ? Math.round(a / b * 100) : 0; },
    hl(text, q) {
      if (!q) return U.esc(text);
      const safe = U.esc(text);
      const k = U.esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try { return safe.replace(new RegExp('(' + k + ')', 'gi'), '<mark>$1</mark>'); } catch (e) { return safe; }
    },
    debounce(fn, ms) {
      let t; return function () { const a = arguments, c = this; clearTimeout(t); t = setTimeout(() => fn.apply(c, a), ms || 240); };
    },
    uniq(a) { return Array.from(new Set(a)); }
  };
  const $ = U.$, $$ = U.$$, esc = U.esc;

  /* ---------- 图标 ---------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    map: '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M8 7.2 10.6 16M16 7.2 13.4 16M8.4 6h7.2"/>',
    bank: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    paper: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 8h5M9 12h6M9 16h4"/><path d="M16 3v4h4"/>',
    review: '<path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="9"/>',
    src: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5"/><path d="M8 13h8M8 16.5h5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>'
  };
  App.icon = function (name, cls) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="' + (cls || '') + '">' + (ICONS[name] || '') + '</svg>';
  };

  /* ---------- 轻量 markdown 渲染（题干 / 课件） ---------- */
  /* ---------- LaTeX（KaTeX 本地渲染；含引号/中文的 $..$ 视为普通文本防误判） ---------- */
  App.TEX_SKIP = /['\u4e00-\u9fff]/;
  App.splitTex = function (s) {
    const out = [];
    const re = /\$([^$\n]{1,400}?)\$/g;
    let last = 0, m;
    while ((m = re.exec(s))) {
      const inner = m[1];
      if (App.TEX_SKIP.test(inner)) continue;
      if (inner.indexOf('\\') < 0 && inner.indexOf('^') < 0 && inner.indexOf('_') < 0 && inner.indexOf('{') < 0) continue;
      if (m.index > last) out.push({ t: 'x', v: s.slice(last, m.index) });
      out.push({ t: 'tex', v: '$' + inner + '$' });
      last = m.index + m[0].length;
    }
    if (last < s.length) out.push({ t: 'x', v: s.slice(last) });
    return out.length ? out : [{ t: 'x', v: s }];
  };
  App.texHtml = function (tex) {
    // KaTeX 的 renderToString 接收纯 LaTeX；去掉 $ 定界符（$ 会被当作非法字符报错显示红字）
    const src = tex.charAt(0) === '$' ? tex.slice(1, -1) : tex;
    try {
      if (window.katex && katex.renderToString) {
        return katex.renderToString(src, { throwOnError: false, displayMode: false, strict: 'ignore' });
      }
    } catch (e) { }
    return esc(tex);
  };
  App.mdInline = function (s) {
    // 行内：图片、粗体、行内代码、LaTeX；其余转义
    let out = '';
    let rest = String(s || '');
    const texParts = App.splitTex(rest);
    if (texParts.length > 1 || texParts[0].t === 'tex') {
      return texParts.map(p => p.t === 'tex' ? App.texHtml(p.v) : App.mdInline(p.v)).join('');
    }
    const re = /!\[([^\]]*)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*/g;
    let last = 0, m;
    while ((m = re.exec(rest))) {
      out += esc(rest.slice(last, m.index));
      if (m[2] !== undefined) {
        out += '<figure class="q-fig" data-act="zoom" data-src="' + esc(m[2]) + '" data-title="' + esc(m[1] || '题目配图') + '">' +
          '<img src="' + esc(m[2]) + '" alt="' + esc(m[1] || '') + '" loading="lazy">' +
          (m[1] ? '<figcaption>' + esc(m[1]) + '</figcaption>' : '') + '</figure>';
      } else if (m[3] !== undefined) out += '<code>' + esc(m[3]) + '</code>';
      else if (m[4] !== undefined) out += '<b>' + esc(m[4]) + '</b>';
      last = m.index + m[0].length;
    }
    out += esc(rest.slice(last));
    return out;
  };
  App.md2html = function (text) {
    const lines = String(text || '').split('\n');
    let html = '', inCode = false, codeBuf = [], listBuf = null;
    const flushList = () => { if (listBuf) { html += '<ul style="margin:4px 0 8px;padding-left:20px">' + listBuf.join('') + '</ul>'; listBuf = null; } };
    for (const raw of lines) {
      const ln = raw;
      if (ln.trim().startsWith('```')) {
        if (inCode) { html += '<div class="codebox">' + esc(codeBuf.join('\n')) + '</div>'; codeBuf = []; inCode = false; }
        else { flushList(); inCode = true; }
        continue;
      }
      if (inCode) { codeBuf.push(ln); continue; }
      // 课件页码标记：转成可定位的锚点（同时避免原样输出被转义成可见标签）
      const pgm = ln.match(/^\s*<p\s+class="pg">\s*·\s*课件\s*p(\d+)\s*·\s*<\/p>\s*$/);
      if (pgm) { flushList(); html += '<div class="pg" id="cw-p' + pgm[1] + '">· 课件 p' + pgm[1] + ' ·</div>'; continue; }
      const hm = ln.match(/^(#{1,6})\s+(.*)/);
      if (hm) { flushList(); const lv = hm[1].length; html += '<h' + Math.min(lv + 1, 6) + ' style="font-size:' + (lv <= 2 ? 15 : 13.5) + 'px;font-weight:600;margin:10px 0 5px">' + App.mdInline(hm[2]) + '</h' + Math.min(lv + 1, 6) + '>'; continue; }
      const lm = ln.match(/^\s*[-*]\s+(.*)/);
      if (lm) { if (!listBuf) listBuf = []; listBuf.push('<li>' + App.mdInline(lm[1]) + '</li>'); continue; }
      flushList();
      if (!ln.trim()) continue;
      html += '<div class="md-line" style="margin:3px 0">' + App.mdInline(ln) + '</div>';
    }
    if (inCode && codeBuf.length) html += '<div class="codebox">' + esc(codeBuf.join('\n')) + '</div>';
    flushList();
    return html;
  };

  /* ---------- 原资料 PDF 跳转 ---------- */
  App.pdfHref = function (file, page) {
    if (!file) return '';
    let href = '../' + file;
    const p = String(page || '').match(/\d+/);
    if (p) href += '#page=' + p[0];
    return encodeURI(href);
  };
  App.pdfLink = function (file, page, label) {
    if (!file || !page) return '';
    return '<a class="pdf-link" href="' + App.pdfHref(file, page) + '" target="_blank" rel="noopener">' + esc(label || '原页') + '</a>';
  };
  /* 知识卡 → 课件扫描版 / 考试大纲（课件章号 ≠ 大纲章号处已对照） */
  App.CW_PDF = {
    1: '1. 第一章 微型计算机基础知识_扫描版.pdf',
    2: '2. 第二章 8086CPU_扫描版.pdf',
    3: '3. 第三章 寻址方式和指令系统_扫描版.pdf',
    4: '4. 第四章 汇编语言程序设计_扫描版.pdf',
    5: '5. 第五章 存储器_扫描版.pdf',
    6: '6. 第六章 IO接口_扫描版.pdf',
    7: '9. 第九章 中断和8259A_扫描版.pdf',
    8: '7. 第七章 可编程定时计数器_扫描版.pdf',
    9: '6. 第六章 IO接口_扫描版.pdf',
    10: '8. 第八章 串行通信和可编程接口芯片8251_扫描版.pdf',
    11: '10. 第十章 模数和数模转换_扫描版.pdf'
  };
  App.conceptPdfLink = function (c) {
    const f = App.CW_PDF[c.ch];
    let h = '';
    if (f) h += '<a class="pdf-link" href="' + App.pdfHref(f) + '" target="_blank" rel="noopener">课件扫描版 ↗</a>';
    h += '<a class="pdf-link" href="' + App.pdfHref('0-849《微机原理及应用》考试大纲.pdf') + '" target="_blank" rel="noopener">考试大纲 ↗</a>';
    return h;
  };

  /* ---------- 存储 ---------- */
  const KEY = 'kb849:v1';
  const DEFAULT = {
    mastery: {}, fav: [], notes: {}, qnotes: {}, qmarks: {}, drafts: {}, qui: {}, review: {}, attempts: {}, wrong: {}, paperDone: {},
    examDate: '', dailyLimit: 15, lastChapter: 2, lastExport: '', createdAt: U.today(),
    paperSession: null, paperRecords: [], bankFilters: {}, bankSession: null
  };
  let state = null;
  const fresh = () => JSON.parse(JSON.stringify(DEFAULT));
  function normalize(st) {
    ['mastery', 'notes', 'qnotes', 'qmarks', 'drafts', 'qui', 'review', 'attempts', 'wrong', 'paperDone'].forEach(k => {
      if (!st[k] || typeof st[k] !== 'object' || Array.isArray(st[k])) st[k] = {};
    });
    ['fav', 'paperRecords'].forEach(k => { if (!Array.isArray(st[k])) st[k] = []; });
    if (st.paperSession && typeof st.paperSession !== 'object') st.paperSession = null;
    if (st.bankSession && typeof st.bankSession !== 'object') st.bankSession = null;
    if (typeof st.dailyLimit !== 'number') st.dailyLimit = 15;
    if (typeof st.examDate !== 'string') st.examDate = '';
    if (!st.bankFilters || typeof st.bankFilters !== 'object') st.bankFilters = {};
    Object.keys(st.qui || {}).forEach(k => {
      if (!st.qui[k] || typeof st.qui[k] !== 'object' || Array.isArray(st.qui[k])) delete st.qui[k];
    });
    // 清理早期浏览器验证时误写入的调试文本（残留于本机学习记录）
    Object.keys(st.qnotes || {}).forEach(k => {
      const v = String(st.qnotes[k]).replace(/\n?\[浏览器验证追加\]/g, '').replace(/\s+$/, '');
      if (v) st.qnotes[k] = v;
      else delete st.qnotes[k];
    });
  }
  App.store = {
    get() {
      if (state) return state;
      try {
        const raw = localStorage.getItem(KEY);
        state = raw ? Object.assign(fresh(), JSON.parse(raw)) : fresh();
        normalize(state);
      } catch (e) { state = fresh(); }
      return state;
    },
    save() {
      try { localStorage.setItem(KEY, JSON.stringify(state)); }
      catch (e) { App.toast('保存失败：浏览器存储空间不足或被禁用'); }
      App.updateBadges();
      // 云同步挂钩：任何进度变化都会走到这里（sync.js 提供，内部直接写 localStorage 防递归）
      if (App._onProgressSaved) { try { App._onProgressSaved(); } catch (e) { } }
    },
    reset() { state = JSON.parse(JSON.stringify(DEFAULT)); App.store.save(); },
    reload() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) { state = Object.assign(fresh(), JSON.parse(raw)); normalize(state); }
      } catch (e) { }
      return state;
    },
    replace(obj) {
      let src = {};
      try { src = obj ? JSON.parse(JSON.stringify(obj)) : {}; } catch (e) { src = {}; }
      state = Object.assign(fresh(), src);
      normalize(state);
      App.store.save();
    },
    key() { return KEY; }
  };
  // 多标签页合并
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue) return;
    try {
      const incoming = JSON.parse(e.newValue);
      const local = state || fresh();
      const merged = Object.assign(fresh(), incoming);
      ['mastery', 'notes', 'qnotes', 'qmarks', 'drafts', 'qui', 'attempts', 'wrong', 'review', 'paperDone'].forEach(k => {
        merged[k] = Object.assign({}, local[k], incoming[k]);
      });
      merged.fav = U.uniq((local.fav || []).concat(incoming.fav || []));
      state = merged; normalize(state);
      if (App.render) App.render();
    } catch (err) { }
  });

  /* ---------- 数据 ---------- */
  const D = App.data = { concepts: [], questions: [], chapters: [], papers: [], byCid: {}, byQid: {}, byChapter: {} };
  App.initData = function () {
    D.chapters = (window.KB_CHAPTERS || []).slice();
    D.concepts = [].concat(window.KB_CONCEPTS_A || [], window.KB_CONCEPTS_B || [], window.KB_CONCEPTS_C || []);
    const qfiles = ['KB_Q_ZT1','KB_Q_ZT2','KB_Q_ZT3','KB_Q_ZT4','KB_Q_ZT5','KB_Q_ZT6','KB_Q_ZT7','KB_Q_ZT8','KB_Q_ZT9','KB_Q_ZT10','KB_Q_ZT11','KB_Q_ZT12','KB_Q_ZT13','KB_Q_ZT14','KB_Q_QH1','KB_Q_QH2','KB_Q_QH3','KB_Q_QH4','KB_Q_QH5'];
    const raw = [];
    qfiles.forEach(k => { if (window[k]) raw.push.apply(raw, window[k]); });
    raw.forEach(q => {
      if (!q.concepts) q.concepts = [];
      // 无章节时按第一个考点反推
      if (!q.ch && q.concepts.length) {
        const c = q.concepts[0];
        const chN = parseInt(String(c).replace('c', ''), 10);
        if (chN) q.ch = chN;
      }
    });
    D.questions = raw;
    D.byCid = {}; D.byQid = {}; D.byChapter = {};
    D.concepts.forEach(c => { D.byCid[c.id] = c; (D.byChapter[c.ch] = D.byChapter[c.ch] || []).push(c); });
    D.questions.forEach(q => {
      D.byQid[q.id] = q;
      q.concepts.forEach(cid => {
        const c = D.byCid[cid];
        if (c) (c.qids = c.qids || []).push(q.id);
      });
    });
    D.papers = (window.KB_PAPERS || []).slice();
    D.byPaper = {};
    D.papers.forEach(p => { D.byPaper[p.id] = p; p.sections.forEach(s => s.ids.forEach(id => { if (D.byQid[id]) D.byQid[id].paper = p.id; })); });
    D.cw = (window.KB_COURSEWARE || []).slice();
  };

  /* ---------- 掌握度与复习 ---------- */
  const MASTERY_LABEL = ['未学', '模糊', '会', '熟练'];
  App.MASTERY_LABEL = MASTERY_LABEL;
  /* 大纲要求等级：0=基本了解（大纲无标）1=掌握（※）2=熟练掌握（※※） */
  App.REQ_LABEL = ['基本了解', '掌握', '熟练掌握'];
  App.REQ_MARK = ['了解', '※', '※※'];
  App.reqBadge = function (req, full) {
    const r = req || 0;
    return '<span class="req-badge req' + r + '" title="考试大纲要求：' + App.REQ_LABEL[r] + '">' +
      (full ? App.REQ_LABEL[r] + ' ' : '') + App.REQ_MARK[r] + '</span>';
  };
  App.answerLabel = function (q) {
    if (!q) return '参考答案';
    if (!q.answer) return '资料未提供答案（可对照课件与考点卡自评）';
    if (q.source === '真题') return '参考答案（' + q.year + ' 卷答案' + (q.level === '复试' ? ' · 复试' : '') + '）';
    return '参考答案';
  };
  App.mastery = cid => (App.store.get().mastery[cid] || 0);

  /* ---------- 三状态自动批改（选择/判断精确判分；其余题型文本比对） ---------- */
  App.GRADE_LABEL = { full: '完全一致', part: '部分一致', none: '完全不一致' };
  App.gradeChip = function (g, prefix) {
    if (!g) return '';
    const cls = g === 'full' ? 'ok' : g === 'part' ? 'warn' : 'danger';
    return '<span class="chip ' + cls + ' tiny">' + esc((prefix || '自动比对') + '·' + App.GRADE_LABEL[g]) + '</span>';
  };
  App.normCmp = function (s) {
    return String(s || '')
      .replace(/```[a-zA-Z]*\n?/g, '\n')
      .replace(/<!--[^>]*-->/g, '')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/^(?:答|解|参考答案)[:：]?\s*/gm, '')
      .replace(/[\s\u3000]+/g, '')
      .replace(/[，。；：、“”‘’！？（）【】《》…·—\-_,.;:!?"'`~@#\$%\^&\*\+\=\|\\\/<>]/g, '')
      .toLowerCase();
  };
  App.gradeText = function (user, ref) {
    const a = App.normCmp(user), b = App.normCmp(ref);
    if (!a || !ref) return { grade: null, ratio: 0, hit: 0, dice: 0 };
    if (a === b) return { grade: 'full', ratio: 1, hit: 1, dice: 1 };
    // 字符 bigram Dice 相似度
    const grams = s => { const m = new Map(); for (let i = 0; i < s.length - 1; i++) { const g = s.substr(i, 2); m.set(g, (m.get(g) || 0) + 1); } return m; };
    const ga = grams(a), gb = grams(b);
    let inter = 0, ta = 0, tb = 0;
    ga.forEach(v => ta += v); gb.forEach(v => tb += v);
    ga.forEach((v, g) => { const w = gb.get(g); if (w) inter += Math.min(v, w); });
    const dice = (ta && tb) ? 2 * inter / (ta + tb) : 0;
    // 要点覆盖率：参考答案的关键 token（英文/数字串与中文连串）被用户作答覆盖的比例。
    // 只答部分小问时 cover 显著下降，防止「答一半」被误判为完全一致。
    const toks = s => (String(s).match(/[A-Za-z0-9]+|[\u4e00-\u9fff]{2,}/g) || []);
    const rt = Array.from(new Set(toks(ref).map(t => t.toLowerCase()))).filter(t => t.length >= 2);
    let hitN = 0;
    rt.forEach(t => { if (a.indexOf(t) >= 0) hitN++; });
    const cover = rt.length ? hitN / rt.length : 0;
    // 综合匹配度：覆盖率为主、相似度为辅
    const score = 0.6 * cover + 0.4 * dice;
    // 完全一致：要点几乎全覆盖（≥85%）且文本基本吻合；漏答要点会被 cover 拉低落入部分一致
    if (cover >= 0.85 && dice >= 0.45) return { grade: 'full', ratio: Math.round(score * 100) / 100, hit: cover, dice };
    const grade = score >= 0.1 ? 'part' : 'none';
    return { grade, ratio: Math.round(score * 100) / 100, hit: cover, dice };
  };

  App.setMastery = function (cid, v, silent) {
    const s = App.store.get();
    s.mastery[cid] = v;
    s.lastChapter = (D.byCid[cid] || {}).ch || s.lastChapter;
    if (v === 0) delete s.review['c:' + cid];
    else App.schedule('c:' + cid, v === 1 ? 1 : v === 2 ? 2 : 3);
    App.store.save();
    if (['map', 'home', 'review'].indexOf(App.route.name) >= 0) App.render();
    if (!silent) App.toast('已记为「' + MASTERY_LABEL[v] + '」');
  };
  App.schedule = function (key, grade) {
    const s = App.store.get();
    const it = s.review[key] || { iv: 0, reps: 0 };
    let iv;
    if (grade === 0) iv = 1;
    else if (grade === 1) iv = 3;
    else if (grade === 2) iv = it.reps ? Math.min(60, Math.max(7, Math.round((it.iv || 7) * 1.9))) : 7;
    else iv = 14;
    it.iv = iv; it.reps = (it.reps || 0) + 1; it.due = U.addDays(U.today(), iv); it.last = grade;
    s.review[key] = it;
  };
  App.dueItems = function () {
    const s = App.store.get(), t = U.today(), out = [];
    Object.keys(s.review).forEach(k => {
      if (k.indexOf('c:') !== 0) return;
      const it = s.review[k];
      if (it.due && it.due <= t) out.push({ cid: k.slice(2), due: it.due, iv: it.iv });
    });
    return out.sort((a, b) => (a.due < b.due ? -1 : 1));
  };
  App.dueCount = function () {
    const s = App.store.get(), t = U.today();
    let n = 0;
    Object.keys(s.review).forEach(k => { const it = s.review[k]; if (it && it.due && it.due <= t) n++; });
    return n;
  };
  App.wrongList = function () {
    const s = App.store.get();
    return Object.keys(s.wrong).map(qid => ({ qid, q: D.byQid[qid], w: s.wrong[qid] }))
      .filter(x => x.q).sort((a, b) => (a.w.at < b.w.at ? 1 : -1));
  };

  /* ---------- 提示与模态 ---------- */
  App.toast = function (msg) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 1900);
  };
  App.modal = function (html) {
    const m = $('#modal');
    m.innerHTML = '<div class="modal-inner"><button class="modal-close" data-act="modal-close">' + App.icon('close') + '</button>' + html + '</div>';
    m.hidden = false;
  };
  App.closeModal = function () { $('#modal').hidden = true; $('#modal').innerHTML = ''; };
  App.imageModal = function (src, title, note) {
    App.modal('<img src="' + esc(src) + '" alt="' + esc(title) + '" style="max-width:min(860px,92vw)">' +
      '<div class="modal-pad"><h3>' + esc(title || '') + '</h3><p class="small muted">' + esc(note || '') + '</p></div>');
  };

  /* ---------- 路由 ---------- */
  const ROUTES = {
    home: { title: '复习首页' }, bank: { title: '题库' }, paper: { title: '真题套卷' },
    map: { title: '知识地图' }, review: { title: '错题复练' }, sources: { title: '课件与资料' }
  };
  App.route = { name: 'home', param: null };
  App.go = function (name, param, push) {
    if (App.panelCid) App.closePanel();
    App.route = { name, param: param || null };
    if (push !== false) {
      const h = '#/' + name + (param ? '/' + encodeURIComponent(param) : '');
      if (location.hash !== h) history.pushState(null, '', h);
    }
    App.render();
  };
  App.parseHash = function () {
    const m = (location.hash || '').match(/^#\/([a-z]+)(?:\/(.+))?$/);
    if (m && ROUTES[m[1]]) App.route = { name: m[1], param: m[2] ? decodeURIComponent(m[2]) : null };
  };
  App.render = function () {
    const r = App.route, v = $('#view');
    $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.route === r.name));
    const t = (ROUTES[r.name] || ROUTES.home).title;
    $('#crumb').innerHTML = '<b>' + esc(t) + '</b>';
    window.scrollTo({ top: 0, behavior: 'auto' });
    v.innerHTML = '';
    const fn = App['view_' + r.name];
    if (fn) fn(v, r.param); else App.view_home(v);
    App.updateBadges();
    if (App.updateTlFab) App.updateTlFab();
    $('#rail').classList.remove('open');
  };
  App.updateBadges = function () {
    const s = App.store.get();
    const bWrong = $('#badge-wrong');
    if (bWrong) { const n = App.wrongList().filter(x => !x.w.resolved).length; bWrong.textContent = n || ''; bWrong.style.display = n ? '' : 'none'; }
    const bBank = $('#badge-bank');
    if (bBank) bBank.textContent = D.questions.length;
    const rd = $('#railDue');
    if (rd) { const d = App.dueCount(); rd.textContent = d ? d + ' 项复习到期' : ''; }
  };

  /* ---------- 知识卡（全部关联题可翻阅） ---------- */
  App.panelCid = null;
  App.panelQuery = '';
  App.panelQFilter = { type: '', year: '' };
  App.openConcept = function (cid, opts) {
    const c = D.byCid[cid];
    if (!c) return;
    App.panelCid = cid;
    App.panelQuery = (opts && opts.q) || '';
    App.panelQFilter = { type: '', year: '' };
    App.renderPanel();
    $('#panel').classList.add('open');
    document.body.classList.add('panel-open');
    if (App.panelQuery) {
      setTimeout(function () {
        const hit = $('#panel .qhit');
        if (hit) hit.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 60);
    }
  };
  App.closePanel = function () {
    $('#panel').classList.remove('open');
    document.body.classList.remove('panel-open');
    App.panelCid = null;
    App.panelQuery = '';
  };

  function stripLen(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n) + '…' : s; }
  App.stripLen = stripLen;

  App.renderPanel = function () {
    const cid = App.panelCid; if (!cid) return;
    const c = D.byCid[cid], s = App.store.get();
    const m = App.mastery(cid);
    const fav = (s.fav || []).indexOf(cid) >= 0;
    const ch = D.chapters.find(x => x.id === c.ch) || {};
    let qids = (c.qids || []).slice();
    const pq = App.panelQuery || '';
    const hl = (x) => U.hl(x, pq);
    const hasQ = (x) => !!pq && String(x || '').toLowerCase().indexOf(pq.toLowerCase()) >= 0;
    const qcls = (x) => hasQ(x) ? ' qhit' : '';
    const flt = App.panelQFilter;
    const shownQids = qids.filter(qid => {
      const q = D.byQid[qid];
      if (!q) return false;
      if (flt.type && q.type !== flt.type) return false;
      if (flt.year && String(q.year || '强化') !== flt.year) return false;
      return true;
    });

    let html = '<div class="panel-hd">' +
      '<button class="panel-close" data-act="panel-close">' + App.icon('close') + '</button>' +
      '<div class="row"><span class="chip accent">第' + c.ch + '章 ' + esc(ch.short || '') + '</span>' +
      App.reqBadge(c.req, true) +
      '<span class="chip tiny">' + (c.outline ? esc(String(c.outline).slice(0, 24)) : '') + '</span></div>' +
      '<h3>' + hl(c.name) + '</h3>' +
      (c.en ? '<div class="en">' + esc(c.en) + '</div>' : '') +
      '<div class="row" style="margin-top:10px"><button class="btn sm" data-act="concept-map" data-cid="' + cid + '">在知识地图中查看 →</button></div>' +
      '</div>';

    html += '<div class="panel-bd" id="panelBody">';
    html += '<div class="k-sec"><h5>掌握程度</h5><div class="mastery">' +
      MASTERY_LABEL.map((t, i) => '<button data-act="mastery" data-v="' + i + '" class="mv' + i + (m === i ? ' on' : '') + '">' + t + '</button>').join('') +
      '</div></div>';

    html += '<div class="k-sec' + qcls(c.def) + '"><h5>定义与适用场景</h5><div class="k-def">' + hl(c.def) + '</div></div>';

    if (c.steps && c.steps.length) {
      html += '<div class="k-sec"><h5>解题步骤</h5><ol class="k-points" style="counter-reset:none">' +
        c.steps.map(p => '<li>' + hl(p) + '</li>').join('') + '</ol></div>';
    }
    if (c.points && c.points.length) {
      html += '<div class="k-sec' + (c.points.some(p => hasQ(p)) ? ' qhit' : '') + '"><h5>必须掌握的要点</h5><ul class="k-points">' +
        c.points.map(p => '<li>' + hl(p) + '</li>').join('') + '</ul></div>';
    }
    if (c.pitfalls && c.pitfalls.length) {
      html += '<div class="k-sec"><h5>常见失分点</h5><div class="k-pit"><ul style="margin:0;padding:0 0 0 2px;list-style:disc inside">' +
        c.pitfalls.map(p => '<li>' + hl(p) + '</li>').join('') + '</ul></div></div>';
    }

    if (qids.length) {
      const types = U.uniq(qids.map(id => (D.byQid[id] || {}).type).filter(Boolean));
      const yl = U.uniq(qids.map(id => { const q = D.byQid[id]; return q && q.year ? String(q.year) : '强化'; })).sort();
      html += '<div class="k-sec"><h5>关联题目 · ' + qids.length + ' 题（可全部翻阅开练）</h5>' +
        '<div class="q-filter-row">' +
        '<button class="btn sm' + (!flt.type && !flt.year ? ' on' : '') + '" data-act="qf-clear">全部 ' + qids.length + '</button>' +
        types.map(t => '<button class="btn sm' + (flt.type === t ? ' on' : '') + '" data-act="qf-type" data-v="' + esc(t) + '">' + esc(t) + '</button>').join('') +
        yl.map(y => '<button class="btn sm' + (flt.year === y ? ' on' : '') + '" data-act="qf-year" data-v="' + esc(y) + '">' + esc(y) + '</button>').join('') +
        '<button class="btn sm primary" data-act="panel-practice" style="margin-left:auto">' + App.icon('play') + ' 全部开练</button>' +
        '</div>' +
        '<div class="q-list-full">' + shownQids.map(qid => {
          const q = D.byQid[qid];
          const att = s.attempts[qid];
          return '<div class="q-link' + (att ? (att.ok ? ' done' : ' bad') : '') + '" data-act="goto-q" data-qid="' + qid + '">' +
            '<span class="y">' + (q.year || '强化') + '</span>' +
            '<span class="t">' + esc(stripLen(q.stem.replace(/```[\s\S]*?```/g, ' [程序] ').replace(/!\[[^\]]*\]\([^)]+\)/g, ''), 40)) + '</span>' +
            '<span class="chip tiny">' + esc(q.type) + '</span>' +
            (q.source === '强化专题' ? '<span class="chip tiny practice">强化</span>' : '') +
            (att ? '<span class="chip tiny ' + (att.ok ? 'ok' : 'danger') + '">' + (att.ok ? '对' : '错') + '</span>' : '') +
            '</div>';
        }).join('') + '</div>' +
        (shownQids.length !== qids.length ? '<div class="small muted" style="margin-top:5px">筛选后 ' + shownQids.length + ' / ' + qids.length + ' 题</div>' : '') +
        '</div>';
    } else {
      html += '<div class="k-sec"><h5>关联题目</h5><div class="small muted">该考点暂无自动关联题；可用上方搜索在题库中按关键词检索。</div></div>';
    }

    html += '<div class="k-sec"><h5>原资料入口</h5><div class="row" style="gap:6px;flex-wrap:wrap">' + App.conceptPdfLink(c) + '</div>' +
      '<div class="small muted" style="margin-top:4px">新标签页打开原 PDF。课件扫描版按机构课件章号；与大纲章号的对照见「课件与资料」页。</div></div>';

    html += '<div class="k-sec"><h5>我的笔记</h5><textarea class="note-area" data-act="note" data-cid="' + cid + '" placeholder="记录自己的口诀、易混点…">' + esc(s.notes[cid] || '') + '</textarea>' +
      '<div class="small muted" style="margin-top:5px">自动保存到本机浏览器</div></div>';

    html += '<div class="small muted" style="border-top:1px solid var(--line-2);padding-top:10px">' + esc(ch.note || '') + '</div>';
    html += '</div>';

    html += '<div class="panel-ft">' +
      '<button class="btn sm ' + (fav ? 'on' : '') + '" data-act="fav">' + App.icon('star', '') + (fav ? ' 已收藏' : ' 收藏') + '</button>' +
      '<button class="btn sm" data-act="ask-related" style="margin-left:auto">做关联题</button>' +
      '</div>';

    $('#panel').innerHTML = html;
  };

  /* ---------- 事件委托 ---------- */
  App.bindGlobal = function () {
    document.addEventListener('click', function (e) {
      const t = e.target.closest('[data-act]');
      const act = t && t.dataset.act;

      if (e.target.closest('[data-route]')) {
        e.preventDefault();
        App.go(e.target.closest('[data-route]').dataset.route);
        return;
      }
      if (e.target.id === 'modal') { App.closeModal(); return; }
      if (!act) return;
      switch (act) {
        case 'panel-close': App.closePanel(); break;
        case 'mastery': App.setMastery(App.panelCid, +t.dataset.v); App.renderPanel(); break;
        case 'fav': {
          const s = App.store.get(), cid = App.panelCid;
          const i = s.fav.indexOf(cid);
          if (i >= 0) s.fav.splice(i, 1); else s.fav.push(cid);
          App.store.save(); App.renderPanel(); App.toast(i >= 0 ? '已取消收藏' : '已收藏');
          break;
        }
        case 'zoom': App.imageModal(t.dataset.src, t.dataset.title, t.dataset.note); break;
        case 'sr-concept': App.closeModal(); App.openConcept(t.dataset.cid); break;
        case 'concept-map': App.closePanel(); App.go('map'); setTimeout(() => App.focusConceptInMap && App.focusConceptInMap(t.dataset.cid), 80); break;
        case 'sr-q':
        case 'sr-qnote':
          App.closeModal(); App.qUI = {};
          App.bankState.session = { ids: [t.dataset.qid], idx: 0, t0: Date.now(), answers: {} };
          App.go('bank'); break;
        case 'sr-cw': {
          App.closeModal();
          const ci = +t.dataset.i || 0, pg = +t.dataset.p || 1;
          App.cwState.idx = ci;
          App.go('sources', 'cw:' + ci);
          setTimeout(() => {
            const el = document.getElementById('cw-p' + pg);
            if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start', behavior: 'auto' });
          }, 80);
          break;
        }
        case 'sr-paper': App.closeModal(); App.go('paper', t.dataset.pid); break;
        case 'sr-chapter': {
          App.closeModal();
          const ch = +t.dataset.ch || 1;
          App.mapState.mode = 'list'; App.mapState.q = ''; App.mapState.open[ch] = true;
          App.go('map', 'list');
          setTimeout(() => {
            const el = document.querySelector('.chapter[data-ch="' + ch + '"]');
            if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start', behavior: 'auto' });
          }, 80);
          break;
        }
        case 'sr-doc': {
          App.closeModal(); App.go('sources');
          setTimeout(() => {
            const el = document.querySelector('.doc[data-doc="' + (+t.dataset.doc || 0) + '"]');
            if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'auto' });
          }, 80);
          break;
        }
        case 'modal-close': App.closeModal(); break;
        case 'goto-q': App.closePanel(); App.go('bank', 'q:' + t.dataset.qid); break;
        case 'qf-type': App.panelQFilter.type = App.panelQFilter.type === t.dataset.v ? '' : t.dataset.v; App.renderPanel(); break;
        case 'qf-year': App.panelQFilter.year = App.panelQFilter.year === t.dataset.v ? '' : t.dataset.v; App.renderPanel(); break;
        case 'qf-clear': App.panelQFilter = { type: '', year: '' }; App.renderPanel(); break;
        case 'panel-practice': {
          const ids = App.panelQFilter.type || App.panelQFilter.year
            ? (function () {
                const flt = App.panelQFilter;
                return (D.byCid[App.panelCid].qids || []).filter(id => {
                  const q = D.byQid[id];
                  if (!q) return false;
                  if (flt.type && q.type !== flt.type) return false;
                  if (flt.year && String(q.year || '强化') !== flt.year) return false;
                  return true;
                });
              })()
            : (D.byCid[App.panelCid].qids || []).slice();
          if (!ids.length) { App.toast('没有可练题目'); break; }
          App.closePanel(); App.qUI = {};
          App.bankState.session = { ids, idx: 0, t0: Date.now(), answers: {} };
          App.bankState.restored = true;
          App.store.get().bankSession = null;
          App.go('bank');
          break;
        }
        case 'ask-related': {
          const cid = App.panelCid, qids = (D.byCid[cid] || {}).qids || [];
          App.closePanel();
          if (!qids.length) { App.toast('该考点暂无关联题'); break; }
          App.bankState.concept = cid; App.bankState.session = null; App.bankState.q = '';
          App.bankState.restored = true;
          App.store.get().bankSession = null; App.store.save();
          App.go('bank');
          break;
        }
      }
    });

    document.addEventListener('input', function (e) {
      const t = e.target;
      if (t.dataset && t.dataset.act === 'note') {
        const s = App.store.get();
        s.notes[t.dataset.cid] = t.value;
        App.store.save();
      }
      if (t.dataset && t.dataset.act === 'draft') {
        const s = App.store.get();
        s.drafts[t.dataset.qid] = t.value;
        if (App.saveUi) App.saveUi(t.dataset.qid); else App.store.save();
      }
    });

    window.addEventListener('popstate', function () { App.parseHash(); App.render(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { App.closeModal(); App.closePanel(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); App.openSearch(); }
    });
  };

  /* ---------- 全局搜索（知识点 / 题目 / 课件 / 套卷 / 大纲章节 / 资料清单） ---------- */
  App.nzQuery = function (s) {
    return String(s || '').replace(/[\s\u3000]+/g, '');
  };
  /* 课件按页建索引：搜索命中后可直接跳到「课件与资料」对应章、对应页 */
  App.cwIndex = null;
  App.buildCwIndex = function () {
    if (App.cwIndex) return App.cwIndex;
    const idx = [];
    (D.cw || []).forEach((c, ci) => {
      const lines = String(c.md || '').split('\n');
      let cur = null;
      lines.forEach(ln => {
        const pm = ln.match(/<p\s+class="pg">\s*·\s*课件\s*p(\d+)\s*·\s*<\/p>/);
        if (pm) {
          cur = { ci, kj: c.kj, kb: c.kb, title: c.title, page: +pm[1], lines: [] };
          idx.push(cur);
        } else if (cur) cur.lines.push(ln);
      });
    });
    idx.forEach(p => {
      p.text = p.lines.join('\n')
        .replace(/```[a-zA-Z]*/g, '')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1 ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\$([^$\n]+)\$/g, '$1')
        .replace(/\\([a-zA-Z]+)/g, '$1')
        .replace(/[{}_^~|#*`>]/g, ' ')
        .replace(/\s+/g, ' ').trim();
    });
    App.cwIndex = idx;
    return idx;
  };
  /* 截取命中位置附近的上下文并高亮（优先原文匹配，再退化为忽略空格匹配） */
  App.searchSnippet = function (text, raw, len) {
    const src = String(text || '').replace(/\s+/g, ' ').trim();
    const q = App.nzQuery(raw).toLowerCase();
    let at = raw ? src.toLowerCase().indexOf(raw.toLowerCase()) : -1;
    if (at < 0 && q) {
      const packed = App.nzQuery(src).toLowerCase(), pi = packed.indexOf(q);
      if (pi >= 0) {
        let n = 0, i = 0;
        for (; i < src.length && n <= pi; i++) if (!/\s/.test(src.charAt(i))) n++;
        at = Math.max(0, i - 1);
      }
    }
    if (at < 0) at = 0;
    const n = len || 52, start = Math.max(0, at - 18);
    return U.hl((start ? '…' : '') + src.slice(start, start + n) + (start + n < src.length ? '…' : ''), raw);
  };
  App.openSearch = function (kw) {
    App.modal('<div class="modal-pad search-modal"><h3>全站检索</h3>' +
      '<p class="small muted" style="margin:2px 0 12px">覆盖考点卡、题库（含选项/答案）、课件全文（按页）、真题套卷、大纲章节、资料清单与我的笔记；如 8255A、LEA、BHE、8253、EOC</p>' +
      '<input id="globalSearch" placeholder="输入关键词…" value="' + esc(kw || '') + '">' +
      '<div id="searchResults"></div></div>');
    const inp = $('#globalSearch');
    if (kw) inp.value = kw;
    inp.focus(); inp.select();
    let composing = false;
    const run = () => {
      if (composing) return;
      const q0 = inp.value.trim();
      const q = App.nzQuery(q0).toLowerCase();
      const box = $('#searchResults');
      if (!q) { box.innerHTML = '<div class="small muted" style="margin-top:14px">输入关键词开始检索。</div>'; return; }
      const st = App.store.get();
      st.recentSearch = [q0].concat((st.recentSearch || []).filter(x => x !== q0)).slice(0, 6);
      App.store.save();
      const has = s => App.nzQuery(s).toLowerCase().includes(q);
      const cs = D.concepts.filter(c =>
        has(c.name) || (c.aliases || []).some(has) || has(c.en) || has(c.def)
      ).slice(0, 8);
      const qs = D.questions.filter(x => has([
        x.stem, x.answer, x.id, x.source, x.year, x.no, x.ansNote || '', x.note || '',
        Array.isArray(x.options) ? x.options.join(' ') : ''
      ].join(' '))).slice(0, 10);
      const cwCount = p => {
        const t = p.text.toLowerCase(); let n = 0, i = 0;
        while (q && (i = t.indexOf(q, i)) >= 0) { n++; i += q.length; }
        return n;
      };
      const cw = App.buildCwIndex().filter(p => has(p.title + ' ' + p.kj + ' ' + p.kb + ' ' + p.text))
        .sort((a, b) => cwCount(b) - cwCount(a)).slice(0, 8);
      const ps = D.papers.filter(p => has([p.title, p.year, p.version, p.total, p.duration].join(' '))).slice(0, 6);
      const chs = D.chapters.filter(c => has([c.name, c.short, c.outline, c.note].join(' '))).slice(0, 5);
      const docs = (App.DOC_ITEMS || []).map((d, i) => ({ d, i }))
        .filter(x => has([x.d.kind, x.d.name, x.d.pages, x.d.attr, x.d.use, x.d.note].join(' '))).slice(0, 5);
      const nt = [];
      Object.keys(st.notes || {}).forEach(cid => { if (has(st.notes[cid])) nt.push({ cid, text: st.notes[cid] }); });
      Object.keys(st.qnotes || {}).forEach(qid => { if (has(st.qnotes[qid])) nt.push({ qid, text: st.qnotes[qid] }); });
      const ntShown = nt.slice(0, 5);
      const total = cs.length + qs.length + cw.length + ps.length + chs.length + docs.length + ntShown.length;
      const group = (title, arr, body, cap) => !arr.length ? '' :
        '<div class="sr-group"><h6>' + title + ' · ' + arr.length + (cap && arr.length >= cap ? '（仅列前 ' + cap + '）' : '') + '</h6>' + body + '</div>';
      const groups =
        group('考点卡', cs, cs.map(c => '<div class="hit" data-act="sr-concept" data-cid="' + c.id + '"><b>' + U.hl(c.name, q0) + '</b><span>第' + c.ch + '章 · ' + U.hl(App.stripLen(c.def, 56), q0) + '</span></div>').join(''), 8) +
        group('题目', qs, qs.map(x => '<div class="hit" data-act="sr-q" data-qid="' + x.id + '"><b>' + (x.year || '强化') + ' · ' + esc(x.type) + ' · ' + U.hl(App.stripLen(x.stem.replace(/```[\s\S]*?```/g, ' [程序] ').replace(/!\[[^\]]*\]\([^)]+\)/g, ''), 44), q0) + '</b><span class="muted">第' + (x.ch || '?') + '章 · ' + esc(x.source) + (x.answer ? ' · 有答案' : '') + '</span></div>').join(''), 10) +
        group('课件全文', cw, cw.map(p => '<div class="hit" data-act="sr-cw" data-i="' + p.ci + '" data-p="' + p.page + '"><b>课件第' + p.kj + '章（大纲第' + p.kb + '章）· p' + p.page + '</b><span>' + U.hl(App.stripLen(p.title, 22), q0) + ' · ' + App.searchSnippet(p.text, q0) + '</span></div>').join(''), 8) +
        group('真题套卷', ps, ps.map(p => '<div class="hit" data-act="sr-paper" data-pid="' + esc(p.id) + '"><b>' + U.hl(p.title, q0) + '</b><span class="muted">' + p.total + ' 分 · ' + p.sections.length + ' 板块 · ' + p.sections.reduce((n, s) => n + s.ids.length, 0) + ' 题</span></div>').join(''), 6) +
        group('大纲章节', chs, chs.map(c => '<div class="hit" data-act="sr-chapter" data-ch="' + c.id + '"><b>第' + c.id + '章 · ' + U.hl(c.name, q0) + '</b><span>' + U.hl(App.stripLen(c.outline || c.note || '', 56), q0) + '</span></div>').join(''), 5) +
        group('资料清单', docs, docs.map(x => '<div class="hit" data-act="sr-doc" data-doc="' + x.i + '"><b>' + U.hl(x.d.kind + ' · ' + x.d.name, q0) + '</b><span>' + U.hl(App.stripLen(x.d.use + ' · ' + x.d.note, 56), q0) + '</span></div>').join(''), 5) +
        group('我的笔记', ntShown, ntShown.map(x => x.qid
          ? '<div class="hit" data-act="sr-qnote" data-qid="' + esc(x.qid) + '"><b>题目笔记 · ' + U.hl(App.stripLen((D.byQid[x.qid] || {}).stem || x.qid, 22), q0) + '</b><span>' + App.searchSnippet(x.text, q0, 56) + '</span></div>'
          : '<div class="hit" data-act="sr-concept" data-cid="' + esc(x.cid) + '"><b>' + U.hl((D.byCid[x.cid] || {}).name || x.cid, q0) + '</b><span>' + App.searchSnippet(x.text, q0, 56) + '</span></div>').join(''), 5);
      box.innerHTML = '<div class="sr-summary">共 ' + total + ' 条命中（各组按相关度取前若干条）</div>' +
        (groups || '<div class="small muted" style="margin-top:14px">未找到匹配内容，试试芯片型号、指令或章节名。</div>');
    };
    inp.addEventListener('compositionstart', () => { composing = true; });
    inp.addEventListener('compositionend', () => { composing = false; run(); });
    inp.addEventListener('input', U.debounce(() => { if (!composing) run(); }, 160));
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
    run();
  };
})();
