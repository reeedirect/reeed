/* ============ 题库训练（849 v2）：来源筛选 + 自然排序 + 选项按钮 + 逐空填空 + 时间线 ============ */
(function () {
  const App = window.App, U = App.util, $ = U.$, $$ = U.$$, esc = U.esc, D = App.data;
  const TYPE_ORDER = ['填空', '选择', '判断', '程序填空', '编程', '综合/硬件', '简答'];
  const SRC_ALL = ['真题', '强化练习'];

  App.qUI = {}; // qid -> {pick, tf, sub, blanks:{k:val}, bChecked, pts, ans}
  App.qNoteEdit = {}; // qid -> 是否处于笔记编辑模式（仅界面状态，不入库）
  /* “注意”状态：静态红笔标记 + 用户手动标记（用户标记存学习记录，随云同步） */
  App.isMarked = function (q, s) {
    const v = (((s || App.store.get()).qmarks) || {})[q && q.id];
    if (v === false) return false;
    if (v === true) return true;
    return !!(q && q.mark === '注意');
  };
  function noteTextOf(q, s) {
    const st = s || App.store.get();
    return (st.qnotes && st.qnotes[q.id] != null) ? st.qnotes[q.id] : (q.note || '');
  }
  function noteSummaryHTML(q) {
    return '笔记' + (noteTextOf(q) ? ' · 有内容' : '') + '<span class="small muted">（保存后同步到所有设备）</span>';
  }
  function noteBodyHTML(q) {
    const s = App.store.get(), text = noteTextOf(q, s), editing = !!App.qNoteEdit[q.id];
    let h = '';
    if (editing) {
      h += '<textarea class="note-area" data-act="qnote" data-qid="' + q.id + '" placeholder="记下口诀、易混点、错因…支持 Markdown / LaTeX">' + esc(text) + '</textarea>' +
        '<div class="q-note-actions">' +
        '<button type="button" class="btn sm primary" data-act="qnote-save" data-qid="' + q.id + '">保存并同步</button>' +
        '<button type="button" class="btn sm" data-act="qnote-cancel" data-qid="' + q.id + '">取消</button>' +
        '<span class="small muted">支持 Markdown / LaTeX</span></div>';
    } else {
      h += text
        ? '<div class="q-note-view md-ans">' + App.md2html(text) + '</div>'
        : '<div class="q-note-empty small muted">还没有笔记，点「写笔记」记录口诀、错因或易混点。</div>';
      h += '<div class="q-note-actions">' +
        '<button type="button" class="btn sm" data-act="qnote-edit" data-qid="' + q.id + '">' + (text ? '修改笔记' : '写笔记') + '</button>' +
        (q.note && s.qnotes && s.qnotes[q.id] != null
          ? '<button type="button" class="btn sm ghost" data-act="qnote-reset" data-qid="' + q.id + '">恢复文档笔记</button>' : '') +
        '</div>';
    }
    if (q.noteKind) h += '<div class="small muted" style="margin-top:5px">来源：' + esc(q.noteKind) + ' · 红笔整理文档</div>';
    return h;
  }

  App.bankState = App.bankState || {
    srcs: [], years: [], ch: '', type: '', diff: '', status: '', done: '', q: '',
    session: null, concept: '', restored: false, limit: 60
  };
  App.TYPE_ORDER = TYPE_ORDER;

  function sortQ(list) {
    return list.slice().sort((a, b) =>
      ((a.year || 9999) - (b.year || 9999)) ||
      (TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type)) ||
      ((a.no || 0) - (b.no || 0)) ||
      (a.id > b.id ? 1 : -1));
  }

  function filtered() {
    const st = App.bankState, s = App.store.get();
    return sortQ(D.questions.filter(q => {
      if (st.srcs && st.srcs.length && st.srcs.indexOf(q.source) < 0) return false;
      if (st.years && st.years.length) {
        const y = q.year ? String(q.year) : '强化';
        if (st.years.indexOf(y) < 0) return false;
      }
      if (st.ch && String(q.ch) !== String(st.ch)) return false;
      if (st.type && q.type !== st.type) return false;
      if (st.diff && q.diff !== st.diff) return false;
      if (st.done) {
        const a = s.attempts[q.id];
        if (st.done === 'todo' && a) return false;
        if (st.done === 'ok' && !(a && a.ok)) return false;
        if (st.done === 'bad' && !(a && !a.ok)) return false;
        if (st.done === 'attention' && !App.isMarked(q, s)) return false;
      }
      if (st.concept && (q.concepts || []).indexOf(st.concept) < 0) return false;
      if (st.q) {
        const k = st.q.toLowerCase();
        const hay = (q.stem + ' ' + (q.answer || '') + ' ' + (q.id || '')).replace(/```[\s\S]*?```/g, ' ').toLowerCase();
        if (!hay.includes(k)) return false;
      }
      return true;
    }));
  }
  App.bankFiltered = filtered;

  App.view_bank = function (v, param) {
    const st = App.bankState;
    if (!st.session && !st.restored) {
      const saved = App.store.get().bankSession;
      if (saved && saved.ids && saved.ids.length && saved.ids.every(id => D.byQid[id]) && saved.idx >= 0 && saved.idx < saved.ids.length) {
        saved.t0 = Date.now();
        st.session = saved;
      }
      st.restored = true;
    }
    if (param && param.indexOf('concept:') === 0) {
      App.qUI = {};
      st.session = { ids: [param.slice(8)], idx: 0, t0: Date.now(), answers: {} };
      st.concept = '';
    }
    if (param && param.indexOf('q:') === 0) {
      App.qUI = {};
      st.session = { ids: [param.slice(2)], idx: 0, t0: Date.now(), answers: {} };
    }
    let h = '<h1 class="page-title">题库</h1><p class="page-sub">两份真题资料（2010—2026 十四份卷，2013/2021/2022 无卷）与强化练习全部入库。筛选可组合使用；答案默认折叠，按「答案」展开后自评。</p>';

    if (st.session) { renderSession(v); return; }

    h += '<div class="bank-main">';
    h += App.bankFilters();

    const list = filtered();
    const s = App.store.get();
    const done = list.filter(q => s.attempts[q.id]).length;
    const okN = list.filter(q => s.attempts[q.id] && s.attempts[q.id].ok).length;
    const cntZ = list.filter(q => q.source === '真题').length;
    const cntQ = list.filter(q => q.source === '强化练习').length;

    h += '<div class="stat-line"><span>筛选出 <b>' + list.length + '</b> 题（真题 ' + cntZ + ' · 强化练习 ' + cntQ + '）</span>' +
      '<span>已作答 <b>' + done + '</b></span>' +
      '<span>已记录做对 <b>' + okN + '</b></span>' +
      '<span>错题本 <b>' + App.wrongList().length + '</b></span></div>';

    h += '<div class="row" style="margin-bottom:14px">' +
      '<button type="button" class="btn primary" data-act="start-session">' + App.icon('play') + ' 开始练习（最多 12 题）</button>' +
      '<button type="button" class="btn" data-act="start-random">随机 8 题</button>' +
      '<button type="button" class="btn" data-act="clear-filter">清除筛选</button>' +
      '<span class="small muted" style="margin-left:auto">右下角「时间线」悬浮按钮：滚动到任何位置都可打开题目时间线</span>' +
      (st.concept ? '<span class="chip accent">仅看考点：' + esc((D.byCid[st.concept] || {}).name || '') + '</span>' : '') +
      '</div>';

    if (!list.length) {
      h += '<div class="callout">当前条件没有题目。可清除筛选，或到知识地图按考点查看关联题。</div>';
    } else {
      const lim = st.limit || 60;
      h += list.slice(0, lim).map(q => App.qCard(q)).join('');
      if (list.length > lim) h += '<div class="row" style="justify-content:center;margin:14px 0"><button type="button" class="btn" data-act="more-q">再显示 60 题（' + (list.length - lim) + ' 题未显示）</button></div>';
    }
    h += '</div>';
    v.innerHTML = h;
    bindBank(v);
  };

  App.bankFilters = function () {
    const st = App.bankState;
    function hasQ(y) { return D.questions.some(q => (q.year ? String(q.year) : '强化') === String(y)); }
    const years = [];
    for (let y = 2010; y <= 2026; y++) if (hasQ(y)) years.push(String(y));
    function chipRow(label, key, items, cur) {
      return '<div class="f-row"><span class="f-label">' + label + '</span><div class="f-chips">' +
        items.map(x => {
          const on = cur.indexOf(String(x.v)) >= 0;
          return '<button type="button" class="fchip' + (on ? ' on' : '') + '" data-act="bf-' + key + '" data-v="' + esc(x.v) + '">' + esc(x.n) + '</button>';
        }).join('') + '</div></div>';
    }
    let h = '<div class="filters">';
    h += '<div class="filter-row">' +
      '<div class="search-box" style="max-width:300px">' + App.icon('search') +
      '<input id="qSearch" placeholder="检索题干、答案、题号，如 8255A / LEA / BHE" value="' + esc(st.q) + '"></div>' +
      '<select class="f" data-f="type"><option value="">全部题型</option>' +
      TYPE_ORDER.map(t => '<option ' + (st.type === t ? 'selected' : '') + '>' + t + '</option>').join('') + '</select>' +
      '<select class="f" data-f="ch"><option value="">全部章节</option>' +
      D.chapters.map(c => '<option value="' + c.id + '" ' + (String(st.ch) === String(c.id) ? 'selected' : '') + '>第' + c.id + '章 ' + esc(c.short) + '</option>').join('') +
      (D.questions.some(q => !q.ch) ? '<option value="0" ' + (String(st.ch) === '0' ? 'selected' : '') + '>未归类</option>' : '') + '</select>' +
      '<select class="f" data-f="diff"><option value="">全部难度</option>' +
      ['基础', '进阶', '综合'].map(t => '<option ' + (st.diff === t ? 'selected' : '') + '>' + t + '</option>').join('') + '</select>' +
      '</div>';
    h += chipRow('来源', 'src', SRC_ALL.map(x => ({ v: x, n: x })), st.srcs || []);
    h += chipRow('年份', 'years', years.map(y => ({ v: y, n: y })), st.years || []);
    h += '<div class="f-row"><span class="f-label">状态</span><div class="f-chips">' +
      '<select class="f" data-f="done"><option value="">做题状态不限</option>' +
      '<option value="todo" ' + (st.done === 'todo' ? 'selected' : '') + '>未做</option>' +
      '<option value="ok" ' + (st.done === 'ok' ? 'selected' : '') + '>做对</option>' +
      '<option value="bad" ' + (st.done === 'bad' ? 'selected' : '') + '>做错</option>' +
      '<option value="attention" ' + (st.done === 'attention' ? 'selected' : '') + '>注意</option></select>' +
      '</div></div></div>';
    return h;
  };

  /* ---------- 时间线（全局悬浮按钮 + body 级抽屉，任何滚动位置可打开） ---------- */
  App.initTlFab = function () {
    if ($('#tlFab')) return;
    const fab = document.createElement('button');
    fab.id = 'tlFab'; fab.type = 'button'; fab.className = 'tl-fab';
    fab.setAttribute('data-act', 'tl-open');
    fab.title = '题目时间线（固定悬浮，随时可打开）';
    fab.innerHTML = App.icon('review') + '<span>时间线</span>';
    document.body.appendChild(fab);
  };
  App.updateTlFab = function () {
    const fab = $('#tlFab'); if (!fab) return;
    fab.style.display = App.route.name === 'bank' ? '' : 'none';
  };
  function openTlDrawer() {
    let host = $('#tlHost');
    if (!host) {
      document.body.insertAdjacentHTML('beforeend', '<div id="tlHost"></div>');
      host = $('#tlHost');
    }
    // 每次以 #tlHost 为容器整体重建抽屉（不能往 #tlOverlay 内再嵌套，否则二次打开时外层仍 hidden）
    const list = (App.route.name === 'bank' && App.bankFiltered ? App.bankFiltered() : D.questions);
    host.innerHTML = App.timelineDrawerHTML(list);
    const o = $('#tlOverlay');
    if (o) { o.hidden = false; document.body.classList.add('tl-drawer-open'); }
    App.bindTlGroups && App.bindTlGroups(o);
  }
  function closeTlDrawer() {
    const o = $('#tlOverlay') || ($('#tlHost') && $('#tlHost').firstElementChild);
    if (o) o.hidden = true;
    document.body.classList.remove('tl-drawer-open');
  }
  App.closeTlDrawer = closeTlDrawer;
  App.bindTlGroups = function (root) {
    $$('.tl-lv1', root || document).forEach(b => {
      b.addEventListener('click', function () {
        const g = this.closest('.tl-group');
        if (g) g.classList.toggle('open');
      });
    });
  };

  App.timelineHTML = function (list) {
    const byYear = {};
    list.forEach(q => {
      const g = q.year ? String(q.year) : '强化练习';
      (byYear[g] = byYear[g] || []).push(q);
    });
    const keys = Object.keys(byYear).sort((a, b) => (a === '强化练习' ? 1 : b === '强化练习' ? -1 : a - b));
    let h = '<div class="tl-hint">点击年份展开 / 收起该组题目；点题目单独练。</div>';
    h += keys.map(g => {
      return '<div class="tl-group" data-tlg="' + esc(g) + '">' +
        '<button type="button" class="tl-lv1">' + esc(g === '强化练习' ? '强化练习' : g + ' 年') + '<span class="tl-n">' + byYear[g].length + ' 题</span><i class="tl-caret">▾</i></button>' +
        '<div class="tl-lv2">' + byYear[g].map(q => {
          const c0 = (q.concepts || [])[0];
          const cname = c0 && D.byCid[c0] ? D.byCid[c0].name : '';
          const t = q.stem.replace(/```[\s\S]*?```/g, ' ').replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\s+/g, ' ').trim();
          return '<a class="tl-item" data-act="tl-go" data-qid="' + q.id + '" title="' + esc(t.slice(0, 80)) + '">' +
            '<span class="tl-left"><span class="tl-meta">' + (q.ch ? '第' + q.ch + '章' : '未归类') + '</span>' +
            (cname ? '<span class="tl-chip">' + esc(cname) + '</span>' : '') + '</span>' +
            '<span class="tl-t"><span class="tl-no">' + (q.no || '·') + '</span>' + esc(App.stripLen(t, 60)) + '</span></a>';
        }).join('') + '</div></div>';
    }).join('');
    return h;
  };

  App.timelineDrawerHTML = function (list) {
    return '<div class="tl-overlay" id="tlOverlay" hidden>' +
      '<div class="tl-mask" data-act="tl-close"></div>' +
      '<aside class="tl-drawer">' +
      '<div class="tl-drawer-hd"><b>题目时间线</b>' +
      '<span class="small muted">按年份 / 来源分组，共 ' + list.length + ' 题（跟随当前筛选）</span>' +
      '<button type="button" class="btn sm" data-act="tl-close">关闭</button></div>' +
      '<div class="tl-drawer-bd">' + App.timelineHTML(list) + '</div>' +
      '</aside></div>';
  };

  /* ---------- 题卡 ---------- */
  App.sourceChip = function (q) {
    if (q.source === '真题') return '<span class="chip exam">真题 · ' + esc(q.level || '初试') + '</span>';
    return '<span class="chip practice">强化练习</span>';
  };
  App.qPdfLink = function (q) {
    if (q.source === '强化练习') return App.pdfLink('1-强化专题练习.pdf', (q.pages || [])[0], '原卷 p' + (q.pages || [])[0] + ' ↗');
    if (q.year === 2026) return App.pdfLink('1-26真题＋答案_扫描版.pdf', (q.pages || [])[0], '原卷 p' + (q.pages || [])[0] + ' ↗');
    return App.pdfLink('1-真题.pdf', (q.pages || [])[0], '原卷 p' + (q.pages || [])[0] + ' ↗');
  };

  App.qCard = function (q) {
    const s = App.store.get();
    // 作答只保存在历史（s.qui / s.drafts / attempts），刷新后题卡一律从空白开始；
    // 需要回想上次答案时用「上次作答」按钮，或点「载入上次答案到当前题卡」手动恢复。
    const ui = App.qUI[q.id] = App.qUI[q.id] ||
      { pick: '', tf: '', sub: false, blanks: {}, bChecked: false, ans: false, grade: '', gradeRatio: null };
    const att = s.attempts[q.id];
    const marked = App.isMarked(q, s);
    const wrongN = App.wrongCountOf(q.id);
    const isJudge = q.type === '判断';
    const isSel = q.type === '选择' && q.options && q.options.length;
    const multi = isSel && q.correct && q.correct.length > 1;
    const canAuto = (isJudge && q.answer) || (isSel && q.correct);
    const blankLs = (q.type === '填空' || q.type === '程序填空') ? (q.blankLabels || []) : [];
    const hasBlankInputs = blankLs.length > 0;

    let h = '<div class="q-card" data-qid="' + q.id + '">';
    h += '<div class="q-hd"><span class="no">' + (q.year ? q.year + ' 年' : '强化') + ' · ' + esc(q.type) + (q.no ? ' 第 ' + q.no + ' 题' : '') + '</span>' +
      App.sourceChip(q) +
      '<span class="chip">' + esc(q.diff) + '</span>' +
      (q.ch ? '<span class="chip">第' + q.ch + '章</span>' : '<span class="chip">未归类</span>') +
      (q.answer ? '' : '<span class="chip noans tiny">无答案·自评</span>') +
      (App.isMarked(q, s) ? '<span class="chip warn tiny att-mark" title="红笔标注 / 手动标记的注意题">注意</span>' : '') +
      '<button type="button" class="chip tiny last-ans-chip" data-act="last-answer" data-qid="' + q.id + '" title="查看上次作答答案">' + (att || (s.qui && s.qui[q.id]) || (s.drafts && s.drafts[q.id]) ? '上次作答' : '未作答') + '</button>' +
      ((q.pages || []).length ? App.qPdfLink(q) : '') +
      (att ? '<button type="button" class="chip att-chip ' + (att.ok ? 'ok' : 'danger') + '" style="margin-left:auto;cursor:pointer" data-act="att-history" data-qid="' + q.id + '" title="点击查看每次做题记录">' +
        (att.ok ? '上次做对' : '上次做错') +
        (wrongN ? ' · 已错 ' + wrongN + ' 次' : '') +
        ' · 共 ' + (att.n || (att.hist || []).length || 1) + ' 次作答</button>' : '') +
      '</div>';

    h += '<div class="q-stem">' + App.md2html(q.stem) + '</div>';

    // 选择题：选项按钮
    if (isSel) {
      h += '<div class="opts" data-multi="' + (multi ? '1' : '') + '">' + q.options.map((o, i) => {
        const k = (q.optMarks && q.optMarks[i]) || 'ABCDE'[i];
        let cls = 'opt';
        if (ui.sub && canAuto) {
          const corr = (q.correct || '').indexOf(k) >= 0;
          const picked = (ui.pick || '').indexOf(k) >= 0;
          if (corr) cls += ' right';
          else if (picked) cls += ' wrong';
        } else if ((ui.pick || '').indexOf(k) >= 0) cls += ' sel';
        return '<button type="button" class="' + cls + '" data-act="pick" data-qid="' + q.id + '" data-k="' + esc(k) + '"' + (ui.sub && canAuto ? ' disabled' : '') + '>' +
          '<span class="k">' + esc(k) + '</span><span class="ot">' + App.md2html(o) + '</span></button>';
      }).join('') + '</div>';
      if (multi) h += '<div class="small muted">多选题：可选择多个选项后提交</div>';
    }

    // 判断题：T/F 按钮
    if (isJudge) {
      const cls = t => {
        if (!ui.tf) return '';
        if (ui.sub && canAuto) {
          if (t === (q.answer === '正确' ? 'T' : 'F')) return ' right';
          if (t === ui.tf) return ' wrong';
          return '';
        }
        return ui.tf === t ? ' sel' : '';
      };
      h += '<div class="tf">' +
        '<button type="button" class="tf-btn' + cls('T') + '" data-act="tf-pick" data-qid="' + q.id + '" data-v="T"' + (ui.sub && canAuto ? ' disabled' : '') + '>正确</button>' +
        '<button type="button" class="tf-btn' + cls('F') + '" data-act="tf-pick" data-qid="' + q.id + '" data-v="F"' + (ui.sub && canAuto ? ' disabled' : '') + '>错误</button></div>';
    }

    // 填空 / 程序填空：逐空输入
    if (hasBlankInputs && !ui.bChecked) {
      const canBlankCheck = !!(q.blankAnswers || q.answer);
      h += '<div class="blanks">' + blankLs.map((n, i) =>
        '<div class="blank-item"><label>' + (blankLs.length > 1 ? '第' + (i + 1) + '空' : '答案') + '</label>' +
        '<input data-act="blank" data-qid="' + q.id + '" data-n="' + n + '" value="' + esc(ui.blanks[n] || '') + '">' +
        '</div>').join('') + '</div>';
      h += '<div class="q-actions">' +
        (canBlankCheck
          ? '<button type="button" class="btn sm primary" data-act="blank-check" data-qid="' + q.id + '">对照批改</button>'
          : '') +
        '<span class="small muted">' + (q.blankAnswers ? '数值与等价写法自动比对' : q.answer ? '与参考答案自动比对（完全一致 / 部分一致 / 完全不一致）' : '点「答案」对照后自评') + '</span></div>';
    }
    // 已核对：显示逐空结果
    if (hasBlankInputs && ui.bChecked) {
      const pairs = App.parseBlankAnswers(q);
      h += '<div class="blanks">' + blankLs.map((n, i) => {
        const bp = pairs.find(x => String(x.n) === String(n));
        const val = ui.blanks[n] || '';
        const okv = bp ? App.blankOk(val, bp.v) : null;
        return '<div class="blank-item"><label>第' + (i + 1) + '空</label>' +
          '<input value="' + esc(val) + '" class="' + (okv === null ? '' : okv ? 'ok' : 'bad') + '" disabled>' +
          (bp ? '<span class="bans">→ ' + esc(bp.v) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
      h += '<div class="q-actions"><button type="button" class="btn sm" data-act="blank-reset" data-qid="' + q.id + '">重做</button></div>';
    }

    if (q.statusNote) h += '<div class="q-meta-note">校核说明：' + esc(q.statusNote) + '</div>';

    // 主观题草稿 + 系统批改
    if (!isJudge && !isSel && !hasBlankInputs) {
      h += '<div style="margin-top:10px"><div class="small muted" style="margin-bottom:4px">写下你的作答（自动保存；刷新后答题框清空，可从「上次作答」恢复）</div>' +
        '<textarea class="note-area" data-act="draft" data-qid="' + q.id + '" placeholder="程序题可先在纸上写，再录入关键行或直接对照答案…"></textarea>' +
        (q.answer ? '<div class="q-actions" style="margin-top:8px"><button type="button" class="btn sm primary" data-act="grade-text" data-qid="' + q.id + '">对照批改</button>' +
          '<span class="small muted">系统将你的作答与参考答案比对：完全一致 / 部分一致 / 完全不一致</span></div>' : '') +
        '</div>';
    }

    // 动作区
    h += '<div class="q-actions">';
    if (canAuto && !ui.sub && ((isSel && (ui.pick || '').length) || (isJudge && ui.tf))) {
      h += '<button type="button" class="btn primary sm" data-act="obj-submit" data-qid="' + q.id + '">提交答案</button>';
    }
    if (ui.sub && canAuto) {
      let okNow;
      if (isJudge) okNow = ((q.answer === '正确') === (ui.tf === 'T'));
      else okNow = App.pickCorrect(q, ui.pick);
      h += '<span class="verdict ' + (okNow ? 'ok' : 'no') + '">' + (okNow ? '回答正确' : '回答错误') +
        ' · 正确答案 ' + esc(isJudge ? q.answer : (q.correct || '')) + '</span>';
    }
    h += '<button type="button" class="btn sm' + (ui.ans ? ' on' : '') + '" data-act="reveal" data-qid="' + q.id + '" data-sec="ans">答案' + (ui.ans ? ' ↑' : ' ↓') + '</button>' +
      '</div>';

    // 三状态批改结果（填空对照 / 主观题对照批改；选择与判断在上方直接显示对错）
    if (ui.grade) {
      const gv = ui.grade === 'full' ? 'ok' : ui.grade === 'part' ? 'mid' : 'no';
      const ratioTxt = ui.gradeRatio != null && ui.grade !== 'full' && ui.grade !== 'none' ? '（匹配度 ' + Math.round(ui.gradeRatio * 100) + '%）' : '';
      h += '<div class="q-actions"><span class="verdict ' + gv + '">系统批改：' + App.GRADE_LABEL[ui.grade] + ratioTxt +
        (ui.grade === 'full' ? ' · 与参考答案一致' : ' · 主观题比对仅供参考，可用下方自评修正') + '</span></div>';
    }

    h += '<div class="ans-box' + (ui.ans ? '' : ' hidden') + '">';
    if (ui.ans) {
      h += '<div class="small muted" style="margin:8px 0 5px">' + App.answerLabel(q) + '</div>';
      if (q.answer) {
        h += '<div class="ans-block md-ans">' + App.md2html(q.answer) + '</div>';
      } else {
        h += '<div class="ans-block muted">本资料未提供文字答案。可对照知识卡要点或课件原文自评；套卷交卷后在报告页逐问自评。</div>';
      }
      if (q.ansNote) h += '<div class="small muted" style="margin-top:6px">答案册注：' + esc(q.ansNote) + '</div>';
    }
    h += '</div>';

    // 自评
    h += '<div class="self-assess"><span class="small muted" style="align-self:center">自评：</span>' +
      '<button type="button" data-act="self" data-qid="' + q.id + '" data-g="2">会</button>' +
      '<button type="button" data-act="self" data-qid="' + q.id + '" data-g="1">模糊</button>' +
      '<button type="button" data-act="self" data-qid="' + q.id + '" data-g="0">不会</button>' +
      '<button type="button" data-act="qmark" data-qid="' + q.id + '" class="' + (marked ? 'on' : '') + '" title="切换注意状态（随进度同步）">' + (marked ? '取消注意' : '标记注意') + '</button>' +
      (att ? '<span class="small muted" style="align-self:center">已记录：' + (att.ok ? '会' : '待加强') + '</span>' : '') +
      '</div>';

    // 题目笔记：默认收起；展开只显示渲染后的 Markdown/LaTeX，点「修改笔记」再编辑
    h += '<details class="q-note"><summary>' + noteSummaryHTML(q) + '</summary>' +
      '<div class="q-note-body">' + noteBodyHTML(q) + '</div></details>';

    h += '<div class="q-concepts"><span class="small muted">关联考点：</span>' +
      (q.concepts && q.concepts.length
        ? q.concepts.map(cid => {
            const c = D.byCid[cid]; if (!c) return '';
            return '<button type="button" class="concept-link" data-act="goto-concept-id" data-cid="' + cid + '">' + esc(c.name) + '</button>';
          }).join('<span class="muted"> · </span>')
        : '<span class="muted">暂无精确关联</span>') +
      '</div>';
    h += '</div>';
    return h;
  };

  App.parseBlankAnswers = function (q) {
    if (!q.answer) return [];
    if (q.blankAnswers) {
      return Object.keys(q.blankAnswers).map(n => ({ n: n, v: q.blankAnswers[n] }));
    }
    const pairs = [];
    const re = /[（(](\d{1,2})[)）]\s*([^；;（(]*?)(?=[；;]|$|[（(]\d{1,2}[)）])/g;
    let m;
    while ((m = re.exec(q.answer))) pairs.push({ n: m[1], v: m[2].trim() });
    return pairs;
  };
  App.blankOk = function (input, ref) {
    const clean = s => String(s || '').replace(/[\s\u3000]+/g, '').replace(/[。；;，,、．.]+$/, '').replace(/H$/i, '').replace(/^0+(?=\d)/, '').toUpperCase();
    const a = clean(input), b = clean(ref);
    if (!a || !b) return false;
    if (a === b) return true;
    const an = parseFloat(input), bn = parseFloat(ref);
    if (!isNaN(an) && !isNaN(bn)) return an === bn;
    return false;
  };
  App.pickCorrect = function (q, pick) {
    if (!q.correct || !pick) return false;
    return pick.split('').sort().join('') === q.correct.replace(/[、,，\s]/g, '').split('').sort().join('');
  };

  /* 实际作答文本（与“批改结果”区分）：逐空 / 选择 / 判断 / 主观草稿 */
  function userAnswerOf(q, s, sessAns) {
    const st = s || App.store.get();
    const qui = (st.qui || {})[q.id];
    const fmtBlanks = b => (q.blankLabels || []).filter(n => String((b || {})[n] || '').trim())
      .map(n => '第 ' + n + ' 空：' + b[n]).join('\n');
    if (qui) {
      const b = fmtBlanks(qui.blanks);
      if (b) return b;
      if (qui.pick) return '选择 ' + qui.pick;
      if (qui.tf) return qui.tf === 'T' ? '正确' : '错误';
    }
    if (sessAns) {
      const b = fmtBlanks(sessAns.blanks);
      if (b) return b;
      if (sessAns.pick) return '选择 ' + sessAns.pick;
      if (sessAns.tf) return sessAns.tf === 'T' ? '正确' : '错误';
      if (sessAns.text) return sessAns.text;
    }
    if (st.drafts[q.id]) return st.drafts[q.id];
    return '';
  }
  App.userAnswerOf = userAnswerOf;

  function record(q, ok, ans, grade, opts) {
    const s = App.store.get();
    const prev = s.attempts[q.id] || {};
    const g = grade || (ok ? 'full' : 'none');
    const rec = { ok: !!ok, grade: g, ans: ans || '', at: new Date().toISOString(), n: (prev.n || 0) + 1 };
    if (opts && opts.result) rec.result = opts.result;
    rec.hist = (prev.hist || []).slice(-49);
    rec.hist.push({ at: rec.at, ok: rec.ok, grade: g, ans: rec.ans, result: rec.result || '' });
    s.attempts[q.id] = rec;
    if (ok) {
      if (s.wrong[q.id]) s.wrong[q.id].resolved = new Date().toISOString();
    } else if (!opts || opts.wrong !== false) {
      // 部分一致（grade='part'）不进错题本；其余未通过进入并累计错误次数
      if (s.wrong[q.id]) {
        delete s.wrong[q.id].resolved;
        s.wrong[q.id].at = rec.at;
        s.wrong[q.id].count = (s.wrong[q.id].count || 0) + 1;
      } else {
        s.wrong[q.id] = { cause: '', at: rec.at, ans: ans || '', ansText: plainOf(q).slice(0, 90), count: 1 };
      }
      const cid = (q.concepts || [])[0];
      if (cid) App.schedule('c:' + cid, 0);
      if (cid) s.mastery[cid] = Math.min(s.mastery[cid] || 0, 1);
    }
    App.store.save();
  }
  App.recordAnswer = record;
  /* 该题历史累计做错次数（含已移出错题本的记录） */
  App.wrongCountOf = function (qid) {
    const s = App.store.get();
    const att = s.attempts[qid];
    const hN = att && att.hist ? att.hist.filter(h => !h.ok).length : 0;
    return Math.max(hN, (s.wrong[qid] && s.wrong[qid].count) || 0);
  };
  function plainOf(q) {
    return q.stem.replace(/```[\s\S]*?```/g, ' [程序] ').replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\s+/g, ' ');
  }

  /* ---------- 练习模式 ---------- */
  function renderSession(v) {
    const st = App.bankState;
    const s = st.session;
    const q = D.byQid[s.ids[s.idx]];
    if (!q) { st.session = null; App.view_bank(v); return; }
    const done = Object.keys(s.answers).length;
    const el = Math.floor((Date.now() - s.t0) / 1000);
    const mm = String(Math.floor(el / 60)).padStart(2, '0'), ss = String(el % 60).padStart(2, '0');

    let h = '<div class="practice-bar"><button class="btn sm" data-act="exit-session">退出</button>' +
      '<span class="mono small">' + (s.idx + 1) + ' / ' + s.ids.length + '</span>' +
      '<div class="pbar"><i style="width:' + U.pct(s.idx + 1, s.ids.length) + '%"></i></div>' +
      '<span class="timer" id="pTimer">' + mm + ':' + ss + '</span>' +
      '<button class="btn sm" data-act="session-sheet">答题卡</button></div>';

    h += App.qCard(q);

    h += '<div class="row" style="margin-top:12px">' +
      '<button class="btn" data-act="prev-q"' + (s.idx === 0 ? ' disabled' : '') + '>上一题</button>' +
      '<button class="btn primary" data-act="next-q">' + (s.idx === s.ids.length - 1 ? '完成练习' : '下一题') + '</button>' +
      '<span class="small muted" style="margin-left:auto" id="sessDone">已作答 ' + done + ' / ' + s.ids.length + '</span></div>';

    v.innerHTML = h;

    if (window._pTimer) clearInterval(window._pTimer);
    window._pTimer = setInterval(() => {
      const t = $('#pTimer'); if (!t) { clearInterval(window._pTimer); return; }
      const d = Math.floor((Date.now() - s.t0) / 1000);
      t.textContent = String(Math.floor(d / 60)).padStart(2, '0') + ':' + String(d % 60).padStart(2, '0');
    }, 1000);
  }

  function sessionSheet() {
    const s = App.bankState.session;
    const html = '<div class="modal-pad"><h3>答题卡</h3><p class="small muted">绿色为做对，红色为做错，灰色为未作答。点击题号跳转。</p><div class="sheet">' +
      s.ids.map((id, i) => {
        const a = s.answers[id];
        const cls = i === s.idx ? 'cur' : (a ? (a.ok ? 'done' : 'bad') : '');
        return '<a class="' + cls + '" data-act="jump-q" data-i="' + i + '">' + (i + 1) + '</a>';
      }).join('') + '</div></div>';
    App.modal(html);
  }

  /* ---------- 事件 ---------- */
  function bindBank(v) {
    const inp = $('#qSearch');
    if (inp) {
      let composing = false;
      const run = function () {
        App.bankState.q = inp.value.trim(); App.view_bank(v);
        const n = $('#qSearch'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
      };
      inp.addEventListener('compositionstart', () => { composing = true; });
      inp.addEventListener('compositionend', () => { composing = false; run(); });
      inp.addEventListener('input', U.debounce(() => { if (!composing) run(); }, 300));
    }
    $$('.filters select[data-f]').forEach(sel => {
      sel.addEventListener('change', function () {
        const f = this.dataset.f;
        if (App.bankState[f] === this.value) return;
        App.bankState[f] = this.value;
        App.bankState.session = null;
        App.bankState.restored = true;
        persistClear();
        App.view_bank(v);
      });
    });
  }

  function rerenderCard(qid) {
    const card = document.querySelector('.q-card[data-qid="' + qid + '"]');
    if (!card) return;
    const q = D.byQid[qid];
    const tmp = document.createElement('div');
    tmp.innerHTML = App.qCard(q);
    card.replaceWith(tmp.firstElementChild);
    // 同步练习模式底部的已作答计数（rerenderCard 只重建题卡，不重渲染整页）
    const dn = $('#sessDone');
    const sess = App.bankState.session;
    if (dn && sess) dn.textContent = '已作答 ' + Object.keys(sess.answers).length + ' / ' + sess.ids.length;
  }
  App.rerenderCard = rerenderCard;

  function persistSession() {
    const st = App.bankState;
    App.store.get().bankSession = st.session ? { ids: st.session.ids, idx: st.session.idx, t0: st.session.t0, answers: st.session.answers } : null;
    App.store.save();
  }
  function persistClear() { App.store.get().bankSession = null; App.store.save(); }
  /* 把当前题卡的作答状态写入学习记录：任何题型、任何时刻的输入都会保留，刷新后恢复 */
  function saveUi(qid) {
    const ui = App.qUI[qid];
    if (!ui) return;
    const s = App.store.get();
    s.qui = s.qui || {};
    s.qui[qid] = {
      pick: ui.pick || '', tf: ui.tf || '', sub: !!ui.sub,
      blanks: ui.blanks ? JSON.parse(JSON.stringify(ui.blanks)) : {},
      bChecked: !!ui.bChecked, ans: !!ui.ans,
      grade: ui.grade || '', gradeRatio: ui.gradeRatio == null ? null : ui.gradeRatio
    };
    App.store.save();
  }
  App.saveUi = saveUi;

  function finishSession() {
    const st = App.bankState;
    const ans = Object.keys(st.session.answers);
    const ok = ans.filter(k => st.session.answers[k].ok).length;
    const total = st.session.ids.length;
    App.modal('<div class="modal-pad"><h3>练习结束</h3>' +
      '<p class="small muted">本次共 ' + total + ' 题，已作答 ' + ans.length + ' 题，答对（含自评「会」）' + ok + ' 题。</p>' +
      '<div class="result"><b>' + (ans.length ? U.pct(ok, ans.length) + '%' : '—') + '</b> 正确率' +
      '<ul class="steps"><li>错题已自动进入错题本。</li><li>答错题关联的考点已排入明日复习。</li>' +
      '<li>建议从题目卡上的「关联考点」回到知识地图，把该技能的解题步骤再过一遍。</li></ul></div>' +
      '<div class="row" style="margin-top:14px"><button class="btn primary" data-act="exit-session">返回题库</button>' +
      '<button class="btn" data-act="session-review">去错题本</button></div></div>');
    st.session = null; persistClear();
  }

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* 点击分发 */
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.dataset.act;
    const qid = t.dataset.qid;
    const q = qid ? D.byQid[qid] : null;
    const st = App.bankState;

    /* 筛选 chips（来源 / 年份） */
    if (act === 'bf-src' || act === 'bf-years') {
      const key = act === 'bf-src' ? 'srcs' : 'years';
      const v = t.dataset.v;
      const arr = st[key] = st[key] || [];
      const i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      st.session = null;
      st.restored = true;
      persistClear();
      App.view_bank($('#view'));
      return;
    }

    if (act === 'tl-open') {
      openTlDrawer();
      return;
    }
    if (act === 'tl-close') {
      closeTlDrawer();
      return;
    }
    if (act === 'tl-go' && qid) {
      closeTlDrawer();
      App.qUI = {};
      st.session = { ids: [qid], idx: 0, t0: Date.now(), answers: {} };
      st.restored = true;
      window.scrollTo({ top: 0, behavior: 'auto' });
      App.view_bank($('#view'));
      return;
    }

    if (act === 'pick' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || { pick: '', tf: '', sub: false };
      if (ui.sub && q.correct) return;
      const multi = q.correct && q.correct.length > 1;
      if (multi) {
        const arr = (ui.pick || '').split('');
        const i = arr.indexOf(t.dataset.k);
        if (i >= 0) arr.splice(i, 1); else arr.push(t.dataset.k);
        ui.pick = arr.sort().join('');
      } else ui.pick = t.dataset.k;
      saveUi(qid);
      rerenderCard(qid);
      return;
    }
    if (act === 'obj-submit' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || { pick: '', tf: '', sub: false };
      if (q.type === '判断') {
        if (!ui.tf) { App.toast('请先选择 正确 / 错误'); return; }
        ui.sub = true;
        const ok = ((q.answer === '正确') === (ui.tf === 'T'));
        record(q, ok, ui.tf === 'T' ? '正确' : '错误', ok ? 'full' : 'none');
        if (st.session) { st.session.answers[qid] = { ok, tf: ui.tf, grade: ok ? 'full' : 'none' }; persistSession(); }
        saveUi(qid);
        rerenderCard(qid);
        App.toast(ok ? '回答正确' : '回答错误，已加入错题本');
        return;
      }
      if (!ui.pick) { App.toast('请先选择答案'); return; }
      ui.sub = true;
      const ok = App.pickCorrect(q, ui.pick);
      record(q, ok, ui.pick, ok ? 'full' : 'none');
      if (st.session) { st.session.answers[qid] = { ok, pick: ui.pick, grade: ok ? 'full' : 'none' }; persistSession(); }
      saveUi(qid);
      rerenderCard(qid);
      App.toast(ok ? '回答正确' : '回答错误，已加入错题本');
      return;
    }
    if (act === 'tf-pick' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || { pick: '', tf: '', sub: false };
      if (ui.sub && q.answer) return;
      ui.tf = t.dataset.v;
      if (q.answer) {
        ui.sub = true;
        const ok = ((q.answer === '正确') === (ui.tf === 'T'));
        record(q, ok, ui.tf === 'T' ? '正确' : '错误', ok ? 'full' : 'none');
        if (st.session) { st.session.answers[qid] = { ok, tf: ui.tf, grade: ok ? 'full' : 'none' }; persistSession(); }
        saveUi(qid);
        rerenderCard(qid);
        App.toast(ok ? '回答正确' : '回答错误，已加入错题本');
        return;
      }
      rerenderCard(qid);
      return;
    }
    if (act === 'blank-check' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || { blanks: {} };
      const ls = q.blankLabels || [];
      ls.forEach(n => {
        const inp = document.querySelector('.blank-item input[data-qid="' + qid + '"][data-n="' + n + '"]');
        if (inp) ui.blanks[n] = inp.value;
      });
      // 所有空均未填写时不批改、不记录（避免空作答被判「完全不一致」进错题本）
      if (ls.every(n => !(ui.blanks[n] || '').trim())) { App.toast('请先填写你的答案，再对照批改'); return; }
      ui.bChecked = true;
      const pairs = App.parseBlankAnswers(q);
      let grade, ratio = null, msg;
      if (pairs.length) {
        // 逐空精确比对（blankAnswers 或答案编号提取）
        let right = 0, total = 0;
        ls.forEach(n => {
          const bp = pairs.find(x => String(x.n) === String(n));
          if (bp) { total++; if (App.blankOk(ui.blanks[n], bp.v)) right++; }
        });
        grade = total ? (right === total ? 'full' : right > 0 ? 'part' : 'none') : null;
        ratio = total ? right / total : null;
        msg = grade === 'full' ? '全部正确' : grade === 'part' ? '部分正确：' + right + ' / ' + total + ' 空（等价写法）' : grade === 'none' ? '全部不符：请对照答案' : '已记录，请对照答案自评';
      } else if (q.answer) {
        // 无逐空参考（单空题 / 答案无编号格式）：各空拼接后与参考答案三态比对
        const joined = ls.map(n => ui.blanks[n] || '').filter(Boolean).join('；');
        const g = App.gradeText(joined, q.answer);
        grade = g.grade; ratio = g.ratio;
        msg = grade === 'full' ? '批改完成：与参考答案一致' : grade === 'part' ? '批改完成：部分一致（匹配度 ' + Math.round(g.ratio * 100) + '%），可对照答案确认' : '批改完成：与参考答案不符，请对照答案确认';
      } else {
        grade = null;
        msg = '已记录，请对照答案自评';
      }
      ui.grade = grade; ui.gradeRatio = ratio;
      ui.ans = true;   // 批改后自动展开参考答案
      const resultTxt = pairs.length ? (ratio != null ? Math.round(ratio * pairs.length) + '/' + pairs.length + ' 空' : '已对照') : (grade ? '系统批改' : '已对照');
      const recOpts = { result: resultTxt };
      if (grade === 'part') recOpts.wrong = false;
      record(q, grade === 'full', userAnswerOf(q, App.store.get(), st.session && st.session.answers[qid]), grade, recOpts);
      if (st.session) { st.session.answers[qid] = { ok: grade === 'full', blanks: ui.blanks, grade: grade, gradeRatio: ratio }; persistSession(); }
      saveUi(qid);
      rerenderCard(qid);
      App.toast(msg);
      return;
    }
    /* 主观题对照批改：三状态 */
    if (act === 'grade-text' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || {};
      const s = App.store.get();
      const draft = s.drafts[qid] || '';
      if (!draft.trim()) { App.toast('请先在作答区写下内容再批改（可只写要点）'); return; }
      if (!q.answer) { App.toast('本题无参考答案，请使用下方自评'); return; }
      const g = App.gradeText(draft, q.answer);
      ui.grade = g.grade; ui.gradeRatio = g.ratio;
      ui.ans = true;   // 批改后自动展开参考答案
      const recOpts = { result: '系统批改' };
      if (g.grade === 'part') recOpts.wrong = false;
      record(q, g.grade === 'full', draft, g.grade, recOpts);
      if (st.session) { st.session.answers[qid] = { ok: g.grade === 'full', text: draft, grade: g.grade, gradeRatio: g.ratio }; persistSession(); }
      saveUi(qid);
      rerenderCard(qid);
      App.toast(g.grade === 'full' ? '系统批改：完全一致' : g.grade === 'part' ? '系统批改：部分一致（匹配度 ' + Math.round(g.ratio * 100) + '%）' : '系统批改：完全不一致，已加入错题本');
      return;
    }
    /* 上次作答答案：客观题的选中项 / 逐空填写 / 主观题草稿，均来自已保存状态 */
    if (act === 'last-answer' && q) {
      const s = App.store.get(), att = s.attempts[qid], qui = (s.qui || {})[qid];
      const sessAns = App.bankState.session && App.bankState.session.answers[qid];
      const hist = (att && att.hist) || [];
      const last = hist.length ? hist[hist.length - 1] : (att ? { ans: att.ans, grade: att.grade, ok: att.ok, at: att.at } : null);
      const hasBlanks = b => Object.keys(b || {}).some(k => String(b[k] || '').trim());
      const fmtPick = p => '选择 ' + p + ' · ' + p.split('').map(k => {
        const i = (q.optMarks || []).indexOf(k);
        return i >= 0 ? k + '. ' + String(q.options[i]).slice(0, 40) : k;
      }).join('；');
      let text = userAnswerOf(q, s, sessAns), source = '';
      const bQui = hasBlanks(qui && qui.blanks), bSess = hasBlanks(sessAns && sessAns.blanks);
      if (text) {
        if (bQui) source = '逐空作答（已自动保存）';
        else if (sessAns && sessAns.blanks && bSess) source = '本次练习逐空作答';
        else if (s.drafts[qid] || (sessAns && sessAns.text)) source = '主观题作答草稿';
        else if (qui && (qui.pick || qui.tf)) source = '上次作答';
        else if (sessAns) source = '本次练习作答';
        if (!bQui && !bSess) {
          if (qui && qui.pick) text = fmtPick(qui.pick);
          else if (sessAns && sessAns.pick) text = fmtPick(sessAns.pick);
        }
      } else if (last) {
        // 旧记录可能只保存了批改结果（如「1/3 空」「系统批改」「自评不会」），不要误当答案显示
        const raw = String(last.ans || '');
        if (!/^(?:自评|模考作答|系统批改|已对照|\d+\/\d+\s*空)/.test(raw)) { text = raw; source = '最近一次批改记录'; }
      }
      const g = (qui && qui.grade) || (sessAns && sessAns.grade) || (last && last.grade);
      const verdict = g ? '<span class="verdict ' + (g === 'full' ? 'ok' : g === 'part' ? 'mid' : 'no') + '" style="margin:0">' + esc(App.GRADE_LABEL[g] || g) + '</span>' : '';
      const when = (last && last.at) ? esc(App.localDay(last.at)) + ' ' + esc((last.at || '').slice(11, 16)) : (qui ? '本次作答（自动保存）' : '—');
      App.modal('<div class="modal-pad last-answer-modal"><h3>上次作答答案 · ' + (q.year ? q.year + ' 年 ' : '强化 ') + esc(q.type) + (q.no ? ' 第 ' + q.no + ' 题' : '') + '</h3>' +
        '<p class="small muted">' + esc(source || '暂无记录') + ' · ' + when + ' ' + verdict + '</p>' +
        (text ? '<pre class="last-answer-text">' + esc(text) + '</pre>' : '<div class="callout">还没有保存过作答内容。填写答案后会自动保存，刷新页面也不会丢失。</div>') +
        '<div class="row" style="margin-top:12px">' +
        (qui ? '<button type="button" class="btn primary" data-act="last-answer-load" data-qid="' + qid + '">载入上次答案到当前题卡</button>' : '') +
        '<button type="button" class="btn" data-act="modal-close">关闭</button></div></div>');
      return;
    }
    if (act === 'last-answer-load' && q) {
      const s = App.store.get(), qui = (s.qui || {})[qid];
      const att = s.attempts[qid];
      if (!qui && !s.drafts[qid] && !att) { App.toast('没有可载入的上次作答'); return; }
      App.qUI[qid] = Object.assign(
        { pick: '', tf: '', sub: false, blanks: {}, bChecked: false, ans: false, grade: '', gradeRatio: null },
        qui ? JSON.parse(JSON.stringify(qui)) : {}
      );
      App.closeModal();
      rerenderCard(qid);
      // 主观题草稿单独回填（刷新后答题框刻意留空）
      const draft = s.drafts[qid] || (!qui && att ? String(att.ans || '') : '');
      const ta = document.querySelector('.q-card[data-qid="' + qid + '"] textarea[data-act="draft"]');
      if (ta && draft) ta.value = draft;
      App.toast('已载入上次作答');
      return;
    }
    /* 做题历史：每次记录 */
    if (act === 'att-history' && q) {
      const att = App.store.get().attempts[qid];
      const hist = (att && att.hist) || [];
      const wn = App.wrongCountOf(qid);
      const GL = App.GRADE_LABEL;
      const rowCls = g => g === 'full' ? 'ok' : g === 'part' ? 'mid' : 'no';
      App.modal('<div class="modal-pad att-hist"><h3>做题记录 · ' + (q.year ? q.year + ' 年 ' : '强化 ') + esc(q.type) + (q.no ? ' 第 ' + q.no + ' 题' : '') + '</h3>' +
        '<p class="small muted">累计作答 <b>' + (att ? att.n || hist.length : 0) + '</b> 次，做错 <b>' + wn + '</b> 次。最近在前。</p>' +
        (hist.length ? '<div class="att-hist-list">' + hist.slice().reverse().map((h, i) => {
          const idx = hist.length - i;
          return '<div class="spread att-hist-row"><span class="mono small">#' + idx + ' · ' + esc(App.localDay(h.at)) + ' ' + esc((h.at || '').slice(11, 16)) + '</span>' +
            '<span class="verdict ' + rowCls(h.grade) + '" style="margin:0">' + (h.grade && GL[h.grade] ? (h.grade === 'full' ? '做对 · ' : h.grade === 'part' ? '部分 · ' : '做错 · ') + GL[h.grade] : (h.ok ? '做对' : '做错')) + '</span>' +
            '<span class="small muted att-ans">' + esc(App.stripLen(String(h.ans || '').replace(/\n/g, ' '), 22)) + '</span></div>';
        }).join('') + '</div>' : '<div class="small muted">暂无历史记录（旧版本只保留最后一次结果）</div>') +
        '</div>');
      return;
    }
    if (act === 'blank-reset' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || { blanks: {} };
      ui.blanks = {}; ui.bChecked = false; ui.sub = false; ui.grade = null; ui.gradeRatio = null;
      saveUi(qid);
      rerenderCard(qid);
      return;
    }
    if (act === 'reveal' && q) {
      const ui = App.qUI[qid] = App.qUI[qid] || {};
      const sec = t.dataset.sec;
      ui[sec] = !ui[sec];
      saveUi(qid);
      rerenderCard(qid);
      return;
    }
    if (act === 'qmark' && q) {
      const s = App.store.get();
      s.qmarks = s.qmarks || {};
      if (q.mark === '注意') {
        // 静态红笔标记：用 false 覆盖以取消；再次点击恢复
        if (s.qmarks[q.id] === false) delete s.qmarks[q.id];
        else s.qmarks[q.id] = false;
      } else if (s.qmarks[q.id]) delete s.qmarks[q.id];
      else s.qmarks[q.id] = true;
      App.store.save();
      rerenderCard(qid);
      App.toast(App.isMarked(q, s) ? '已标记「注意」' : '已取消注意标记');
      return;
    }
    if (act && act.indexOf('qnote-') === 0 && q) {
      const box = t.closest('.q-note'), body = box && box.querySelector('.q-note-body');
      if (!body) return;
      const s = App.store.get();
      if (act === 'qnote-edit') {
        App.qNoteEdit[qid] = true;
      } else if (act === 'qnote-save') {
        const ta = body.querySelector('textarea[data-act="qnote"]');
        s.qnotes[qid] = ta ? ta.value : '';
        App.store.save(); // 触发云同步
        delete App.qNoteEdit[qid];
        App.toast('笔记已保存并同步');
      } else if (act === 'qnote-cancel') {
        delete App.qNoteEdit[qid];
      } else if (act === 'qnote-reset') {
        delete s.qnotes[qid];
        App.store.save();
        delete App.qNoteEdit[qid];
        App.toast('已恢复文档原始笔记');
      } else return;
      body.innerHTML = noteBodyHTML(q);
      const sm = box.querySelector('summary');
      if (sm) sm.innerHTML = noteSummaryHTML(q);
      if (act === 'qnote-edit') {
        const ta = body.querySelector('textarea');
        if (ta) ta.focus();
      }
      return;
    }
    if (act === 'self' && q) {
      const g = +t.dataset.g;
      const label = ['不会', '模糊', '会'][g];
      const grade = g === 2 ? 'full' : g === 1 ? 'part' : 'none';
      const sessAns = st.session && st.session.answers[qid];
      const ansText = userAnswerOf(q, App.store.get(), sessAns) || ('自评' + label);
      record(q, g >= 2, ansText, grade, { result: '自评' + label });
      if (st.session) { st.session.answers[qid] = { ok: g >= 2, grade: grade }; persistSession(); }
      saveUi(qid);
      rerenderCard(qid);
      App.toast(g >= 2 ? '已记为「会」' : '已排入明日复习');
      return;
    }

    if (act === 'goto-concept-id') {
      App.openConcept(t.dataset.cid);
      return;
    }
    if (act === 'goto-chapter') {
      const ch = +t.dataset.ch;
      App.mapState.mode = 'list'; App.mapState.open = {}; App.mapState.open[ch] = true;
      App.go('map');
      return;
    }

    if (act === 'start-session' || act === 'start-random') {
      let ids;
      if (act === 'start-random') {
        ids = shuffle(filtered().map(q => q.id)).slice(0, 8);
      } else {
        ids = filtered().slice(0, 12).map(q => q.id);
      }
      if (!ids.length) { App.toast('当前筛选没有题目'); return; }
      App.qUI = {};
      st.session = { ids, idx: 0, t0: Date.now(), answers: {} };
      st.restored = true;
      persistSession();
      App.view_bank($('#view'));
      return;
    }
    if (act === 'more-q') { st.limit = (st.limit || 60) + 60; App.view_bank($('#view')); return; }
    if (act === 'clear-filter') {
      Object.assign(st, { srcs: [], years: [], ch: '', type: '', diff: '', status: '', done: '', q: '', concept: '', session: null, limit: 60, restored: true });
      persistClear();
      App.view_bank($('#view'));
      return;
    }
    if (act === 'exit-session') {
      if (!st.session) { App.closeModal(); st.session = null; App.view_bank($('#view')); return; }
      if (Object.keys(st.session.answers).length && !confirm('退出后本次作答记录仍保留在题目历史中，但答题卡进度将丢失。确定退出？')) return;
      st.session = null; persistClear(); App.view_bank($('#view')); return;
    }
    if (act === 'prev-q') { st.session.idx = Math.max(0, st.session.idx - 1); persistSession(); App.view_bank($('#view')); return; }
    if (act === 'next-q') {
      if (st.session.idx >= st.session.ids.length - 1) { finishSession(); return; }
      st.session.idx++; persistSession(); App.view_bank($('#view')); return;
    }
    if (act === 'session-sheet') { sessionSheet(); return; }
    if (act === 'jump-q') {
      st.session.idx = +t.dataset.i; App.closeModal(); App.view_bank($('#view')); return;
    }

    /* 复习 / 错题 */
    if (act === 'rev') {
      const cid = t.dataset.cid, g = +t.dataset.g;
      App.schedule('c:' + cid, g);
      const s = App.store.get();
      const cur = s.mastery[cid] || 0;
      s.mastery[cid] = g === 2 ? Math.max(cur, 2) : (cur === 3 ? 3 : 1);
      App.store.save();
      App.view_review($('#view'));
      App.toast('已安排下次复习');
      return;
    }
    if (act === 'redo') {
      App.qUI = {};
      st.session = { ids: [qid], idx: 0, t0: Date.now(), answers: {} };
      st.restored = true;
      App.go('bank');
      return;
    }
    if (act === 'del-wrong') {
      const s = App.store.get(); delete s.wrong[qid]; App.store.save();
      App.view_review($('#view')); App.toast('已移出错题本'); return;
    }

    /* 地图相关 */
    if (act === 'open-c') { App.openConcept(t.dataset.cid); return; }
    if (act === 'freq-sort') {
      const f = App.freqState;
      // 再次点击同列 → 回到默认按近年合计
      f.sort = (t.dataset.fs === f.sort && f.sort !== 'recent') ? 'recent' : t.dataset.fs;
      const tb0 = $('#freqTable');
      const sl = tb0 ? tb0.scrollLeft : 0;
      const py = window.pageYOffset;
      App.view_map($('#view'));
      const tb1 = $('#freqTable');
      if (tb1) tb1.scrollLeft = sl;
      if (py > 0) window.scrollTo(0, py);
      return;
    }
    if (act === 'freq-reset') {
      App.freqState = { sort: 'recent', y0: 2010, y1: 2026 };
      const tb0 = $('#freqTable');
      const py = window.pageYOffset;
      App.view_map($('#view'));
      const tb1 = $('#freqTable');
      if (tb1) tb1.scrollLeft = 0;
      if (py > 0) window.scrollTo(0, py);
      return;
    }
    if (act === 'chapter') {
      const box = t.closest('.chapter'), id = box.dataset.ch;
      App.mapState.open[id] = !App.mapState.open[id];
      box.classList.toggle('open');
      return;
    }
    if (act === 'map-mode') {
      App.mapState.mode = t.dataset.v;
      if (App.panelCid) App.renderPanel();
      // 深度链接：#/map/freq、#/map/mind，列表为 #/map；pushState 同步地址栏且可用后退，局部渲染不滚顶
      const pm = t.dataset.v === 'list' ? null : t.dataset.v;
      App.route = { name: 'map', param: pm };
      const h = '#/map' + (pm ? '/' + pm : '');
      if (location.hash !== h) history.pushState(null, '', h);
      const py = window.pageYOffset;
      App.view_map($('#view'));
      if (py > 0) window.scrollTo(0, py);
      return;
    }
    if (act === 'map-expand') { D.chapters.forEach(c => App.mapState.open[c.id] = true); App.view_map($('#view')); return; }
    if (act === 'map-collapse') { App.mapState.open = {}; App.view_map($('#view')); return; }

    /* 首页 */
    if (act === 'home-continue') {
      const ch = App.store.get().lastChapter;
      App.mapState.open = {}; App.mapState.open[ch] = true; App.mapState.q = ''; App.mapState.mode = 'list';
      App.go('map'); return;
    }
    if (act === 'home-due') { App.go('review'); return; }
    if (act === 'session-review') { App.closeModal(); App.go('review'); return; }
    if (act === 'home-paper') { App.go('paper'); return; }
    if (act === 'home-drill') {
      const pool = filtered().length ? filtered() : D.questions;
      App.qUI = {};
      st.session = { ids: shuffle(pool.map(q => q.id)).slice(0, 8), idx: 0, t0: Date.now(), answers: {} };
      st.restored = true;
      App.go('bank');
      return;
    }
    if (act === 'home-bank') { App.go('bank'); return; }
    if (act === 'home-sources') { App.go('sources'); return; }
    if (act === 'cw-goto') { App.cwState.idx = +t.dataset.i || 0; App.go('sources', 'cw:' + App.cwState.idx); return; }
    if (act === 'wrong-drill') {
      const s = App.store.get();
      const ids = App.wrongList().filter(x => !x.w.resolved).map(x => x.qid);
      if (!ids.length) { App.toast('错题本为空'); return; }
      App.qUI = {};
      st.session = { ids, idx: 0, t0: Date.now(), answers: {} };
      st.restored = true;
      App.go('bank');
      return;
    }

    /* 设置 */
    if (act === 'save-settings') {
      const s = App.store.get();
      const d = $('#examDate'), l = $('#dailyLimit');
      s.examDate = d ? d.value : s.examDate;
      s.dailyLimit = l ? Math.max(5, Math.min(80, +l.value || 15)) : s.dailyLimit;
      App.store.save(); App.toast('设置已保存'); App.view_review($('#view')); return;
    }
    if (act === 'export') { exportData(); return; }
    if (act === 'import') { importData(); return; }
    if (act === 'reset-all') {
      if (!confirm('将清空本机全部学习记录（掌握度、笔记、错题、复习队列、套卷成绩与作答草稿），且不可恢复。建议先导出备份。确定继续？')) return;
      if (!confirm('再次确认：真的要清空全部学习记录吗？此操作无法撤销。')) return;
      App.store.reset();
      App.toast('已清空全部学习记录');
      App.render();
      return;
    }
  });

  /* 填空输入框 input 事件 */
  document.addEventListener('input', function (e) {
    const t = e.target;
    if (t.matches && t.matches('.blank-item input')) {
      const qid = t.dataset.qid, n = t.dataset.n;
      const ui = App.qUI[qid] = App.qUI[qid] || { blanks: {} };
      ui.blanks[n] = t.value;
      App.saveUi(qid); // 逐空输入即时落盘，刷新后可恢复
    }
  });

  /* 错因下拉 */
  document.addEventListener('change', function (e) {
    const t = e.target.closest('select[data-act="cause"]');
    if (!t) return;
    const s = App.store.get();
    if (s.wrong[t.dataset.qid]) {
      s.wrong[t.dataset.qid].cause = t.value;
      App.store.save();
      App.toast('已记录错因：' + (t.value || '未标'));
    }
  });

  function exportData() {
    const s = App.store.get();
    s.lastExport = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify({ _format: 'kb849', _version: 2, exportedAt: new Date().toISOString(), data: s }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '849复习记录-' + U.today() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    App.store.save();
    App.toast('已导出备份文件');
  }
  function importData() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = function () {
      const f = this.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = function () {
        try {
          const obj = JSON.parse(String(r.result));
          const data = obj && obj.data ? obj.data : obj;
          if (!data || typeof data !== 'object') throw new Error('格式不符');
          if (!confirm('导入将覆盖当前本机记录（掌握度、笔记、错题、复习队列）。建议先导出当前记录。确定导入？')) return;
          App.store.replace(data);
          App.toast('导入完成');
          App.render();
        } catch (err) {
          App.toast('导入失败：不是有效的备份文件');
        }
      };
      r.readAsText(f);
    };
    inp.click();
  }
})();
