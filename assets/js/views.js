/* ============ 视图：复习首页 / 知识地图 / 课件与资料 / 错题复练 ============ */
(function () {
  const App = window.App, U = App.util, $ = U.$, $$ = U.$$, esc = U.esc, D = App.data;

  /* ---------------- 复习首页 ---------------- */
  App.view_home = function (v) {
    const s = App.store.get();
    const total = D.concepts.length;
    const examN = D.questions.filter(q => q.source === '真题').length;
    const qhN = D.questions.length - examN;
    const mastered = D.concepts.filter(c => App.mastery(c.id) >= 2).length;
    const due = App.dueItems();
    const dueAll = App.dueCount();
    const wrongAll = App.wrongList();
    const wrong = wrongAll.filter(x => !x.w.resolved);
    const att = Object.keys(s.attempts);
    const okN = att.filter(k => s.attempts[k].ok).length;
    const chMeta = D.chapters.find(c => c.id === s.lastChapter) || D.chapters[0];
    // 首次模考候选：未做过任何题的年份卷
    const freshPapers = D.papers.filter(p => !p.sections.some(sec => sec.ids.some(id => (s.paperDone || {})[id] || (s.attempts || {})[id])));

    let days = null;
    if (s.examDate) days = U.diffDays(U.today(), s.examDate);

    let h = '';
    h += '<div class="hero"><div class="hero-count">' + (days === null ? '<b>—</b><span>未设置考试日期</span>' :
      (days >= 0 ? '<b>' + days + '</b><span>天后考试</span>' : '<b>' + Math.abs(days) + '</b><span>天前已过考试日期</span>')) + '</div>' +
      '<h1>849 微机原理及应用 · 复习工作台</h1>' +
      '<p>以官方大纲 11 章组织知识，以 2010—2026 十四份真题与强化练习训练，以 2026 回忆卷做严格模考。所有进度保存在本机。</p>' +
      '<div class="hero-stats">' +
      '<div><b>' + total + '</b><span>知识节点</span></div>' +
      '<div><b>' + D.questions.length + '</b><span>题库总题量</span></div>' +
      '<div><b>' + examN + '</b><span>真题题量</span></div>' +
      '<div><b>' + qhN + '</b><span>强化练习</span></div>' +
      '<div><b>' + D.papers.length + '</b><span>套卷</span></div>' +
      '<div><b>' + mastered + '</b><span>已掌握节点</span></div>' +
      '<div><b>' + dueAll + '</b><span>今日到期</span></div>' +
      '</div></div>';

    h += '<div class="grid g3">';
    h += '<div class="tile clickable" data-act="home-continue"><h4><span class="ico">→</span>继续上次章节</h4>' +
      '<p>第' + chMeta.id + '章 ' + esc(chMeta.name) + ' · 大纲 ' + esc(chMeta.outline.slice(0, 18)) + '…</p><div class="go">进入知识地图</div></div>';
    h += '<div class="tile clickable" data-act="home-wrong"><h4><span class="ico">×</span>待重做失分题</h4>' +
      '<p>' + (wrong.length ? wrong.length + ' 道题记录在错题本' : '还没有错题记录') + '</p><div class="go">打开错题复练</div></div>';
    h += '<div class="tile clickable" data-act="home-paper"><h4><span class="ico">卷</span>真题模考</h4>' +
      '<p>' + (freshPapers.length ? freshPapers.length + ' 套还没动过的卷可留作首次模考（' + freshPapers.slice(0, 3).map(p => p.year).join('、') + '…）' : '五套卷都已动过，可再考或看错题') + '</p><div class="go">进入套卷</div></div>';
    h += '<div class="tile clickable" data-act="home-drill"><h4><span class="ico">▷</span>短时专项</h4>' +
      '<p>从当前题库随机抽 8 题，覆盖各章与题型</p><div class="go">立即开始</div></div>';
    h += '<div class="tile clickable" data-act="home-bank"><h4><span class="ico">▤</span>专项训练</h4>' +
      '<p>指令合法性 · 读程序追踪 · 译码与端口 · 8253/8255A 初始化，用筛选组合直取同型题组</p><div class="go">打开题库</div></div>';
    h += '<div class="tile clickable" data-act="home-sources"><h4><span class="ico">▤</span>课件阅读</h4>' +
      '<p>机构课件第 1—10 章已转录成文，图片齐全，与大纲章号对照</p><div class="go">去阅读</div></div>';
    h += '</div>';

    h += '<h2 class="sec"><span class="num">01</span>今日复习队列</h2>';
    if (due.length) {
      const cap = s.dailyLimit || 15;
      h += '<div class="small muted" style="margin:-2px 0 8px">到期 ' + due.length + ' 项，今日上限 ' + cap + ' 项，可到「错题复练」调整。</div>';
      h += '<div class="due-list">' + due.slice(0, cap).map(it => {
        const c = D.byCid[it.cid];
        if (!c) return '';
        return '<div class="due-item" data-act="open-c" data-cid="' + c.id + '">' +
          '<span class="dot m' + App.mastery(c.id) + '"></span>' +
          '<span class="nm">' + esc(c.name) + '</span>' +
          '<span class="ch">第' + c.ch + '章</span><span class="chip warn tiny">到期 ' + esc(it.due) + '</span></div>';
      }).join('') + '</div>';
    } else {
      const pool = (D.byChapter[s.lastChapter] || D.concepts).filter(c => App.mastery(c.id) < 2).slice(0, 6);
      h += '<div class="callout">今天没有到期的复习卡。下面按「尚未掌握 + 上次章节」推荐 6 个节点作为今日起点。</div>';
      h += '<div class="due-list">' + pool.map(c =>
        '<div class="due-item" data-act="open-c" data-cid="' + c.id + '">' +
        '<span class="dot m' + App.mastery(c.id) + '"></span><span class="nm">' + esc(c.name) + '</span>' +
        '<span class="ch">第' + c.ch + '章</span></div>').join('') + '</div>';
    }

    h += '<h2 class="sec"><span class="num">02</span>一条完整的学习路径</h2>';
    h += '<div class="grid g4">' +
      '<div class="tile clickable" data-act="home-continue"><h4><span class="ico">1</span>看考点卡</h4><p>在知识地图打开本章，按「定义 → 解题步骤 → 要点 → 失分点」过一遍。</p><div class="go">去知识地图</div></div>' +
      '<div class="tile clickable" data-act="home-bank"><h4><span class="ico">2</span>做关联题</h4><p>考点卡内可翻阅并筛选全部关联题，先答再看答案。</p><div class="go">打开题库</div></div>' +
      '<div class="tile clickable" data-act="home-paper"><h4><span class="ico">3</span>留卷模考</h4><p>没做过的年份卷留作首次模考；2026 卷已核答案，适合首场严格模考。</p><div class="go">进入套卷</div></div>' +
      '<div class="tile clickable" data-act="home-wrong"><h4><span class="ico">4</span>复练失分步骤</h4><p>把错误归因（概念混淆/漏要点/审题/图读错），从考点再练同型题。</p><div class="go">去错题复练</div></div>' +
      '</div>';

    h += '<h2 class="sec"><span class="num">03</span>复习进度</h2>';
    h += '<div class="grid g3" style="margin-bottom:12px">' +
      '<div class="tile"><h4>知识地图掌握</h4><p style="font-family:var(--mono);font-size:18px;color:var(--ink);margin:0">' + mastered + ' / ' + total + '</p><div class="progress"><i style="width:' + U.pct(mastered, total) + '%"></i></div><span class="small muted">按「会/熟练」计</span></div>' +
      '<div class="tile"><h4>题库已作答</h4><p style="font-family:var(--mono);font-size:18px;color:var(--ink);margin:0">' + att.length + ' / ' + D.questions.length + '</p><div class="progress"><i style="width:' + U.pct(att.length, D.questions.length) + '%"></i></div><span class="small muted">正确率 ' + (att.length ? U.pct(okN, att.length) + '%' : '—') + '</span></div>' +
      '<div class="tile"><h4>套卷已做</h4><p style="font-family:var(--mono);font-size:18px;color:var(--ink);margin:0">' + Object.keys(s.paperDone || {}).length + ' 道</p><span class="small muted">套卷内已作答过的题目</span></div>' +
      '</div>';
    h += '<div class="card"><div class="spread" style="margin-bottom:12px">' +
      '<div><b style="font-family:var(--serif);font-size:15px">大纲 11 章覆盖与个人掌握</b>' +
      '<div class="small muted">「已掌握」指自评为「会」或「熟练」。</div></div>' +
      '<div class="mono small">' + mastered + ' / ' + total + ' · ' + U.pct(mastered, total) + '%</div></div>';
    h += '<div class="grid g2">' + D.chapters.map(c => {
      const list = D.byChapter[c.id] || [];
      if (!list.length) return '';
      const m = list.filter(x => App.mastery(x.id) >= 2).length;
      return '<div style="padding:2px 0"><div class="spread small" style="margin-bottom:3px">' +
        '<span>第' + c.id + '章 ' + esc(c.short) + ' <span class="muted">' + esc(c.outline.replace(/^※※?\s*/, '').slice(0, 22)) + '…</span></span><span class="mono muted">' + m + '/' + list.length + '</span></div>' +
        '<div class="progress"><i style="width:' + U.pct(m, list.length) + '%"></i></div></div>';
    }).join('') + '</div></div>';

    h += '<div class="callout warn"><b>统计口径：</b>题库 ' + D.questions.length + ' 道 = 真题 ' + examN + '（2010—2025 合订本 13 卷 + 2026 回忆卷，2023 为复试卷）+ 强化练习 ' + qhN + '。2026 卷附机构参考答案；2010—2025 合订本无答案区，按自评计分。早年卷按题目所需步骤、跨章程度与是否写程序定难度，年份只作来源。</div>';

    v.innerHTML = h;
  };

  /* ---------------- 知识地图 ---------------- */
  App.mapState = { q: '', open: {}, mode: 'list' };

  App.view_map = function (v, param) {
    if (param && param.indexOf('c-') === 0) { App.openConcept(param); }
    const st = App.mapState;
    if (param === 'freq') st.mode = 'freq'; else if (param === 'list') st.mode = 'list'; else if (param === 'mind') st.mode = 'mind';
    let h = '<h1 class="page-title">知识地图</h1><p class="page-sub">按官方大纲 11 章展开：章 → 可独立训练的考点卡 → 解题步骤要点。导图可缩放平移；列表适合快速定位；考频统计覆盖全部已收录真题（2010—2026，含 2023 复试），支持按年份区间与列排序。</p>';

    h += '<div class="map-tools">' +
      '<button class="btn ' + (st.mode === 'mind' ? 'on' : '') + '" data-act="map-mode" data-v="mind">导图</button>' +
      '<button class="btn ' + (st.mode === 'list' ? 'on' : '') + '" data-act="map-mode" data-v="list">列表</button>' +
      '<button class="btn ' + (st.mode === 'freq' ? 'on' : '') + '" data-act="map-mode" data-v="freq">考频</button>' +
      '</div>' +
      (st.mode === 'list' ? '<div class="map-list-tools"><div class="search-box">' + App.icon('search') + '<input id="mapSearch" placeholder="搜索考点，如 8253 / 寻址 / 补码 / 中断向量" value="' + esc(st.q) + '"></div>' +
        '<button class="btn" data-act="map-expand">展开全部</button><button class="btn" data-act="map-collapse">收起</button></div>' : '');

    if (st.mode === 'mind') {
      v.innerHTML = h + App.renderMindmap();
      App.mmBind();
      return;
    }
    if (st.mode === 'list' && st.q) {
      h += '<div class="map-search-results">' + App.mapResultsHTML(st.q) + '</div>';
      v.innerHTML = h;
      bindMap(v);
      return;
    }
    if (st.mode === 'freq') {
      v.innerHTML = h + freqView();
      bindMap(v);
      return;
    }
    v.innerHTML = h + listView();
    bindMap(v);
  };

  function listView() {
    const st = App.mapState;
    let out = '<div class="small muted" style="margin:-4px 0 10px">按大纲章折叠：点章展开考点卡，点考点打开右侧知识卡。</div>';
    const ms = [0, 1, 2, 3].map(x => D.concepts.filter(c => App.mastery(c.id) === x).length);
    out += '<div class="map-legend"><b style="font-weight:600">掌握度</b>' +
      ['未学', '模糊', '会', '熟练'].map((x, i) => '<span><i class="mlg mlg' + i + '"></i>' + x + ' <b class="mono">' + ms[i] + '</b></span>').join('') + '</div>' +
    '<div class="map-legend"><b style="font-weight:600">大纲要求</b>' +
      '<span><i class="req-dot req2"></i>熟练掌握 ※※ <b class="mono">' + D.concepts.filter(c => (c.req || 0) === 2).length + '</b></span>' +
      '<span><i class="req-dot req1"></i>掌握 ※ <b class="mono">' + D.concepts.filter(c => (c.req || 0) === 1).length + '</b></span>' +
      '<span><i class="req-dot req0"></i>基本了解 <b class="mono">' + D.concepts.filter(c => (c.req || 0) === 0).length + '</b></span></div>';
    out += D.chapters.map(ch => {
      const list = D.byChapter[ch.id] || [];
      if (!list.length) return '';
      const m = list.filter(c => App.mastery(c.id) >= 2).length;
      const open = st.open[ch.id];
      const r2 = list.filter(c => (c.req || 0) === 2).length;
      const r1 = list.filter(c => (c.req || 0) === 1).length;
      const r0 = list.filter(c => (c.req || 0) === 0).length;
      const rStat = (r2 ? '<span class="req-stat req2">※※' + r2 + '</span>' : '') +
        (r1 ? '<span class="req-stat req1">※' + r1 + '</span>' : '') +
        (r0 ? '<span class="req-stat req0">了' + r0 + '</span>' : '');
      return '<div class="chapter' + (open ? ' open' : '') + '" data-ch="' + ch.id + '">' +
        '<div class="chapter-hd" data-act="chapter">' +
        '<span class="idx">' + String(ch.id).padStart(2, '0') + '</span>' +
        '<span class="nm">' + esc(ch.name) + '</span>' +
        '<span class="meta">' + m + '/' + list.length + '</span>' + rStat +
        '<span class="caret">▶</span></div>' +
        '<div class="chapter-bd">' +
        '<div class="small muted" style="padding:7px 10px 3px">大纲：' + esc(ch.outline) + '</div>' +
        list.map(c => '<div class="node" data-act="open-c" data-cid="' + c.id + '">' +
          '<span class="st m' + App.mastery(c.id) + '"></span><div class="tx"><b>' + esc(c.name) + '</b>' +
          '<span>' + esc(App.stripLen(c.def, 60)) + '</span></div>' +
          ((c.qids || []).length ? '<span class="q">' + c.qids.length + '题</span>' : '') +
          App.reqBadge(c.req) + '</div>').join('') +
        '</div></div>';
    }).join('');
    return out;
  }

  /* 考频：全部已收录真题（2010—2026，含 2023 复试）动态统计 + 排序 + 年份区间滑块 */
  const FREQ_YEARS_ALL = [2010, 2011, 2012, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2023, 2024, 2025, 2026];
  const FREQ_RECENT = [2020, 2023, 2024, 2025, 2026];
  App.freqState = { sort: 'recent', y0: 2010, y1: 2026 };
  function freqData() {
    return D.concepts.map(c => {
      const qs = (c.qids || []).map(id => D.byQid[id]).filter(Boolean);
      const byYear = {};
      let qh = 0;
      qs.forEach(q => {
        if (q.source === '真题' && FREQ_YEARS_ALL.indexOf(q.year) >= 0) {
          byYear[q.year] = (byYear[q.year] || 0) + 1;
        }
        if (q.source === '强化练习') qh++;
      });
      const recent = FREQ_RECENT.reduce((a, y) => a + (byYear[y] || 0), 0);
      const n = FREQ_YEARS_ALL.reduce((a, y) => a + (byYear[y] || 0), 0);
      return { c, byYear, qh, recent, n };
    }).filter(r => r.n || r.qh);
  }
  function freqRows() {
    const st = App.freqState;
    const rows = freqData();
    const val = r => {
      if (st.sort === 'qh') return r.qh;
      if (st.sort === 'total') return r.n;
      if (st.sort === 'recent') return r.recent;
      if (st.sort.indexOf('y') === 0) return r.byYear[+st.sort.slice(1)] || 0;
      return r.recent;
    };
    rows.sort((a, b) => val(b) - val(a) || b.recent - a.recent || b.n - a.n);
    return rows;
  }
  function freqTableHTML() {
    const st = App.freqState;
    const cols = FREQ_YEARS_ALL.filter(y => y >= st.y0 && y <= st.y1);
    const rows = freqRows();
    // 紧凑布局：全部年份（14 列）时约 940px，在 1060px 视口内无需横向滚动
    const th = (key, label, extra) => '<th data-act="freq-sort" data-fs="' + key + '" class="ft' + (st.sort === key ? ' on' : '') + '" style="cursor:pointer;white-space:nowrap" title="点击按此列排序">' + label + (st.sort === key ? ' ▾' : '') + (extra || '') + '</th>';
    return '<table class="cmp-table freq-tight" style="min-width:' + (cols.length * 40 + 400) + 'px"><thead><tr><th class="ft" style="cursor:default">考点（章）· 点击列头排序</th>' +
      cols.map(y => th('y' + y, y === 2023 ? '2023<span class="tiny" style="display:block;color:var(--muted)">复试</span>' : String(y))).join('') +
      th('total', '总体') + th('recent', '近年合计') + th('qh', '强化练习') + '</tr></thead><tbody>' +
      rows.map(r => {
        let inSum = 0;
        cols.forEach(y => inSum += (r.byYear[y] || 0));
        return '<tr' + ((r.c.req || 0) === 2 ? ' class="freq-row-req2"' : '') + '>' +
          '<td style="cursor:pointer" data-act="open-c" data-cid="' + r.c.id + '"><b>' + esc(r.c.name) + '</b>' + App.reqBadge(r.c.req) +
          '<div class="small muted" style="font-weight:400">第' + r.c.ch + '章 · ' + esc(App.stripLen((D.chapters.find(x => x.id === r.c.ch) || {}).short || '', 8)) + '</div></td>' +
          cols.map(y => {
            const n = r.byYear[y] || 0;
            return '<td class="freq-cell' + (n >= 3 ? ' hot' : '') + '" style="text-align:center;cursor:default">' + (n ? '<span class="n">' + n + '</span>' : '<span style="color:#d3d9e0">·</span>') + '</td>';
          }).join('') +
          '<td style="text-align:center;font-family:var(--mono)"><b>' + (Math.round(inSum * 10) / 10) + '</b></td>' +
          '<td style="text-align:center;font-family:var(--mono)">' + r.recent + '</td>' +
          '<td style="text-align:center;font-family:var(--mono)">' + (r.qh || '·') + '</td>' +
          '</tr>';
      }).join('') +
      '</tbody></table>';
  }
  function freqView() {
    const st = App.freqState;
    const rows = freqRows();
    const totalN = rows.reduce((a, r) => a + r.n, 0);
    const isDefault = st.sort === 'recent' && st.y0 === 2010 && st.y1 === 2026;
    let out = '<div class="map-legend" style="margin-bottom:8px"><b style="font-weight:600">大纲要求</b>' +
      '<span><i class="req-dot req2"></i>熟练掌握 ※※</span>' +
      '<span><i class="req-dot req1"></i>掌握 ※</span>' +
      '<span><i class="req-dot req0"></i>基本了解</span>' +
      '<span class="muted">（行底色加深者为熟练掌握级考点）</span></div>';
    out += '<div class="callout"><b>统计口径：</b>包含全部已收录真题（2010—2026 共 13 份初试 + 2023 复试，缺 2013/2021/2022）与强化练习，按考点命中的题数统计。列头可点击排序；下方滑块可选择年份区间。当前共统计真题 <b>' + totalN + '</b> 题。</div>';

    /* 年份区间双柄滑块 */
    out += '<div class="card freq-bar" style="padding:10px 14px;margin-bottom:10px">' +
      '<div class="row" style="align-items:center;flex-wrap:wrap;gap:10px">' +
      '<b style="font-size:13px">年份区间</b>' +
      '<div class="range2" id="freqRange"><div class="r2-track"><div class="r2-fill" id="r2Fill"></div></div>' +
      '<input type="range" class="r2-a" id="fY0" min="2010" max="2026" step="1" value="' + st.y0 + '" aria-label="起始年份">' +
      '<input type="range" class="r2-b" id="fY1" min="2010" max="2026" step="1" value="' + st.y1 + '" aria-label="结束年份"></div>' +
      '<span class="mono small" id="freqYLabel">' + st.y0 + ' — ' + st.y1 + '</span>' +
      (isDefault ? '' : '<button type="button" class="btn sm" data-act="freq-reset">恢复默认排序</button>') +
      '<span class="small muted" style="margin-left:auto">点击表头按该列排序</span>' +
      '</div></div>';

    out += '<div class="card" style="padding:0;overflow:hidden"><div class="scroll" id="freqTable">' + freqTableHTML() + '</div></div>';
    out += '<div class="small muted" style="margin-top:6px">深色格 ≥3 题。「总体」为全部已收录真题合计，「近年合计」为 2020 年及以后（含 2023 复试）。2026 为回忆卷。点击任意考点打开其卡片。</div>';
    return out;
  }

  function bindMap(v) {
    const st = App.mapState;
    const inp = $('#mapSearch');
    if (inp) {
      let composing = false;
      const run = function () {
        st.q = inp.value.trim(); App.view_map(v);
        const n = $('#mapSearch'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
      };
      inp.addEventListener('compositionstart', () => { composing = true; });
      inp.addEventListener('compositionend', () => { composing = false; run(); });
      inp.addEventListener('input', U.debounce(() => { if (!composing) run(); }, 220));
    }
    /* 考频：双柄年份滑块（拖动中只局部更新表格，避免整页重渲染打断拖动） */
    const f = App.freqState;
    const updateFill = () => {
      const fill = $('#r2Fill'), a = $('#fY0'), b = $('#fY1');
      if (!fill) return;
      const lo = Math.min(+a.value, +b.value), hi = Math.max(+a.value, +b.value);
      const l = (lo - 2010) / 16 * 100, r = (hi - 2010) / 16 * 100;
      fill.style.left = l + '%'; fill.style.width = (r - l) + '%';
    };
    const apply = () => {
      const a = $('#fY0'), b = $('#fY1');
      let y0 = +a.value, y1 = +b.value;
      if (y0 > y1) { const t = y0; y0 = y1; y1 = t; }
      f.y0 = y0; f.y1 = y1;
      const lb = $('#freqYLabel');
      if (lb) lb.textContent = y0 + ' — ' + y1;
      updateFill();
      const tb = $('#freqTable');
      if (tb) tb.innerHTML = freqTableHTML();
    };
    const a0 = $('#fY0'), b1 = $('#fY1');
    if (a0 && b1) {
      a0.addEventListener('input', () => { if (+a0.value > +b1.value) a0.value = b1.value; apply(); });
      b1.addEventListener('input', () => { if (+b1.value < +a0.value) b1.value = a0.value; apply(); });
      updateFill();
    }
  }

  /* ---------------- 课件与资料 ---------------- */
  /* 资料台账：页面展示与全站检索共用同一份数据 */
  App.DOC_ITEMS = [
    { kind: '题源', name: '真题合订本 2010—2025', pages: 'PDF 113 页 · 13 份卷', attr: '2013 缺卷；2023 为复试卷', use: '题库 531 题 · 套卷 2020/2023/2024/2025', note: '无参考答案区，作答后按考点卡自评。页码标注为合订本 PDF 物理页。' },
    { kind: '题源', name: '2026 回忆卷＋机构答案', pages: 'PDF 12 页', attr: '回忆版 · 答案已核', use: '题库 61 题（含答案） · 严格模考样板卷', note: '选择第 9 题答案注明 A、D 均可；判断/填空/程序/硬件答案齐。' },
    { kind: '题源', name: '强化练习练习（5-3）', pages: 'PDF 78 页', attr: '机构强化讲义', use: '题库 507 题（选择 187 / 填空 119 / 判断 75 / 简答 77 / 综合 49）', note: '无答案，用于同型题专项复练；部分题与真题同源。' },
    { kind: '课件', name: '机构课件第 1—10 章', pages: '转录 424 页 · 168 图', attr: 'Markdown 转录', use: '本页全文阅读 · 知识卡出处', note: '课件第 6 章=大纲第 6 章 8255A；课件第 7/8/9/10 章分别对应大纲第 8 章 8253、第 10 章 8251、第 7 章中断、第 11 章 A/D·D/A。' },
    { kind: '大纲', name: '849 考试大纲', pages: 'PDF 2 页', attr: '官方', use: '11 章目录与 ※ 掌握等级', note: '参考书目：《微型计算机原理与接口技术》周荷琴等（第 6 版）。' }
  ];
  App.cwState = { idx: 0 };
  App.view_sources = function (v, param) {
    if (param && param.indexOf('cw:') === 0) App.cwState.idx = parseInt(param.slice(3), 10) || 0;
    const cw = D.cw;
    const cur = cw[App.cwState.idx] || cw[0];
    let h = '<h1 class="page-title">课件与资料</h1><p class="page-sub">机构课件已全部转录（第 1—10 章，对应大纲 1—11 章）可全文阅读；其余资料说明与引用关系见下表。课件章号与官方大纲不同处已标注。</p>';

    h += '<div class="cw-nav">' + cw.map((c, i) =>
      '<button class="btn sm' + (i === App.cwState.idx ? ' on' : '') + '" data-act="cw-goto" data-i="' + i + '">' + esc(c.title.replace(/微型计算机原理_?/, '')) + '</button>').join('') +
      '<span class="small muted" style="align-self:center;margin-left:8px">对应大纲第 ' + cur.kb + ' 章 · 图片 ' + (cur.md.match(/!\[/g) || []).length + ' 张</span></div>';

    h += '<div class="cw-body">' + App.md2html(cur.md) + '</div>';

    h += '<h2 class="sec"><span class="num">台账</span>资料清单与数据来源</h2><div class="doc-grid">' +
      App.DOC_ITEMS.map((d, i) => '<div class="doc" data-doc="' + i + '"><span class="kind">' + esc(d.kind) + '</span>' +
        '<b>' + esc(d.name) + '</b>' +
        '<p>' + esc(d.pages) + ' · ' + esc(d.attr) + '</p>' +
        '<div class="use">' + esc(d.use) + '</div>' +
        '<p style="margin-top:7px;border-top:1px dashed var(--line-2);padding-top:7px">' + esc(d.note) + '</p></div>').join('') + '</div>';
    v.innerHTML = h;
  };

  /* ---------------- 错题复练 ---------------- */
  App.view_review = function (v) {
    const s = App.store.get();
    const due = App.dueItems();
    const wrongAll = App.wrongList();
    const wrong = wrongAll.filter(x => !x.w.resolved);
    const reasons = ['概念混淆', '漏要点', '算错/位宽', '审题', '图读错', '不会写程序', '资料存疑'];

    let h = '<h1 class="page-title">错题复练</h1><p class="page-sub">复习队列按到期时间与近期错误排序；错题支持标错因并一键重做。仅「看过」不增加掌握度。</p>';

    h += '<h2 class="sec"><span class="num">01</span>今日复习队列 <span class="chip accent">' + due.length + ' 项</span>' +
      '<span class="small muted" style="font-weight:400">每日上限 ' + (s.dailyLimit || 15) + ' 项</span></h2>';
    if (!due.length) {
      h += '<div class="callout">今天没有到期的复习卡。把考点标为「模糊/会/熟练」后会按 1／3／7 天间隔排入队列。</div>';
    } else {
      const cap = s.dailyLimit || 15;
      h += '<div class="card" style="padding:8px 10px">' + due.slice(0, cap).map(it => {
        const c = D.byCid[it.cid]; if (!c) return '';
        return '<div class="node" style="align-items:center;cursor:default">' +
          '<span class="st m' + App.mastery(c.id) + '"></span>' +
          '<div class="tx" data-act="open-c" data-cid="' + c.id + '" style="cursor:pointer"><b>' + esc(c.name) + '</b>' +
          '<span>第' + c.ch + '章 · 上次间隔 ' + (it.iv || 1) + ' 天 · 到期 ' + esc(it.due) + '</span></div>' +
          '<div class="row" style="gap:4px">' +
          '<button class="btn sm" data-act="rev" data-cid="' + c.id + '" data-g="0">不会</button>' +
          '<button class="btn sm" data-act="rev" data-cid="' + c.id + '" data-g="1">模糊</button>' +
          '<button class="btn sm" data-act="rev" data-cid="' + c.id + '" data-g="2">记得</button>' +
          '</div></div>';
      }).join('') + '</div>';
    }

    const wrongActive = wrong.filter(x => !x.w.resolved);
    const wrongDone = wrong.filter(x => x.w.resolved);
    h += '<h2 class="sec"><span class="num">02</span>错题本 <span class="chip">' + wrongActive.length + ' 题待攻克</span>' +
      (wrongDone.length ? '<span class="chip ok">' + wrongDone.length + ' 题已攻克</span>' : '') + '</h2>';
    // 错题本筛选
    const wf = App.wrongFilter = App.wrongFilter || { src: '', ch: '', type: '', cause: '' };
    const wSrcs = U.uniq(wrongAll.map(x => x.q.source));
    const wTypes = U.uniq(wrongAll.map(x => x.q.type));
    const wChs = U.uniq(wrongAll.map(x => x.q.ch).filter(Boolean)).sort((a, b) => a - b);
    const wCauses = U.uniq(wrongAll.map(x => x.w.cause).filter(Boolean));
    const wSel = x => (!wf.src || x.q.source === wf.src) && (!wf.ch || String(x.q.ch) === String(wf.ch)) &&
      (!wf.type || x.q.type === wf.type) && (!wf.cause || (x.w.cause || '') === wf.cause);
    const wShown = wrongActive.filter(wSel);
    h += '<div class="filters" style="margin-bottom:10px"><div class="filter-row">' +
      '<select class="f" data-wf="src"><option value="">全部来源</option>' + wSrcs.map(x => '<option ' + (wf.src === x ? 'selected' : '') + '>' + esc(x) + '</option>').join('') + '</select>' +
      '<select class="f" data-wf="ch"><option value="">全部章节</option>' + wChs.map(x => {
        const chp = D.chapters.find(c => c.id === Number(x));
        return '<option value="' + x + '" ' + (String(wf.ch) === String(x) ? 'selected' : '') + '>第' + x + '章' + (chp ? ' · ' + esc(chp.short) : '') + '</option>';
      }).join('') + '</select>' +
      '<select class="f" data-wf="type"><option value="">全部题型</option>' + wTypes.map(x => '<option ' + (wf.type === x ? 'selected' : '') + '>' + esc(x) + '</option>').join('') + '</select>' +
      '<select class="f" data-wf="cause"><option value="">全部错因</option>' + wCauses.map(x => '<option ' + (wf.cause === x ? 'selected' : '') + '>' + esc(x) + '</option>').join('') + '</select>' +
      '<span class="small muted">显示 ' + wShown.length + ' / ' + wrongActive.length + ' 题</span></div></div>';
    if (!wrongActive.length) {
      h += '<div class="callout">还没有错题。做题答错或自评「不会/模糊」会自动进入这里。</div>';
    } else {
      h += '<div class="row" style="margin-bottom:10px"><button class="btn primary sm" data-act="wrong-drill">' + App.icon('play') + ' 连做全部错题</button></div>';
      h += wShown.map(x => {
        const q = x.q;
        const wn = App.wrongCountOf(q.id);
        return '<div class="q-card"><div class="q-hd"><span class="no">' + (q.year ? q.year + ' 年' : '强化') + ' · ' + esc(q.type) + '</span>' +
          '<span class="chip accent">' + esc(q.source) + '</span>' +
          '<span class="chip ' + (x.w.cause === '资料存疑' ? 'warn' : '') + '">' + esc(x.w.cause || '未标错因') + '</span>' +
          (wn ? '<span class="chip danger tiny">已错 ' + wn + ' 次</span>' : '') +
          '<span class="small muted" style="margin-left:auto">' + esc((x.w.at || '').slice(0, 10)) + '</span></div>' +
          '<div class="q-stem">' + esc(App.stripLen(q.stem.replace(/```[\s\S]*?```/g, ' [程序] ').replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\s+/g, ' '), 96)) + '</div>' +
          '<div class="row"><select class="f" data-act="cause" data-qid="' + q.id + '">' +
          '<option value="">选择错因…</option>' + reasons.map(r => '<option ' + (x.w.cause === r ? 'selected' : '') + '>' + r + '</option>').join('') + '</select>' +
          '<button class="btn sm" data-act="redo" data-qid="' + q.id + '">重做</button>' +
          '<button class="btn sm ghost" data-act="del-wrong" data-qid="' + q.id + '">移出错题本</button></div></div>';
      }).join('');
    }

    if (wrongDone.length) {
      h += '<details class="resolved-box"><summary>已攻克的错题 · ' + wrongDone.length + ' 题（保留历史，可重做）</summary>' +
        wrongDone.map(x => '<div class="spread" style="padding:6px 0;border-bottom:1px dashed var(--line-2)">' +
          '<span class="small">' + esc(App.stripLen(x.q.stem.replace(/```[\s\S]*?```/g, ' [程序] ').replace(/\s+/g, ' '), 46)) + '<span class="muted"> · ' + esc(App.localDay(x.w.resolved)) + '</span></span>' +
          '<span class="row" style="gap:4px"><button class="btn sm" data-act="redo" data-qid="' + x.qid + '">重做</button>' +
          '<button class="btn sm ghost" data-act="del-wrong" data-qid="' + x.qid + '">移出</button></span></div>').join('') +
        '</details>';
    }

    h += '<h2 class="sec"><span class="num">03</span>设置与数据</h2>';
    h += '<div class="card"><div class="grid g2">' +
      '<div><label class="small muted">考试日期（用于倒计时）</label>' +
      '<input class="f" type="date" id="examDate" value="' + esc(s.examDate) + '" style="width:100%;margin-top:4px"></div>' +
      '<div><label class="small muted">每日复习上限</label>' +
      '<input class="f" type="number" min="5" max="80" id="dailyLimit" value="' + (s.dailyLimit || 15) + '" style="width:100%;margin-top:4px"></div>' +
      '</div><div class="row" style="margin-top:12px">' +
      '<button class="btn primary" data-act="save-settings">保存设置</button>' +
      '<button class="btn" data-act="export">导出学习记录</button>' +
      '<button class="btn" data-act="import">导入备份</button>' +
      '<span class="small muted">清空学习记录已移至右下角「同步状态」菜单</span>' +
      '</div><p class="small muted" style="margin-top:10px">记录保存在本机浏览器 localStorage，清理浏览器数据会丢失，建议定期导出 JSON 备份。' +
      (s.lastExport ? '上次导出：' + esc(s.lastExport) : '<b style="color:var(--warn)">尚未导出过备份</b>') + '</p></div>';

    h += '<div class="card"><h3 class="sub" style="margin-top:0">间隔规则</h3>' +
      '<p class="small">「不会」1 天、「模糊」3 天、「会」7 天后再次出现，此后每次「会」间隔 ×1.9，最长 60 天。</p></div>';

    v.innerHTML = h;
    const ed = $('#examDate');
    if (ed) ed.addEventListener('change', function () {
      const st = App.store.get();
      st.examDate = this.value; App.store.save(); App.toast('考试日期已保存');
    });
    $$('.filters select[data-wf]').forEach(sel => {
      sel.addEventListener('change', function () {
        App.wrongFilter[this.dataset.wf] = this.value;
        App.view_review($('#view'));
      });
    });
  };
})();
