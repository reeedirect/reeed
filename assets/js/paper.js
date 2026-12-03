/* ============ 真题套卷（849）：严格模考按开考时刻计截止 + 原卷计时练习 + 纸笔模式 ============ */
(function () {
  const App = window.App, U = App.util, $ = U.$, $$ = U.$$, esc = U.esc, D = App.data;
  App.paperState = App.paperState || { pid: null };

  function session() { return App.store.get().paperSession; }
  function saveSession(s) {
    const st = App.store.get();
    st.paperSession = s;
    st.paperDone = st.paperDone || {};
    Object.keys(s.answers || {}).forEach(qid => {
      const a = s.answers[qid];
      if (a && (a.pick || a.tf || (a.text && a.text.trim()) || a.done || (a.blanks && Object.keys(a.blanks).some(k => a.blanks[k]))) && !st.paperDone[qid]) {
        st.paperDone[qid] = { at: new Date().toISOString(), pid: s.pid };
      }
    });
    App.store.save();
  }

  function paperQs(p) {
    const ids = [];
    p.sections.forEach(s => s.ids.forEach(id => ids.push(id)));
    return ids.map(id => D.byQid[id]).filter(Boolean);
  }
  function scoreOf(p, q) {
    for (const s of p.sections) {
      if (s.ids.indexOf(q.id) >= 0) {
        if (s.score && s.score[q.id] !== undefined) return s.score[q.id];
        return (s.score && s.score[q.type]) || q.score || 2;
      }
    }
    return q.score || 2;
  }
  function sectionOf(p, q) {
    return p.sections.find(s => s.ids.indexOf(q.id) >= 0);
  }
  /* 卷内序号 */
  function paperNo(p, q) {
    let n = 0;
    for (const s of p.sections) {
      const i = s.ids.indexOf(q.id);
      if (i >= 0) return n + i + 1;
      n += s.ids.length;
    }
    return '?';
  }

  /* ---------------- 入口 ---------------- */
  App.view_paper = function (v, param) {
    const s = session();
    if (s && s.paperDef && !D.byPaper[s.pid]) D.byPaper[s.pid] = s.paperDef;
    if (param === 'resume' && s && !s.submitted) { renderExam(v); return; }
    if (param && param.indexOf('result:') === 0 && s && s.submitted) { renderResult(v); return; }
    if (param && param.indexOf('r:') === 0) { renderRecord(v, parseInt(param.slice(2), 10) || 0); return; }
    if (param && D.byPaper[param]) { renderDetail(v, param); return; }
    renderList(v);
  };

  function renderList(v) {
    const s = session();
    const records = App.store.get().paperRecords || [];
    let h = '<h1 class="page-title">真题套卷</h1><p class="page-sub">2010—2026 全部十四份卷（2013/2021/2022 无卷），保留原题序、题号、分区与分值。每卷<b>默认不计时</b>自由作答，也可选 180 分钟计时（按开考时刻计算截止时间，刷新与切页后计时不中断，到点自动交卷）；作答方式可选网页或纸笔。2026 回忆卷已核题面与答案，判分最完整。</p>';

    if (s && !s.submitted) {
      const p = D.byPaper[s.pid];
      const left = Math.max(0, Math.round((s.deadline - Date.now()) / 1000));
      h += '<div class="callout warn" style="display:flex;align-items:center;gap:12px;justify-content:space-between">' +
        '<span>有一场未交卷的考试：<b>' + esc(p ? p.title : s.pid) + '</b>，剩余 ' + fmt(left) + '。</span>' +
        '<button class="btn primary sm" data-act="resume-paper">继续考试</button></div>';
    }

    h += '<div class="grid g3">' + D.papers.map(p => {
      const rec = records.filter(r => r.pid === p.id);
      const tstats = p.sections.map(s => esc(s.name.split('（')[0].replace(/^\d+\s*/, '')) + '×' + s.ids.length);
      const hasEst = p.sections.some(s => s.est);
      return '<div class="paper-card" data-act="open-paper" data-pid="' + p.id + '">' +
        '<div class="row" style="margin-bottom:6px">' +
        '<span class="chip tiny">' + (p.total === 150 ? '满分 150' : '满分 ' + p.total) + '</span>' +
        '<span class="chip tiny ' + (hasEst ? 'warn' : 'ok') + '">' + (hasEst ? '分值含估算' : '分值已核') + '</span>' +
        (rec.length ? '<span class="chip tiny">已考 ' + rec.length + ' 次</span>' : '') + '</div>' +
        '<b>' + esc(p.title) + '</b>' +
        '<div class="pc-meta">' + tstats.join(' · ') + '</div>' +
        '<div class="pc-meta small muted">共 ' + p.have + ' 题</div>' +
        '<div class="pc-go">进入试卷 →</div></div>';
    }).join('') + '</div>';

    if (records.length) {
      h += '<h2 class="sec"><span class="num">成绩</span>历次模考记录</h2><div class="card" style="padding:8px 14px">' +
        records.slice().reverse().slice(0, 12).map((r, i) => {
          const ri = records.length - 1 - i;   // 原始下标（数组只追加，稳定）
          const p = D.byPaper[r.pid];
          const hasDetail = !!(r.answers && r.scores);
          return '<div class="spread paper-rec' + (hasDetail ? ' clickable' : '') + '" style="padding:7px 0;border-bottom:1px dashed var(--line-2)' + (hasDetail ? ';cursor:pointer' : '') + '"' +
            (hasDetail ? ' data-act="paper-record" data-r="' + ri + '" title="点击查看本次模考的作答详情"' : '') + '>' +
            '<span>' + esc(p ? p.title : (r.title || r.pid)) + '<span class="small muted"> · ' + esc(App.localDay(r.at)) + ' ' + esc((r.at || '').slice(11, 16)) +
            (hasDetail ? ' · 点看详情' : ' · 旧记录无详情') + '</span></span>' +
            '<span class="mono">' + r.score + ' / ' + r.max + ' 分<span class="small muted">（自动 ' + r.objective + ' + 自评 ' + r.self + '）</span>' + (hasDetail ? '<span class="muted"> →</span>' : '') + '</span></div>';
        }).join('') + '</div>' +
        (records.length > 12 ? '<div class="small muted" style="margin-top:6px">仅显示最近 12 条，全部 ' + records.length + ' 条记录仍完整保存在本机。</div>' : '');
    }

    h += '<div class="callout"><b>计分说明：</b>判断题（2026 卷）自动判分；填空题的数值空自动比对等价写法；其余题在交卷后按参考答案自评（0 / 半分 / 满分）。2024/2025/2023/2020 卷面分值存在待核项，已按估算计分并在卷首说明。</div>';
    v.innerHTML = h;
  }

  function renderDetail(v, pid) {
    const p = D.byPaper[pid];
    const rec = (App.store.get().paperRecords || []).filter(r => r.pid === pid).slice(-1)[0];
    const tstats = p.sections.map(s => esc(s.name.split('（')[0].replace(/^\d+\s*/, '')) + '×' + s.ids.length);
    let h = '<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="paper-back">← 返回套卷列表</button></div>';
    h += '<h1 class="page-title">' + esc(p.title) + '</h1>' +
      '<p class="page-sub">' + esc(p.note) + '</p>';
    h += '<div class="grid g2" style="margin-bottom:16px">' +
      '<div class="tile"><h4>总题量</h4><p style="font-family:var(--mono);font-size:18px;color:var(--ink)">' + p.have + ' 题</p><span class="small muted">' + tstats.join(' · ') + (p.total === 150 ? ' · 满分 150 分' : ' · 满分 ' + p.total + ' 分') + '</span></div>' +
      '<div class="tile"><h4>上次成绩</h4><p style="font-family:var(--mono);font-size:18px;color:var(--ink)">' + (rec ? rec.score + ' / ' + rec.max : '—') + '</p><span class="small muted">' + (rec ? esc(App.localDay(rec.at)) + (rec.answers ? ' · 可在列表点看详情' : '') : '尚未交卷') + '</span></div>' +
      '</div>';

    h += '<div class="card"><h3 class="sub" style="margin-top:0">卷面结构</h3>' +
      p.sections.map(s => {
        const tot = s.ids.reduce((a, id) => a + scoreOf(p, D.byQid[id] || {}), 0);
        return '<div class="spread" style="padding:7px 0;border-bottom:1px dashed var(--line-2)">' +
          '<span>' + esc(s.name) + '</span>' +
          '<span class="small mono muted">' + (Math.round(tot * 10) / 10) + ' 分' + (s.est ? '<span class="chip warn tiny" style="margin-left:6px">估</span>' : '') + '</span></div>';
      }).join('') +
      '<div class="spread" style="padding:9px 0 2px">' +
      '<span><b>合计</b></span>' +
      '<span class="mono small">' + p.total + ' 分</span></div>' +
      '<div class="small muted" style="margin-top:8px">' + esc(p.totalNote) +
      (p.sections.some(s => s.est) ? '。标「估」的分区为估算分值，已按满分校准；单题分按四舍五入显示，计分按精确值累计。' : '') + '</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn primary" data-act="start-paper" data-pid="' + p.id + '">' + (rec ? '再考一次' : '开始整卷') + '</button>' +
      '<button class="btn" data-act="preview-paper" data-pid="' + p.id + '">先看题目清单</button>' +
      '<span class="small muted">交卷后可在结果页逐题自评</span></div></div>';
    v.innerHTML = h;
  }

  /* ---------------- 开考 ---------------- */
  function startPaper(pid, mode, timed) {
    const p = D.byPaper[pid];
    const old = session();
    if (old && !old.submitted && old.pid !== pid && !confirm('还有一场未交卷的考试，开始新考试将放弃它的作答。继续？')) return;
    const ids = paperQs(p).map(q => q.id);
    const now = Date.now();
    const s = {
      pid: pid, ids: ids, idx: 0, answers: {}, flags: {},
      startedAt: now,
      deadline: timed ? now + p.duration * 60000 : null,
      timed: !!timed,
      submitted: false, scores: {}, mode: mode || 'web'
    };
    saveSession(s);
    App.paperState.pid = pid;
    App.go('paper', 'resume');
  }
  App.startPaper = startPaper;

  function askMode(pid) {
    App.modal('<div class="modal-pad" style="min-width:min(520px,92vw)"><h3>考试设置</h3>' +
      '<p class="small muted">默认不计时，自由作答。选择「180 分钟计时」后按开考时刻计算截止时间：开始后即使刷新页面或关闭再打开，剩余时间依然按真实时刻流逝，到点自动交卷。</p>' +
      '<div class="mode-radio">' +
      '<label id="mrTimed"><input type="radio" name="ptimed" value="1"><b>180 分钟计时</b><span>模拟真实考试：按开考时刻倒计时，刷新/切页不中断，到点自动交卷</span></label>' +
      '<label class="on" id="mrFree"><input type="radio" name="ptimed" value="0" checked><b>不计时（默认）</b><span>自由练习：只记录用时，无倒计时与自动交卷</span></label>' +
      '</div>' +
      '<div class="mode-radio">' +
      '<label class="on" id="mrWeb2"><input type="radio" name="pmode" value="web" checked><b>网页作答</b><span>在页面里逐题作答、自动保存、交卷判分</span></label>' +
      '<label id="mrPaper2"><input type="radio" name="pmode" value="paper"><b>纸笔作答</b><span>保留原卷阅读与计时，配合答题纸在纸上写，交卷后逐问录入或自评</span></label>' +
      '</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn primary" data-act="mode-go" data-pid="' + pid + '">开始考试</button>' +
      '<button class="btn" data-act="modal-close">取消</button></div></div>');
    ['ptimed', 'pmode'].forEach(nm => {
      $$('input[name="' + nm + '"]').forEach(r => {
        r.addEventListener('change', () => {
          $$('input[name="' + nm + '"]').forEach(x => x.closest('label').classList.toggle('on', x.checked));
        });
      });
    });
  }

  /* ---------------- 考试 ---------------- */
  let timer = null;
  function renderExam(v) {
    const s = session(), p = D.byPaper[s.pid];
    if (!p) { App.store.get().paperSession = null; App.store.save(); renderList(v); return; }
    // 已超时自动交卷（仅计时模式）
    if (s.timed && s.deadline && Date.now() >= s.deadline && !s.submitted) {
      doSubmit(true);
      return;
    }
    const answered = Object.keys(s.answers).filter(k => {
      const a = s.answers[k]; return a && (a.pick || a.tf || (a.text && a.text.trim()) || a.done || (a.blanks && Object.keys(a.blanks).some(x => a.blanks[x])));
    }).length;
    const timed = !!s.timed;
    const left = timed ? Math.max(0, Math.round((s.deadline - Date.now()) / 1000)) : 0;
    const elapsed = Math.max(0, Math.round((Date.now() - s.startedAt) / 1000));
    const danger = timed && s.deadline - Date.now() < 10 * 60000;

    let h = '<div class="exam-bar">' +
      '<span class="chip">' + esc(p.title) + '</span>' +
      '<span class="chip">' + (s.mode === 'paper' ? '纸笔作答' : '网页作答') + '</span>' +
      '<span class="chip">' + (timed ? '计时' : '不计时') + '</span>' +
      '<span class="mono small">' + (s.idx + 1) + ' / ' + s.ids.length + '</span>' +
      '<div class="pbar"><i style="width:' + U.pct(answered, s.ids.length) + '%"></i></div>' +
      '<span class="timer' + (danger ? ' danger' : '') + '" id="paperTimer">' + (timed ? fmt(left) : '已用 ' + fmt(elapsed)) + '</span>' +
      '<button class="btn sm" data-act="paper-sheet">答题卡</button>' +
      '<button class="btn sm primary" data-act="paper-submit">交卷</button></div>';

    h += '<div class="paper-body"><div class="paper-q">' + examQuestion(p, s) + '</div>' +
      '<aside class="paper-side">' + miniSheet(s) +
      '<div class="small muted" style="margin-top:10px">已作答 ' + answered + ' / ' + s.ids.length + '；标记 ' + Object.keys(s.flags || {}).length + ' 题。</div>' +
      (s.mode === 'paper' ? '<div class="callout" style="margin-top:10px;padding:8px 10px;font-size:12px">纸笔模式：在答题纸上作答。交卷后进入逐问录入与自评。</div>' : '') +
      '<div class="row" style="margin-top:10px"><button class="btn sm" data-act="paper-prev"' + (s.idx === 0 ? ' disabled' : '') + '>上一题</button>' +
      '<button class="btn sm primary" data-act="paper-next">' + (s.idx >= s.ids.length - 1 ? '最后一题' : '下一题') + '</button></div>' +
      '</aside></div>';

    v.innerHTML = h;
    startTimer();
  }

  function examQuestion(p, s) {
    const q = D.byQid[s.ids[s.idx]];
    if (!q) return '<div class="callout">题目缺失</div>';
    const a = s.answers[q.id] || {};
    const score = scoreOf(p, q);
    let h = '<div class="q-hd"><span class="no">第 ' + paperNo(p, q) + ' 题</span>' +
      '<span class="chip">' + esc(q.type) + '</span><span class="chip">' + Math.round(score * 10) / 10 + ' 分</span>' +
      '<span class="chip tiny">' + esc(q.diff) + '</span>' +
      '<button class="btn sm ' + (s.flags && s.flags[q.id] ? 'on' : '') + '" style="margin-left:auto" data-act="exam-flag" data-qid="' + q.id + '">' + (s.flags && s.flags[q.id] ? '已标记' : '标记') + '</button></div>';
    h += '<div class="q-stem">' + App.md2html(q.stem) + '</div>';

    if (s.mode === 'paper') {
      const done = a.done;
      h += '<div class="row" style="margin-top:12px"><button class="btn ' + (done ? 'on' : '') + '" data-act="paper-done" data-qid="' + q.id + '">' + (done ? '✓ 已在答题纸上完成' : '标记此题已在纸上完成') + '</button>' +
        '<span class="small muted">交卷后逐问录入得分</span></div>';
      return h;
    }

    // 选择题：选项按钮
    if (q.type === '选择' && q.options && q.options.length) {
      const multi = q.correct && q.correct.length > 1;
      h += '<div class="opts">' + q.options.map((o, i) => {
        const k = (q.optMarks && q.optMarks[i]) || 'ABCDE'[i];
        const sel = (a.pick || '').indexOf(k) >= 0;
        return '<button type="button" class="opt ' + (sel ? 'sel' : '') + '" data-act="exam-pick" data-qid="' + q.id + '" data-k="' + esc(k) + '">' +
          '<span class="k">' + esc(k) + '</span><span class="ot">' + App.md2html(o) + '</span></button>';
      }).join('') + '</div>';
      if (multi) h += '<div class="small muted">多选题：可选择多个选项</div>';
      return h;
    }
    // 判断题：T/F
    if (q.type === '判断') {
      h += '<div class="tf">' +
        '<button type="button" class="tf-btn' + (a.tf === 'T' ? ' sel' : '') + '" data-act="exam-tf" data-qid="' + q.id + '" data-v="T">正确</button>' +
        '<button type="button" class="tf-btn' + (a.tf === 'F' ? ' sel' : '') + '" data-act="exam-tf" data-qid="' + q.id + '" data-v="F">错误</button></div>';
      return h;
    }
    // 填空 / 程序填空：逐空
    const blankLs = (q.type === '填空' || q.type === '程序填空') ? (q.blankLabels || []) : [];
    if (blankLs.length) {
      h += '<div class="blanks">' + blankLs.map((n, i) =>
        '<div class="blank-item"><label>' + (blankLs.length > 1 ? '第' + (i + 1) + '空' : '答案') + '</label>' +
        '<input data-act="exam-blank" data-qid="' + q.id + '" data-n="' + n + '" value="' + esc((a.blanks || {})[n] || '') + '"></div>').join('') + '</div>';
      return h;
    }
    // 其他：文本
    h += '<div style="margin-top:10px"><div class="small muted" style="margin-bottom:4px">作答区（自动保存；也可在纸上作答后只记要点）</div>' +
      '<textarea class="note-area exam-input" data-act="exam-input" data-qid="' + q.id + '" placeholder="程序题写关键指令行；硬件题写各问结论…">' + esc(a.text || '') + '</textarea></div>';
    return h;
  }

  function miniSheet(s) {
    return '<div class="sheet">' + s.ids.map((id, i) => {
      const a = s.answers[id] || {};
      const done = a.pick || a.tf || (a.text && a.text.trim()) || a.done || (a.blanks && Object.keys(a.blanks).some(k => a.blanks[k]));
      const cls = i === s.idx ? 'cur' : (done ? 'done' : '');
      return '<a class="' + cls + (s.flags && s.flags[id] ? ' flag' : '') + '" data-act="paper-jump" data-i="' + i + '">' + (i + 1) + '</a>';
    }).join('') + '</div>';
  }

  /* 按开考时刻计算截止时间：每秒只重算显示，刷新/切页不丢计时；不计时模式显示已用时 */
  function startTimer() {
    if (timer) clearInterval(timer);
    const s = session();
    if (!s || s.submitted) return;
    timer = setInterval(() => {
      const cur = session();
      if (!cur || cur.submitted) { clearInterval(timer); return; }
      const el = $('#paperTimer');
      if (cur.timed && cur.deadline) {
        const left = Math.max(0, Math.round((cur.deadline - Date.now()) / 1000));
        if (el) {
          el.textContent = fmt(left);
          el.classList.toggle('danger', cur.deadline - Date.now() < 10 * 60000);
        }
        if (App.route.name !== 'paper') return; // 不在考试页仅停止刷新显示，时间照常流逝
        if (left <= 0) {
          clearInterval(timer);
          App.toast('考试时间到');
          doSubmit(true);
          return;
        }
      } else if (el) {
        const elapsed = Math.max(0, Math.round((Date.now() - cur.startedAt) / 1000));
        el.textContent = '已用 ' + fmt(elapsed);
      }
    }, 1000);
  }
  function fmt(sec) {
    sec = Math.max(0, sec | 0);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), ss = sec % 60;
    return (h ? String(h).padStart(2, '0') + ':' : '') + String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }
  App.localDay = function (iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d)) return String(iso).slice(0, 10);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  /* ---------------- 交卷 ---------------- */
  function doSubmit(auto) {
    const s = session(); if (!s || s.submitted) return;
    // 收集当前输入
    const ta = $('.exam-input');
    if (ta && ta.dataset.qid) {
      s.answers[ta.dataset.qid] = Object.assign({}, s.answers[ta.dataset.qid], { text: ta.value });
    }
    if (!auto) {
      const unanswered = s.ids.filter(id => {
        const a = s.answers[id]; return !(a && (a.pick || a.tf || (a.text && a.text.trim()) || a.done || (a.blanks && Object.keys(a.blanks).some(k => a.blanks[k]))));
      }).length;
      if (!confirm('确定交卷？' + (unanswered ? '还有 ' + unanswered + ' 题未作答。' : '所有题目均已作答。'))) return;
    }
    if (timer) clearInterval(timer);
    s.submitted = true; s.submitAt = Date.now(); s.archived = false;
    // 主观题自动预评：系统把作答与参考答案比对，给出 满分 / 半分 / 0 分（可在结果页覆盖自评）
    const p0 = D.byPaper[s.pid] || s.paperDef;
    if (p0 && s.mode !== 'paper') {
      p0.sections.forEach(sec => sec.ids.forEach(qid => {
        const q = D.byQid[qid]; if (!q) return;
        const a = s.answers[qid] || {};
        const r = judge(p0, q, s);
        if (r.kind === 'self') {
          const myText = (a.text && a.text.trim()) ? a.text : (r.joined || '');
          if (s.scores[qid] === undefined) {
            const g = myText && q.answer ? App.gradeText(myText, q.answer) : { grade: 'none' };
            s.scores[qid] = myText ? (g.grade === 'full' ? 1 : g.grade === 'part' ? 0.5 : 0) : 0;
          }
          if (myText) {
            const grade = s.scores[qid] >= 1 ? 'full' : s.scores[qid] > 0 ? 'part' : 'none';
            const recOpts = { result: '模考作答' };
            if (grade === 'part') recOpts.wrong = false;
            App.recordAnswer(q, s.scores[qid] >= 1, myText, grade, recOpts);
          }
        } else if (r.kind === 'obj') {
          if (r.answered) App.recordAnswer(q, r.ok, a.pick || (a.tf === 'T' ? '正确' : '错误') || '', r.ok ? 'full' : 'none');
        } else if (r.kind === 'blank' && r.answered) {
          const blanks = a.blanks || {};
          const ansText = (q.blankLabels || []).filter(n => String(blanks[n] || '').trim())
            .map(n => '第 ' + n + ' 空：' + blanks[n]).join('\n');
          const recOpts = { result: r.right + '/' + r.total + ' 空' };
          if (r.ratio > 0) recOpts.wrong = false;
          App.recordAnswer(q, r.ratio === 1, ansText, r.ratio === 1 ? 'full' : r.ratio > 0 ? 'part' : 'none', recOpts);
        }
      }));
    }
    saveSession(s);
    App.paperState.pid = s.pid;
    App.route = { name: 'paper', param: null };
    App.render();
  }

  function judge(p, q, s) {
    const a = s.answers[q.id] || {};
    if (q.type === '判断' && q.answer) {
      const ok = !!a.tf && ((q.answer === '正确') === (a.tf === 'T'));
      return { kind: 'obj', ok: ok, answered: !!a.tf };
    }
    if (q.type === '选择' && q.correct) {
      const pick = (a.pick || '').split('').sort().join('');
      const ref = q.correct.replace(/[、,，\s]/g, '').split('').sort().join('');
      return { kind: 'obj', ok: !!pick && pick === ref, answered: !!pick };
    }
    if ((q.type === '填空' || q.type === '程序填空') && q.answer) {
      const ls = (q.blankLabels && q.blankLabels.length) ? q.blankLabels : [];
      const pairs = App.parseBlankAnswers(q);
      const blanks = a.blanks || {};
      if (!pairs.length) {
        // 无逐空参考（blankAnswers 缺失且答案无编号格式）：各空拼接后整体三态比对
        const joined = ls.map(n => blanks[n] || '').filter(Boolean).join('；');
        if (!joined) return { kind: 'self', auto: true };
        return { kind: 'self', joined: joined };
      }
      const items = ls.length ? ls.map(n => ({ n: n, v: (pairs.find(x => String(x.n) === String(n)) || {}).v || '' })) : pairs;
      const answered = items.some(bp => blanks[bp.n]);
      if (!answered) return { kind: 'self', auto: true };
      let right = 0;
      items.forEach(bp => {
        if (App.blankOk(blanks[bp.n], bp.v)) right++;
      });
      const ratio = items.length ? right / items.length : 0;
      return { kind: 'blank', ratio, right, total: items.length, answered: true };
    }
    return { kind: 'self' };
  }

  /* 结果页渲染主体：session（交卷后）与历次记录快照共用 */
  function renderResultBody(v, p, s, opts) {
    const readOnly = !!(opts && opts.readOnly);
    const rec = opts && opts.record;
    const list = paperQs(p);
    let obj = 0, self = 0, max = 0, right = 0, objN = 0, blankS = 0, blankMax = 0;
    list.forEach(q => {
      const sc = scoreOf(p, q);
      const r = judge(p, q, s);
      max += sc;
      if (r.kind === 'obj') {
        objN++; if (r.ok) { obj += sc; right++; }
      } else if (r.kind === 'blank') {
        blankMax += sc;
        const got = (s.scores[q.id] !== undefined ? s.scores[q.id] : r.ratio) * sc;
        blankS += got;
        if (r.ratio === 1) right++;
      } else {
        self += (s.scores[q.id] || 0) * sc;
      }
    });
    const used = s.startedAt ? Math.max(0, Math.round(((s.submitted ? (s.submitAt || Date.now()) : Date.now()) - s.startedAt) / 60000)) : 0;

    let h = '<div class="result-hero"><div><span class="chip accent">' + esc(p.title) + '</span>' +
      (readOnly && rec ? '<span class="chip tiny">保存于 ' + esc(App.localDay(rec.at)) + ' ' + esc((rec.at || '').slice(11, 16)) + (rec.timed ? ' · 计时' : ' · 不计时') + '</span>' : '') +
      '<h1>' + Math.round(obj + blankS + self) + '<span class="small muted"> / ' + Math.round(max) + ' 分</span></h1>' +
      '<p class="small">自动判分 ' + Math.round(obj + blankS) + ' 分（判断 ' + Math.round(obj) + ' + 填空 ' + Math.round(blankS) + '） · 主观题（含自动预评）' + Math.round(self) + ' 分 · 用时约 ' + used + ' 分钟</p></div>' +
      '<div class="result-nums"><b>' + (objN || blankMax ? Math.round(right / Math.max(1, objN + (blankMax ? 1 : 0)) * 100) : 0) + '%</b><span>客观正确率</span></div></div>';

    h += '<div class="callout warn">' + (readOnly
      ? '<b>本次模考存档：</b>以下为该次交卷保存的作答快照（只读）。选择/判断自动判分；填空逐空比对；主观题显示系统比对与当时的自评分。</div>'
      : '<b>计分说明：</b>选择与判断自动判分；填空逐空按等价写法自动比对；简答/编程/综合题交卷时系统会把你的作答与参考答案自动比对，按三档预评（完全一致=满分、部分一致=半分、完全不一致=0 分），结果页可逐题覆盖自评。套卷作答同样计入做题记录与错题本。</div>');

    // 按分区逐题
    let no = 0;
    p.sections.forEach(sec => {
      h += '<h2 class="sec"><span class="num">' + esc(sec.name.split('（')[0].replace(/^\d+\s*/, '')) + '</span>' + esc(sec.name) + '</h2>';
      sec.ids.forEach(id => {
        const q = D.byQid[id]; if (!q) return;
        no++;
        const r = judge(p, q, s);
        const a = s.answers[id] || {};
        const sc = scoreOf(p, q);
        let badge;
        if (r.kind === 'obj') badge = r.ok ? '<span class="chip ok">正确</span>' : (r.answered ? '<span class="chip danger">错误 · ' + esc(q.answer) + '</span>' : '<span class="chip">未作答</span>');
        else if (r.kind === 'blank') badge = '<span class="chip ' + (r.ratio === 1 ? 'ok' : r.ratio > 0 ? 'accent' : 'danger') + '">填空 ' + r.right + ' / ' + r.total + ' 空</span>';
        else {
          const myText = (a.text && a.text.trim()) ? a.text : (r.joined || '');
          const g = myText && q.answer ? App.gradeText(myText, q.answer) : null;
          const preV = g ? (g.grade === 'full' ? 1 : g.grade === 'part' ? 0.5 : 0) : 0;
          const cur = s.scores[id] !== undefined ? s.scores[id] : preV;
          const overridden = s.scores[id] !== undefined && g && Math.abs(s.scores[id] - preV) > 0.001;
          badge = (g ? App.gradeChip(g.grade, '系统比对') : '') +
            '<span class="chip ' + (cur >= 1 ? 'ok' : cur > 0 ? 'accent' : '') + '">' + (overridden ? '自评 ' : '预评 ') + Math.round(cur * sc) + ' / ' + sc + '</span>';
        }
        h += '<div class="q-card"><div class="q-hd"><span class="no">' + no + '</span>' +
          '<span class="chip">' + esc(q.type) + '</span><span class="chip">' + Math.round(sc * 10) / 10 + ' 分</span>' + badge +
          (readOnly ? '' : '<button class="btn sm ' + (s.flags && s.flags[id] ? 'on' : '') + '" style="margin-left:auto" data-act="exam-flag" data-qid="' + id + '">' + (s.flags && s.flags[id] ? '已标记' : '标记') + '</button>') + '</div>' +
          '<div class="q-stem">' + App.md2html(q.stem) + '</div>';

        if (r.kind === 'obj') {
          h += '<div class="ans-block"><b>正确答案：</b>' + esc(q.answer) + '</div>';
        } else if (r.kind === 'blank') {
          const blanks = a.blanks || {};
          h += '<div class="blanks">' + App.parseBlankAnswers(q).map(bp => {
            const av = blanks[bp.n] || '';
            const good = (function () {
              const x = String(av).replace(/[\s\u3000]+/g, '').replace(/H$/i, '').toUpperCase();
              const y = String(bp.v).replace(/[\s\u3000]+/g, '').replace(/H$/i, '').toUpperCase();
              if (!x) return '';
              if (x === y) return 'ok';
              const an = parseInt(av, 10), bn = parseInt(bp.v, 10);
              return (!isNaN(an) && !isNaN(bn) && an === bn) ? 'ok' : 'bad';
            })();
            return '<div class="blank-item"><label>(' + bp.n + ')</label>' +
              '<input data-act="exam-blank-result" data-qid="' + id + '" data-n="' + bp.n + '" value="' + esc(av) + '" class="' + good + '"' + (readOnly ? ' readonly' : '') + '>' +
              '<span class="bans">→ ' + esc(bp.v) + '</span></div>';
          }).join('') + '</div>';
        } else {
          const myText = (a.text && a.text.trim()) ? a.text : (r.joined || '');
          h += '<div class="ans-compare"><div><div class="small muted">你的作答</div><div class="ans-block md-ans">' +
            (myText ? App.md2html(myText) : '<span class="muted">未作答</span>') + '</div></div>' +
            '<div><div class="small muted">参考答案</div><div class="ans-block md-ans">' +
            (q.answer ? App.md2html(q.answer) : '<span class="muted">资料未提供答案，按知识点自评</span>') + '</div></div></div>';
        }
        if (!readOnly && r.kind !== 'obj') {
          h += '<div class="row" style="margin-top:8px"><span class="small muted">自评得分：</span>' +
            [['0', 0], ['半分', 0.5], ['满分', 1]].map(x => '<button class="btn sm ' + ((s.scores[id] !== undefined ? s.scores[id] : (r.kind === 'blank' ? r.ratio : 0)) === x[1] ? 'on' : '') + '" data-act="paper-score" data-qid="' + id + '" data-v="' + x[1] + '">' + x[0] + '</button>').join('') +
            '<span class="small muted">' + Math.round((s.scores[id] !== undefined ? s.scores[id] : (r.kind === 'blank' ? r.ratio : 0)) * sc) + ' / ' + sc + ' 分</span></div>';
        }
        h += '</div>';
      });
    });

    if (readOnly) {
      h += '<div class="row" style="margin-top:14px"><button class="btn" data-act="paper-back">← 返回套卷列表</button>' +
        '<button class="btn" data-act="paper-again" data-pid="' + p.id + '">再考一次</button></div>';
    } else {
      h += '<div class="row" style="margin-top:14px"><button class="btn primary" data-act="paper-save">保存成绩</button>' +
        '<button class="btn" data-act="paper-again" data-pid="' + p.id + '">再考一次</button>' +
        '<button class="btn" data-act="paper-exit">返回套卷列表</button></div>';
    }
    v.innerHTML = h;
  }

  function renderResult(v) {
    const s = session(), p = D.byPaper[s.pid];
    if (!p) { renderList(v); return; }
    renderResultBody(v, p, s, { readOnly: false });
  }

  /* 历次模考记录详情：按保存的作答快照只读回放 */
  function renderRecord(v, ri) {
    const records = App.store.get().paperRecords || [];
    const rec = records[ri];
    if (!rec) { renderList(v); return; }
    const p = D.byPaper[rec.pid];
    if (!p) { renderList(v); return; }
    if (!rec.answers) {
      // 旧版本记录：只存了分数，没有作答快照
      const p2 = D.byPaper[rec.pid];
      v.innerHTML = '<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="paper-back">← 返回套卷列表</button></div>' +
        '<h1 class="page-title">' + esc(p2 ? p2.title : (rec.title || rec.pid)) + '</h1>' +
        '<div class="callout">这条记录保存于旧版本（' + esc(App.localDay(rec.at)) + '），当时未存作答详情，仅有成绩：<b>' + rec.score + ' / ' + rec.max + ' 分</b>（自动 ' + rec.objective + ' + 自评 ' + rec.self + '）。再考一次即可获得可回看的记录。</div>' +
        '<div class="row"><button class="btn primary" data-act="start-paper" data-pid="' + rec.pid + '">再考一次</button></div>';
      return;
    }
    const snap = {
      pid: rec.pid,
      answers: rec.answers || {},
      scores: rec.scores || {},
      flags: rec.flags || {},
      startedAt: rec.startedAt,
      submitAt: rec.submitAt,
      submitted: true
    };
    renderResultBody(v, p, snap, { readOnly: true, record: rec });
  }

  /* ---------------- 事件 ---------------- */
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.dataset.act;
    const s = session();

    if (act === 'open-paper') { App.go('paper', t.dataset.pid); return; }
    if (act === 'paper-record') { App.go('paper', 'r:' + t.dataset.r); return; }
    if (act === 'paper-again') { askMode(t.dataset.pid); return; }
    if (act === 'paper-exit') {
      if (s && s.submitted) { s.archived = true; saveSession(s); }
      App.paperState.pid = null; App.go('paper'); return;
    }
    if (act === 'start-paper') { askMode(t.dataset.pid); return; }
    if (act === 'mode-go') {
      const mode = ($$('input[name="pmode"]').find(x => x.checked) || {}).value || 'web';
      const timed = (($$('input[name="ptimed"]').find(x => x.checked) || {}).value || '1') === '1';
      App.closeModal();
      startPaper(t.dataset.pid, mode, timed);
      return;
    }
    if (act === 'paper-back') { App.paperState.pid = null; App.go('paper'); return; }
    if (act === 'preview-paper') {
      const p = D.byPaper[t.dataset.pid];
      const qs = paperQs(p);
      App.modal('<div class="modal-pad" style="max-height:70vh;overflow:auto"><h3>' + esc(p.title) + ' · 题目清单</h3>' +
        '<p class="small muted">共 ' + qs.length + ' 题，按卷面顺序排列。</p>' +
        qs.map((q, i) => '<div class="q-link" style="margin-bottom:4px"><span class="y">' + paperNo(p, q) + '</span><span class="t">' + esc(q.stem.replace(/```[\s\S]*?```/g, ' [程序] ').replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\s+/g, ' ').slice(0, 44)) + '</span><span class="chip tiny">' + esc(q.type) + '</span></div>').join('') +
        '<div class="row" style="margin-top:12px"><button class="btn primary" data-act="start-paper" data-pid="' + p.id + '">开始整卷</button></div></div>');
      return;
    }
    if (act === 'resume-paper') { App.go('paper', 'resume'); return; }

    if (!s) return;

    if (act === 'exam-pick') {
      const qid = t.dataset.qid, k = t.dataset.k, q = D.byQid[qid];
      if (!q) return;
      const multi = q.correct && q.correct.length > 1;
      const cur = s.answers[qid] || {};
      if (multi) {
        const arr = (cur.pick || '').split('');
        const i = arr.indexOf(k);
        if (i >= 0) arr.splice(i, 1); else arr.push(k);
        cur.pick = arr.sort().join('');
      } else cur.pick = k;
      s.answers[qid] = cur; saveSession(s);
      const wrap = t.closest('.opts');
      if (wrap) $$('.opt', wrap).forEach(b => b.classList.toggle('sel', multi ? (cur.pick || '').indexOf(b.dataset.k) >= 0 : b.dataset.k === cur.pick));
      const bar = document.querySelector('.exam-bar .pbar i');
      if (bar) {
        const answered = s.ids.filter(id => { const x = s.answers[id]; return x && (x.pick || x.tf || (x.text && x.text.trim()) || (x.blanks && Object.keys(x.blanks).some(k2 => x.blanks[k2]))); }).length;
        bar.style.width = U.pct(answered, s.ids.length) + '%';
      }
      return;
    }
    if (act === 'exam-tf') {
      const qid = t.dataset.qid;
      const cur = s.answers[qid] || {};
      cur.tf = t.dataset.v;
      s.answers[qid] = cur; saveSession(s);
      // 局部刷新按钮状态
      const wrap = t.closest('.tf');
      if (wrap) $$('.tf-btn', wrap).forEach(b => b.classList.toggle('sel', b.dataset.v === cur.tf));
      const bar = document.querySelector('.exam-bar .pbar i');
      if (bar) {
        const answered = s.ids.filter(id => {
          const a = s.answers[id]; return a && (a.tf || (a.text && a.text.trim()) || a.blanks && Object.keys(a.blanks).some(k => a.blanks[k]));
        }).length;
        bar.style.width = U.pct(answered, s.ids.length) + '%';
      }
      return;
    }
    if (act === 'paper-done') {
      const qid = t.dataset.qid;
      const cur = s.answers[qid] || {};
      cur.done = !cur.done;
      s.answers[qid] = cur; saveSession(s); App.render();
      return;
    }
    if (act === 'exam-flag') {
      s.flags = s.flags || {};
      if (s.flags[t.dataset.qid]) delete s.flags[t.dataset.qid]; else s.flags[t.dataset.qid] = 1;
      saveSession(s);
      if (App.route.name === 'paper' && s.submitted) App.render();
      return;
    }
    if (act === 'paper-prev') { s.idx = Math.max(0, s.idx - 1); saveSession(s); App.render(); return; }
    if (act === 'paper-next') { s.idx = Math.min(s.ids.length - 1, s.idx + 1); saveSession(s); App.render(); return; }
    if (act === 'paper-jump') { s.idx = +t.dataset.i; saveSession(s); App.closeModal(); App.render(); return; }
    if (act === 'paper-sheet') {
      App.modal('<div class="modal-pad"><h3>答题卡</h3><p class="small muted">绿＝已作答，圆点＝已标记，粗框＝当前题。点击跳转。剩余时间按开考时刻计算：' +
        fmt(Math.max(0, Math.round((s.deadline - Date.now()) / 1000))) + '</p>' +
        '<div class="sheet">' + s.ids.map((id, i) => {
          const a = s.answers[id] || {};
          const done = a.tf || (a.text && a.text.trim()) || (a.blanks && Object.keys(a.blanks).some(k => a.blanks[k])) || a.done;
          return '<a class="' + (i === s.idx ? 'cur' : done ? 'done' : '') + (s.flags && s.flags[id] ? ' flag' : '') + '" data-act="paper-jump" data-i="' + i + '">' + (i + 1) + '</a>';
        }).join('') + '</div></div>');
      return;
    }
    if (act === 'paper-submit') { doSubmit(false); return; }
    if (act === 'paper-score') {
      s.scores[t.dataset.qid] = +t.dataset.v; saveSession(s); App.render(); return;
    }
    if (act === 'paper-save') {
      const p = D.byPaper[s.pid];
      const list = paperQs(p);
      let obj = 0, self = 0, max = 0;
      list.forEach(q => {
        const sc = scoreOf(p, q);
        const r = judge(p, q, s);
        max += sc;
        if (r.kind === 'obj') { if (r.ok) obj += sc; }
        else if (r.kind === 'blank') { obj += (s.scores[q.id] !== undefined ? s.scores[q.id] : r.ratio) * sc; }
        else self += (s.scores[q.id] || 0) * sc;
      });
      // 快照本次作答，供「历次模考记录」点击回看（每次保存互相独立，不混淆）
      const rec = {
        pid: s.pid, title: p.title, at: new Date().toISOString(),
        score: Math.round(obj + self), max: Math.round(max), objective: Math.round(obj), self: Math.round(self),
        answers: JSON.parse(JSON.stringify(s.answers || {})),
        scores: JSON.parse(JSON.stringify(s.scores || {})),
        flags: JSON.parse(JSON.stringify(s.flags || {})),
        startedAt: s.startedAt, submitAt: s.submitAt,
        mode: s.mode || 'web', timed: !!s.timed
      };
      App.store.get().paperRecords.push(rec);
      App.store.get().paperSession = null;
      App.store.save();
      App.toast('成绩已保存');
      App.go('paper');
      return;
    }
  });

  /* 输入事件 */
  document.addEventListener('input', U.debounce(function (e) {
    const t = e.target;
    if (!t.dataset) return;
    const s = session();
    if (t.dataset.act === 'exam-input' && s && !s.submitted) {
      const qid = t.dataset.qid;
      s.answers[qid] = Object.assign({}, s.answers[qid], { text: t.value });
      saveSession(s);
      const bar = document.querySelector('.exam-bar .pbar i');
      if (bar) {
        const answered = s.ids.filter(id => {
          const a = s.answers[id]; return a && (a.tf || (a.text && a.text.trim()));
        }).length;
        bar.style.width = U.pct(answered, s.ids.length) + '%';
      }
    }
    if (t.dataset.act === 'exam-blank' && s && !s.submitted) {
      const qid = t.dataset.qid, n = t.dataset.n;
      const cur = s.answers[qid] = s.answers[qid] || {};
      cur.blanks = cur.blanks || {};
      cur.blanks[n] = t.value;
      saveSession(s);
    }
    if (t.dataset.act === 'exam-blank-result' && s && s.submitted) {
      const qid = t.dataset.qid, n = t.dataset.n;
      const cur = s.answers[qid] = s.answers[qid] || {};
      cur.blanks = cur.blanks || {};
      cur.blanks[n] = t.value;
      saveSession(s);
    }
  }, 300));

  /* 结果页接管渲染 */
  const origRender = App.render;
  App.render = function () {
    const s = session();
    if (App.route.name === 'paper' && s && s.submitted && !s.archived && !App.route.param) {
      if (s.paperDef && !D.byPaper[s.pid]) D.byPaper[s.pid] = s.paperDef;
      const v = $('#view');
      $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.route === 'paper'));
      $('#crumb').innerHTML = '<b>真题套卷</b><span class="sep">/</span>成绩与自评';
      renderResult(v);
      App.updateBadges();
      $('#rail').classList.remove('open');
      return;
    }
    return origRender.apply(this, arguments);
  };
})();
