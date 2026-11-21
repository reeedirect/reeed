/* ============ v9 Supabase 云同步：跨设备进度自动同步 ============
   表：quiz_progress（单行 id=1，data 列存全量进度 JSON（jsonb），created_at 列存毫秒时间戳）
   策略：打开拉取比对（新者胜）· 任何进度变化即时写本地并 3 秒防抖推云端 · 90 秒轮询云端更新 */
(function () {
  const App = window.App, $ = App.util.$;
  const SB_URL = 'https://rsscxxofnooveshigbop.supabase.co';
  const SB_KEY = 'sb_publishable_zPUdPXf2FfoW2aWFc9qqjA_YEAaabNg';
  const TABLE = 'quiz_progress', ROW = 1;
  const H = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY };
  let st = 'init';           // init | ok | syncing | off | err
  let timer = null, pushing = false, pending = false, lastOk = 0;

  function pill(html, cls) {
    const el = $('#syncPill');
    if (el) { el.innerHTML = html; el.className = 'sync-pill ' + (cls || ''); }
  }
  function fmt(t) {
    if (!t) return '—';
    const d = new Date(t);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function setSt(txt, cls, t) {
    st = cls;
    if (cls === 'ok') lastOk = t || 0;
    pill('<i></i>' + txt, cls);
  }
  function okTxt(t) { setSt('已云端同步', 'ok', t); }
  function writeLocal(s) {
    s.syncedAt = Date.now();
    try { localStorage.setItem(App.store.key(), JSON.stringify(s)); } catch (e) { }
    return s.syncedAt;
  }

  /* 进度变化挂钩（store.save 唯一写入口触发）：本地时间戳 + 3 秒防抖推云端 */
  App._onProgressSaved = function () {
    writeLocal(App.store.get());
    pushSoon();
  };

  async function pushNow() {
    if (pushing) { pending = true; return; }
    pushing = true;
    setSt('同步中…', 'syncing');
    const s = App.store.get();
    const at = writeLocal(s);
    try {
      const res = await fetch(SB_URL + '/rest/v1/' + TABLE + '?on_conflict=id', {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, H),
        body: JSON.stringify({ id: ROW, data: s, created_at: at })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      okTxt(at);
    } catch (e) {
      setSt('同步失败，稍后自动重试', 'err');
      console.warn('[sync] push 失败：', e);
      setTimeout(() => { if (!pushing) pushNow(); }, 10000);
    } finally {
      pushing = false;
      if (pending) { pending = false; pushSoon(800); }
    }
  }
  function pushSoon(ms) {
    clearTimeout(timer);
    timer = setTimeout(pushNow, ms === undefined ? 3000 : ms);
  }

  /* 打开拉取：比对 updated_at，保留最新一份 */
  async function pull() {
    setSt('正在拉取云端进度…', 'syncing');
    try {
      const res = await fetch(SB_URL + '/rest/v1/' + TABLE + '?id=eq.' + ROW + '&select=data,created_at', { headers: H });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const rows = await res.json();
      const localAt = App.store.get().syncedAt || 0;
      if (rows && rows.length) {
        const cloudAt = Number(rows[0].created_at) || 0;
        let data = rows[0].data;
        if (typeof data === 'string') { try { data = JSON.parse(data); } catch (e) { data = null; } }
        if (data && cloudAt > localAt) {
          data.syncedAt = cloudAt;
          try { localStorage.setItem(App.store.key(), JSON.stringify(data)); } catch (e) { }
          App.store.reload();
          if (App.render) App.render();
          setSt('已拉取云端进度', 'ok', cloudAt);
        } else if (localAt > cloudAt) {
          setSt('本地进度较新，推送中…', 'syncing');
          pushNow();
        } else {
          okTxt(Math.max(cloudAt, localAt));
        }
      } else {
        const s = App.store.get();
        const has = localAt || Object.keys(s.attempts || {}).length || Object.keys(s.mastery || {}).length || Object.keys(s.wrong || {}).length;
        if (has) { setSt('首次上传本机进度…', 'syncing'); pushNow(); }
        else okTxt(0);
      }
    } catch (e) {
      setSt('离线，仅本地保存', 'off');
      console.warn('[sync] pull 失败：', e);
    }
  }

  /* 90 秒轮询：其他设备的云端更新自动拉取 */
  setInterval(async () => {
    if (pushing || (window.navigator && navigator.onLine === false)) return;
    try {
      const res = await fetch(SB_URL + '/rest/v1/' + TABLE + '?id=eq.' + ROW + '&select=created_at', { headers: H });
      if (!res.ok) return;
      const rows = await res.json();
      const cloudAt = rows && rows.length ? Number(rows[0].created_at) || 0 : 0;
      const localAt = App.store.get().syncedAt || 0;
      if (cloudAt > localAt) pull();
    } catch (e) { }
  }, 90000);

  /* 右下角状态 pill：位于时间线 FAB 上方，点击打开同步管理 */
  function initPill() {
    if ($('#syncPill')) return;
    const b = document.createElement('button');
    b.id = 'syncPill'; b.type = 'button'; b.className = 'sync-pill';
    b.setAttribute('data-act', 'sync-menu');
    b.title = '云端同步状态（点击管理：立即同步 / 导出备份 / 清空学习记录）';
    b.innerHTML = '<i></i>同步初始化…';
    document.body.appendChild(b);
  }
  function menu() {
    const s = App.store.get();
    const stTxt = { ok: '已云端同步', syncing: '同步中…', off: '离线，仅本地保存', err: '同步失败，稍后重试' }[st] || st;
    App.modal('<div class="modal-pad"><h3>云端同步 · Supabase</h3>' +
      '<p class="small muted">做题进度自动保存在本机，停止操作 3 秒后同步至云端（表 quiz_progress）；打开页面或每 90 秒自动检查其他设备的更新，保留最新一份。任何一题的作答都会即时保存。</p>' +
      '<div class="sync-info">' +
      '<div><span>上次云端同步</span><b>' + fmt(s.syncedAt) + '</b></div>' +
      '<div><span>本机记录</span><b>做题 ' + Object.keys(s.attempts || {}).length + ' 题 · 错题 ' + Object.keys(s.wrong || {}).length + ' · 模考成绩 ' + (s.paperRecords || []).length + ' 次</b></div>' +
      '<div><span>当前状态</span><b>' + stTxt + '</b></div>' +
      '</div>' +
      '<div class="row" style="margin-top:14px"><button class="btn primary" data-act="sync-now">立即同步</button>' +
      '<button class="btn" data-act="export">导出备份文件</button>' +
      '<button class="btn" data-act="import">导入备份</button></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" data-act="reset-all" style="color:var(--danger);border-color:#e6b6b0">清空学习记录…</button>' +
      '<span class="small muted">清空后本机与云端进度一并重置，不可恢复</span></div></div>');
  }

  App.syncNow = function () { setSt('手动同步中…', 'syncing'); pushNow(); };
  App.initSync = function () { initPill(); pull(); };

  /* 点击分发挂载（与主分发器并存） */
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.dataset.act;
    if (act === 'sync-menu') { menu(); return; }
    if (act === 'sync-now') { App.closeModal(); App.syncNow(); return; }
  });

  App.initSync();
})();
