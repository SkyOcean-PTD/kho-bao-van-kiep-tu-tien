(function () {
  'use strict';
  const MOD_ID = 'bang_tu_tien_pham';
  const MOD_NAME = 'Kho Bảo Vạn Kiếp · All-in-One';
  const MOD_VER = '3.4.0';
  const TARGET_GAME_VER = '0.3.6d';
  const TARGET_API_VER = 1;
  const CFG_KEY = 'mod:' + MOD_ID + ':sys_cfg';
  const FAV_KEY = 'mod:' + MOD_ID + ':favs';
  const POS_KEY = 'mod:' + MOD_ID + ':fab_pos';
  const DEFAULT_UPDATE_URL = 'https://raw.githubusercontent.com/phungtiendat28-arch/kho-bao-van-kiep-tu-tien/main/version.json';

  const ELEMENTS = [
    { id: 'all', label: 'Tất cả', color: '#94a3b8' },
    { id: 'kim', label: 'Kim', color: '#facc15' },
    { id: 'moc', label: 'Mộc', color: '#4ade80' },
    { id: 'thuy', label: 'Thủy', color: '#38bdf8' },
    { id: 'hoa', label: 'Hỏa', color: '#f87171' },
    { id: 'tho', label: 'Thổ', color: '#d97706' },
    { id: 'loi', label: 'Lôi', color: '#c084fc' },
    { id: 'bang', label: 'Băng', color: '#7dd3fc' },
    { id: 'phong', label: 'Phong', color: '#2dd4bf' },
    { id: 'am', label: 'Ám', color: '#a78bfa' },
    { id: 'vo_sac', label: 'Vô sắc', color: '#cbd5e1' }
  ];

  const GRADES = [
    { val: 1, label: 'Phàm (1)' },
    { val: 2, label: 'Hoàng (2)' },
    { val: 3, label: 'Huyền (3)' },
    { val: 4, label: 'Địa (4)' },
    { val: 5, label: 'Thiên (5)' },
    { val: 6, label: 'Tiên (6)' },
    { val: 7, label: 'Thần (7)' },
    { val: 8, label: 'Nghịch Thiên (8)' }
  ];

  const TYPE_LABELS = {
    all: 'Tất cả loại',
    cong_phap: 'Công pháp',
    phap_khi: 'Pháp khí / Bảo',
    dan_duoc: 'Đan dược',
    phu_luc: 'Phù lục',
    tran_ban: 'Trận bàn',
    di_hoa: 'Dị hỏa',
    don_phuong: 'Đan / Đồ phương',
    linh_duoc: 'Linh dược',
    yeu_tai: 'Yêu tài',
    nguyen_lieu: 'Nguyên liệu',
    trung: 'Trứng linh thú',
    phuong_tien: 'Phương tiện',
    tru_vat: 'Trữ vật',
    dung_cu: 'Dụng cụ luyện chế',
    tran_van: 'Trận văn',
    linh_qua: 'Linh quả',
    dac_san: 'Đặc sản',
    nhiem_vu: 'Vật nhiệm vụ',
    khac: 'Khác'
  };

  const ITEM_TYPES = [
    { id: 'all', label: 'Tất cả loại' },
    { id: 'cong_phap', label: 'Công pháp' },
    { id: 'phap_khi', label: 'Pháp khí / Bảo' },
    { id: 'dan_duoc', label: 'Đan dược' },
    { id: 'phu_luc', label: 'Phù lục' },
    { id: 'tran_ban', label: 'Trận bàn' },
    { id: 'di_hoa', label: 'Dị hỏa' },
    { id: 'don_phuong', label: 'Đan / Đồ phương' },
    { id: 'linh_duoc', label: 'Linh dược' },
    { id: 'yeu_tai', label: 'Yêu tài' },
    { id: 'nguyen_lieu', label: 'Nguyên liệu' },
    { id: 'trung', label: 'Trứng linh thú' }
  ];

  const FAM_KINDS = [
    { id: 'all', label: 'Tất cả nhóm' },
    { id: 'linh_thu', label: 'Linh thú' },
    { id: 'trung', label: 'Trùng' },
    { id: 'hon', label: 'Hồn' },
    { id: 'thi', label: 'Thi' }
  ];

  const REALM_LABELS = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần'];
  const GRADE_NAMES = ['', 'Phàm', 'Hoàng', 'Huyền', 'Địa', 'Thiên', 'Tiên', 'Thần', 'Nghịch Thiên'];
  const STAGE_LABELS = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ', 'Đại viên mãn'];
  const ROOT_GRADES = [
    { id: 'thien', label: 'Thiên linh căn' },
    { id: 'bien_di', label: 'Biến dị linh căn' },
    { id: 'song', label: 'Song linh căn' },
    { id: 'tap', label: 'Tạp linh căn' }
  ];
  const DEFAULT_PHYSIQUES = [
    { id: 'the_chat.hoang_co', label: 'Hoang Cổ thánh thể' },
    { id: 'the_chat.kiem_cot', label: 'Kiếm cốt' },
    { id: 'the_chat.canh_kim', label: 'Canh Kim thể' },
    { id: 'the_chat.thu_tam', label: 'Thú Tâm thể' },
    { id: 'the_chat.pham_the', label: 'Phàm thể' }
  ];

  let TT_REF = null;
  const SYS_ERRORS = [];
  let LAST_API_REPORT = null;
  let UPDATE_INFO = { status: 'idle', msg: 'Chưa kiểm tra', remote: null };
  let UNDO_SNAPSHOT = null;

  function loadFavs() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) { return new Set(); }
  }
  const FAV_SET = loadFavs();
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...FAV_SET])); } catch (_) {}
  }
  function toggleFav(id) {
    if (FAV_SET.has(id)) FAV_SET.delete(id);
    else FAV_SET.add(id);
    saveFavs();
  }

  function deepClone(obj) {
    try { return JSON.parse(JSON.stringify(obj)); } catch (_) { return null; }
  }

  function saveUndoSnapshot(nv, meta, label) {
    if (!nv) return;
    UNDO_SNAPSHOT = {
      label: label || 'thao tác trước',
      time: new Date().toLocaleTimeString('vi-VN'),
      diemLuanHoi: meta ? meta.diemLuanHoi : undefined,
      nvData: deepClone({
        tuiDo: nv.tuiDo,
        familiars: nv.familiars,
        chiSo: nv.chiSo,
        kinhMach: nv.kinhMach,
        linhThach: nv.linhThach,
        congHien: nv.congHien,
        tuVi: nv.tuVi,
        lichLuyen: nv.lichLuyen,
        thoNguyenThem: nv.thoNguyenThem,
        oTuiThem: nv.oTuiThem,
        thuongThe: nv.thuongThe,
        fireToxin: nv.fireToxin,
        intentPoints: nv.intentPoints,
        mainIntent: nv.mainIntent,
        chosenIntent: nv.chosenIntent,
        nghe: nv.nghe,
        donPhuong: nv.donPhuong,
        fire: nv.fire,
        phamChat: nv.phamChat,
        kimDan: nv.kimDan,
        canhGioi: nv.canhGioi,
        tieuCanhGioi: nv.tieuCanhGioi,
        tuoi: nv.tuoi,
        lifespanLost: nv.lifespanLost,
        linhCan: nv.linhCan,
        theChat: nv.theChat
      })
    };
  }

  function performUndo(nv, meta) {
    if (!UNDO_SNAPSHOT || !UNDO_SNAPSHOT.nvData || !nv) {
      showToast('Không có thao tác nào để hoàn tác.');
      return false;
    }
    const d = deepClone(UNDO_SNAPSHOT.nvData);
    if (!d) return false;
    Object.keys(d).forEach((k) => {
      if (d[k] !== undefined) nv[k] = d[k];
    });
    if (meta && UNDO_SNAPSHOT.diemLuanHoi !== undefined) {
      meta.diemLuanHoi = UNDO_SNAPSHOT.diemLuanHoi;
    }
    const lbl = UNDO_SNAPSHOT.label;
    UNDO_SNAPSHOT = null;
    showToast(`↩ Đã hoàn tác: ${lbl}!`);
    return true;
  }

  function getOwnedQty(nv, id) {
    if (!nv || !nv.tuiDo) return 0;
    return (Number(nv.tuiDo[id]) || 0) + (Number(nv.tuiDo[id + '~top']) || 0);
  }

  function removeSingleItem(nv, id, qty) {
    if (!nv || !nv.tuiDo) return false;
    const keys = [id, id + '~top'];
    let rem = qty === Infinity ? Infinity : Math.max(1, Math.floor(Number(qty) || 1));
    let removed = false;
    for (const k of keys) {
      const cur = Number(nv.tuiDo[k]) || 0;
      if (cur <= 0) continue;
      if (rem === Infinity || cur <= rem) {
        if (rem !== Infinity) rem -= cur;
        delete nv.tuiDo[k];
        removed = true;
      } else {
        nv.tuiDo[k] = cur - rem;
        rem = 0;
        removed = true;
      }
      if (rem === 0) break;
    }
    return removed;
  }

  function getItemDesc(it) {
    if (!it) return '';
    const d = it.moTa || it.mota || it.desc || it.description || '';
    return String(d).replace(/\s+/g, ' ').trim();
  }

  function loadSysCfg() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        updateUrl: typeof parsed.updateUrl === 'string' ? parsed.updateUrl : DEFAULT_UPDATE_URL,
        autoCheck: parsed.autoCheck !== false,
        lastCheck: Number(parsed.lastCheck) || 0,
        hotkey: typeof parsed.hotkey === 'string' ? parsed.hotkey : 'F8'
      };
    } catch (e) {
      return { updateUrl: DEFAULT_UPDATE_URL, autoCheck: true, lastCheck: 0, hotkey: 'F8' };
    }
  }

  function saveSysCfg(cfg) {
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  const HOTKEY_OPTIONS = [
    { id: 'F8', label: 'F8 (Mặc định)' },
    { id: 'F9', label: 'F9' },
    { id: 'Alt+K', label: 'Alt + K' },
    { id: 'Backquote', label: 'Phím ~ / `' },
    { id: 'none', label: 'Tắt phím tắt' }
  ];

  function getHotkeyLabel(hk) {
    const found = HOTKEY_OPTIONS.find((o) => o.id === hk);
    return found ? found.label.replace(' (Mặc định)', '') : (hk || 'F8');
  }

  function matchHotkey(e, hk) {
    if (!hk || hk === 'none') return false;
    if (hk === 'Alt+K') {
      return e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'k' || e.key === 'K');
    }
    if (e.ctrlKey || e.altKey || e.metaKey) return false;
    if (hk === 'Backquote') return e.code === 'Backquote' || e.key === '`' || e.key === '~';
    return e.key === hk;
  }

  function logSysError(where, err) {
    const msg = (err && (err.stack || err.message)) ? String(err.message || err) : String(err);
    SYS_ERRORS.unshift({ time: new Date().toLocaleTimeString('vi-VN'), where, msg });
    if (SYS_ERRORS.length > 20) SYS_ERRORS.pop();
    updateFabBadge();
  }

  function cmpVer(a, b) {
    const pa = String(a || '0').split('.').map((x) => parseInt(x, 10) || 0);
    const pb = String(b || '0').split('.').map((x) => parseInt(x, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const da = pa[i] || 0;
      const db = pb[i] || 0;
      if (da !== db) return da > db ? 1 : -1;
    }
    return 0;
  }

  // ===== KIỂM TRA CẤU TRÚC API GAME =====
  function checkGameApi(tt) {
    const t = tt || TT_REF;
    const gameVer = String((t && (t.gameVersion || t.version)) || '?');
    const apiVer = t && t.apiVersion != null ? Number(t.apiVersion) : null;
    const checks = [];
    const errors = [];
    const warnings = [];

    function addCheck(name, ok, detail, critical) {
      checks.push({ name, ok, detail, critical });
      if (!ok) {
        if (critical) errors.push(`${name}: ${detail}`);
        else warnings.push(`${name}: ${detail}`);
      }
    }

    addCheck('Đối tượng tt', !!t, t ? 'OK' : 'Không nhận được đối tượng API game (tt)', true);
    addCheck('Phiên bản game', true, `Hiện tại: ${gameVer} (Mốc kiểm thử: ${TARGET_GAME_VER})`, false);
    if (apiVer !== null) {
      addCheck('apiVersion', apiVer === TARGET_API_VER, `Hiện tại: ${apiVer} (Mod viết cho ${TARGET_API_VER})`, apiVer !== TARGET_API_VER);
    }

    const hasState = !!(t && typeof t.state === 'function');
    addCheck('tt.state()', hasState, hasState ? 'OK' : 'Hàm tt.state() bị đổi tên hoặc đã xóa', true);

    const hasReadCtx = !!(t && t.game && typeof t.game.readCtx === 'function');
    addCheck('tt.game.readCtx()', hasReadCtx, hasReadCtx ? 'OK' : 'Hàm tt.game.readCtx() bị đổi tên hoặc đã xóa', true);

    let st = null;
    if (hasState) {
      try { st = t.state(); } catch (e) { addCheck('Gọi tt.state()', false, e.message, true); }
    }

    let ctx = null;
    if (hasReadCtx) {
      try { ctx = t.game.readCtx(); } catch (e) { addCheck('Gọi tt.game.readCtx()', false, e.message, true); }
    }

    if (ctx) {
      const hasItems = !!(ctx.content && ctx.content.items && typeof ctx.content.items.forEach === 'function');
      const hasEnemies = !!(ctx.content && ctx.content.enemies && typeof ctx.content.enemies.forEach === 'function');
      addCheck('content.items', hasItems, hasItems ? `OK (${ctx.content.items.size || '?'} mục)` : 'Không đọc được danh sách vật phẩm content.items', true);
      addCheck('content.enemies', hasEnemies, hasEnemies ? `OK (${ctx.content.enemies.size || '?'} mục)` : 'Không đọc được danh sách sinh vật content.enemies', false);
    } else if (hasReadCtx) {
      addCheck('Dữ liệu kiếp (readCtx)', true, 'Chưa vào kiếp chơi (sẽ kiểm tra thêm khi vào kiếp)', false);
    }

    const nv = st && st.run && st.run.nhanVat;
    if (nv) {
      addCheck('nhanVat.tuiDo', !!(nv.tuiDo && typeof nv.tuiDo === 'object'), nv.tuiDo ? 'OK' : 'Cấu trúc túi đồ tuiDo đã thay đổi', true);
      addCheck('nhanVat.familiars', Array.isArray(nv.familiars), Array.isArray(nv.familiars) ? 'OK' : 'Cấu trúc chuồng linh thú familiars đã thay đổi', false);
      addCheck('nhanVat.chiSo', !!(nv.chiSo && typeof nv.chiSo === 'object'), nv.chiSo ? 'OK' : 'Cấu trúc chỉ số chiSo đã thay đổi', false);
    }

    const status = errors.length > 0 ? 'error' : 'ok';
    LAST_API_REPORT = {
      status,
      gameVer,
      apiVer,
      checkedAt: new Date().toLocaleTimeString('vi-VN'),
      checks,
      errors,
      warnings
    };
    updateFabBadge();
    return LAST_API_REPORT;
  }

  function buildDiagnosticText() {
    const rep = LAST_API_REPORT || checkGameApi(TT_REF);
    const lines = [
      `=== BÁO LỖI API · ${MOD_NAME} v${MOD_VER} ===`,
      `Game: ${rep.gameVer} (Mod viết cho ${TARGET_GAME_VER}) · apiVersion: ${rep.apiVer}`,
      `Trạng thái: ${rep.status.toUpperCase()} · Lúc: ${rep.checkedAt}`,
      `--- Kết quả kiểm tra ---`,
      ...rep.checks.map((c) => `${c.ok ? '[OK]' : (c.critical ? '[LỖI]' : '[CẢNH BÁO]')} ${c.name}: ${c.detail}`),
    ];
    if (SYS_ERRORS.length) {
      lines.push('--- Lỗi chạy thực tế ---');
      SYS_ERRORS.slice(0, 8).forEach((e) => lines.push(`[${e.time}] (${e.where}) ${e.msg}`));
    }
    return lines.join('\n');
  }

  // ===== TỰ ĐỘNG CẬP NHẬT MOD (INDEXEDDB tu-tien-mods) =====
  function openIdb(name) {
    return new Promise((resolve, reject) => {
      const rq = indexedDB.open(name);
      let created = false;
      rq.onupgradeneeded = () => {
        created = true;
        try { rq.transaction.abort(); } catch (e) {}
      };
      rq.onsuccess = () => {
        if (created) {
          rq.result.close();
          reject(new Error('Không tìm thấy kho mod của game (tu-tien-mods).'));
        } else {
          resolve(rq.result);
        }
      };
      rq.onerror = () => reject(rq.error || new Error('Không mở được IndexedDB ' + name));
    });
  }

  function idbTx(db, storeName, mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const req = fn(tx.objectStore(storeName));
      tx.oncomplete = () => resolve(req && req.result);
      tx.onerror = () => reject(tx.error || new Error('Lỗi ghi IndexedDB'));
      tx.onabort = () => reject(tx.error || new Error('Giao dịch IndexedDB bị hủy'));
    });
  }

  async function checkModUpdate(silent) {
    const cfg = loadSysCfg();
    const url = (cfg.updateUrl || '').trim();
    if (!url) {
      UPDATE_INFO = { status: 'no_url', msg: 'Chưa cấu hình Link cập nhật (version.json).', remote: null };
      if (!silent) showToast('⚙ Hãy nhập Link file version.json ở tab Hệ Thống để bật tự cập nhật.');
      updateFabBadge();
      return UPDATE_INFO;
    }
    UPDATE_INFO = { status: 'checking', msg: 'Đang kiểm tra bản mới...', remote: null };
    try {
      const sep = url.includes('?') ? '&' : '?';
      const resp = await fetch(url + sep + '_t=' + Date.now(), { cache: 'no-store' });
      if (!resp.ok) throw new Error('Máy chủ trả mã lỗi HTTP ' + resp.status);
      const data = await resp.json();
      if (!data || !data.version || !data.jsUrl) {
        throw new Error('File version.json thiếu trường "version" hoặc "jsUrl".');
      }
      cfg.lastCheck = Date.now();
      saveSysCfg(cfg);

      if (cmpVer(data.version, MOD_VER) > 0) {
        UPDATE_INFO = {
          status: 'available',
          msg: `Có bản mới v${data.version} (hiện tại v${MOD_VER})`,
          remote: data
        };
        if (!silent) showToast(`⬆ Có bản mới v${data.version}! Vào tab ⚙ Hệ Thống để cài ngay.`);
      } else {
        UPDATE_INFO = {
          status: 'latest',
          msg: `Đang ở bản mới nhất (v${MOD_VER}).`,
          remote: data
        };
        if (!silent) showToast(`✓ Bạn đang dùng bản mới nhất (v${MOD_VER}).`);
      }
    } catch (e) {
      UPDATE_INFO = { status: 'error', msg: 'Lỗi kiểm tra cập nhật: ' + (e.message || e), remote: null };
      logSysError('checkModUpdate', e);
      if (!silent) showToast('❌ Không kiểm tra được bản mới: ' + (e.message || e));
    }
    updateFabBadge();
    return UPDATE_INFO;
  }

  async function installModUpdate() {
    if (!UPDATE_INFO.remote || !UPDATE_INFO.remote.jsUrl) {
      showToast('Chưa có thông tin bản mới để cài.');
      return false;
    }
    const remote = UPDATE_INFO.remote;
    try {
      showToast(`⏳ Đang tải bản v${remote.version}...`);
      const sep = remote.jsUrl.includes('?') ? '&' : '?';
      const jsResp = await fetch(remote.jsUrl + sep + '_t=' + Date.now(), { cache: 'no-store' });
      if (!jsResp.ok) throw new Error('Không tải được file JS (HTTP ' + jsResp.status + ')');
      const newJsText = await jsResp.text();

      // Kiểm tra cú pháp JS trước khi ghi đè để tránh làm hỏng mod
      try {
        new Function(newJsText);
      } catch (syntaxErr) {
        throw new Error('File JS tải về bị lỗi cú pháp: ' + syntaxErr.message);
      }

      let newYamlText = '';
      if (remote.yamlUrl) {
        try {
          const ySep = remote.yamlUrl.includes('?') ? '&' : '?';
          const yResp = await fetch(remote.yamlUrl + ySep + '_t=' + Date.now(), { cache: 'no-store' });
          if (yResp.ok) newYamlText = await yResp.text();
        } catch (_) {}
      }

      const db = await openIdb('tu-tien-mods');
      try {
        if (!db.objectStoreNames.contains('mods')) {
          throw new Error('Kho mod không có bảng "mods".');
        }
        const cur = await idbTx(db, 'mods', 'readonly', (s) => s.get(MOD_ID));
        if (!cur) {
          throw new Error('Mod chưa nằm trong kho IndexedDB (nếu bạn chép tay vào thư mục mods thì cần tải file mới về chép đè).');
        }

        const enc = new TextEncoder();
        const rec = Object.assign({}, cur, {
          id: MOD_ID,
          version: remote.version,
          updatedAt: Date.now()
        });

        if (cur.files && typeof cur.files === 'object') {
          const nextFiles = Object.assign({}, cur.files);
          nextFiles['main.js'] = enc.encode(newJsText).buffer;
          if (newYamlText) nextFiles['mod.yaml'] = enc.encode(newYamlText).buffer;
          rec.files = nextFiles;
        } else {
          rec.code = newJsText;
        }

        await idbTx(db, 'mods', 'readwrite', (s) => s.put(rec));
      } finally {
        db.close();
      }

      try {
        navigator.serviceWorker && navigator.serviceWorker.controller &&
          navigator.serviceWorker.controller.postMessage({ type: 'mod-changed', id: MOD_ID });
      } catch (_) {}

      UPDATE_INFO = { status: 'installed', msg: `Đã cài v${remote.version}! Tải lại game để áp dụng.`, remote };
      updateFabBadge();
      if (confirm(`✅ Đã cài đặt thành công bản v${remote.version}!\n\nBấm OK để tải lại game ngay và dùng bản mới.`)) {
        location.reload();
      }
      return true;
    } catch (e) {
      logSysError('installModUpdate', e);
      alert('❌ Không thể tự cập nhật: ' + (e.message || e) + '\n\nBạn có thể tải bản mới thủ công và cài đè trong Cài đặt → Mods.');
      return false;
    }
  }

  function updateFabBadge() {
    const btn = document.getElementById('btn-kho-bao-van-kiep');
    if (!btn) return;
    const hasErr = (LAST_API_REPORT && LAST_API_REPORT.status === 'error') || SYS_ERRORS.length > 0;
    const hasWarn = LAST_API_REPORT && LAST_API_REPORT.status === 'warn';
    const hasUpd = UPDATE_INFO && UPDATE_INFO.status === 'available';

    if (hasErr) {
      btn.textContent = '🎁 Kho Bảo · 🔴 Lỗi API';
      btn.style.borderColor = '#f87171';
      btn.style.background = 'linear-gradient(135deg, #7f1d1d, #991b1b)';
    } else if (hasUpd) {
      btn.textContent = `🎁 Kho Bảo · ⬆ v${UPDATE_INFO.remote.version}`;
      btn.style.borderColor = '#4ade80';
      btn.style.background = 'linear-gradient(135deg, #14532d, #15803d)';
    } else {
      btn.textContent = '🎁 Kho Bảo Vạn Kiếp';
      btn.style.borderColor = '#7dd3fc';
      btn.style.background = 'linear-gradient(135deg, #0c4a6e, #0369a1)';
    }
  }
  const UI_STATE = {
    tab: 'all_items', // 'all_items' | 'items' | 'familiars'
    // Tab 1: All items
    allType: 'all',
    allGrade: 'all', // 'all' | '6+' | '1'..'8'
    allSearch: '',
    allQty: 1,
    allMode: 'add',
    allQuality: '',
    allLimit: 100,
    // Tab 2: Element filter
    itemElems: new Set(['bang']),
    minGrade: 6,
    maxGrade: 8,
    itemType: 'all',
    itemSearch: '',
    itemQty: 1,
    itemMode: 'add',
    itemQuality: '',
    // Tab 3: Familiars
    famElems: new Set(['bang']),
    famKind: 'all',
    famMinRealm: 4,
    famSearch: '',
    famTargetRealm: 5,
    famTargetStage: 3,
    famAptitude: 4,
    famQty: 1,
    // Tab 5: Kinh mạch & Nghề & Build
    kmTargetElem: 'bang',
    craftTier: 4,
    // v3.3.0 filters & subviews
    allOwnedOnly: false,
    allFavOnly: false,
    itemOwnedOnly: false,
    itemFavOnly: false,
    famView: 'catalog', // 'catalog' | 'owned'
    // v3.4.0 NPC tab
    npcSearch: '',
    npcLimit: 80
  };

  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function getContext() {
    const st = TT_REF && typeof TT_REF.state === 'function' ? TT_REF.state() : null;
    const meta = st && st.meta;
    const run = st && st.run;
    const nv = run && run.nhanVat;
    const ctx = TT_REF && TT_REF.game && typeof TT_REF.game.readCtx === 'function' ? TT_REF.game.readCtx() : null;
    return { meta, run, nv, ctx };
  }

  function getObjElements(obj) {
    const res = [];
    if (!obj) return res;
    if (typeof obj.he === 'string' && obj.he) res.push(obj.he);
    else if (Array.isArray(obj.he)) obj.he.forEach((h) => { if (h) res.push(String(h)); });
    if (typeof obj.element === 'string' && obj.element && !res.includes(obj.element)) res.push(obj.element);
    if (typeof obj.nguyenTo === 'string' && obj.nguyenTo && !res.includes(obj.nguyenTo)) res.push(obj.nguyenTo);
    if (res.length === 0) res.push('vo_sac');
    return res;
  }

  function matchElements(obj, selectedSet) {
    if (selectedSet.has('all') || selectedSet.size === 0) return true;
    const elems = getObjElements(obj);
    for (const e of elems) {
      if (selectedSet.has(e)) return true;
    }
    if (Array.isArray(obj.tags)) {
      for (const t of obj.tags) {
        if (selectedSet.has(t)) return true;
      }
    }
    return false;
  }

  function getItemCategory(id, it) {
    const loai = String((it && it.loai) || '').trim();
    if (/trung/.test(loai) || String(id || '').includes('trung_')) return 'trung';
    return loai || 'khac';
  }

  function matchItemType(id, it, selectedType) {
    if (selectedType === 'all') return true;
    const cat = getItemCategory(id, it);
    return cat === selectedType || String((it && it.loai) || '') === selectedType;
  }

  function getAllItemCategories(ctx) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const counts = { all: 0 };
    if (!itemsMap) return [{ id: 'all', label: 'Tất cả (0)', count: 0 }];
    itemsMap.forEach((it, id) => {
      if (!id || !it) return;
      counts.all++;
      const cat = getItemCategory(id, it);
      counts[cat] = (counts[cat] || 0) + 1;
    });
    const order = [
      'all', 'cong_phap', 'phap_khi', 'dan_duoc', 'phu_luc', 'tran_ban',
      'di_hoa', 'don_phuong', 'linh_duoc', 'yeu_tai', 'nguyen_lieu', 'trung',
      'phuong_tien', 'tru_vat', 'dung_cu', 'tran_van', 'linh_qua'
    ];
    const keys = Object.keys(counts);
    keys.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return counts[b] - counts[a];
    });
    return keys.map((k) => ({
      id: k,
      label: (TYPE_LABELS[k] || k) + ' (' + counts[k] + ')',
      count: counts[k]
    }));
  }

  function getAllFilteredItems(ctx, nv) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return [];
    const q = normText(UI_STATE.allSearch.trim());
    const list = [];
    itemsMap.forEach((it, id) => {
      if (!id || !it) return;
      if (UI_STATE.allFavOnly && !FAV_SET.has(id)) return;
      if (UI_STATE.allOwnedOnly && getOwnedQty(nv, id) <= 0) return;
      const p = Number(it.pham) || 1;
      if (UI_STATE.allGrade === '6+') {
        if (p < 6) return;
      } else if (UI_STATE.allGrade !== 'all') {
        if (p !== Number(UI_STATE.allGrade)) return;
      }
      if (!matchItemType(id, it, UI_STATE.allType)) return;
      const ten = String(it.ten || id);
      if (q && !normText(ten).includes(q) && !normText(id).includes(q)) return;
      list.push({ id, it, ten, pham: p, cat: getItemCategory(id, it), elems: getObjElements(it), fav: FAV_SET.has(id) });
    });
    list.sort((a, b) => (b.fav - a.fav) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    return list;
  }

  function detectFamKind(id, en) {
    const loai = String(en.loai || en.kind || en.nhom || '');
    if (/trung|co|insect/.test(loai)) return 'trung';
    if (/hon|quy|ghost/.test(loai)) return 'hon';
    if (/thi|corpse/.test(loai)) return 'thi';
    if (/yeu|thu|linh_thu|beast/.test(loai) || en.coTheThuPhuc || en.tameable) return 'linh_thu';
    return '';
  }

  function getFilteredItems(ctx, nv) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return [];
    const q = normText(UI_STATE.itemSearch.trim());
    const list = [];
    itemsMap.forEach((it, id) => {
      if (!id || !it) return;
      if (UI_STATE.itemFavOnly && !FAV_SET.has(id)) return;
      if (UI_STATE.itemOwnedOnly && getOwnedQty(nv, id) <= 0) return;
      const p = Number(it.pham) || 1;
      if (p < UI_STATE.minGrade || p > UI_STATE.maxGrade) return;
      if (!matchElements(it, UI_STATE.itemElems)) return;
      if (!matchItemType(id, it, UI_STATE.itemType)) return;
      const ten = String(it.ten || id);
      if (q && !normText(ten).includes(q) && !normText(id).includes(q)) return;
      list.push({ id, it, ten, pham: p, elems: getObjElements(it), fav: FAV_SET.has(id) });
    });
    list.sort((a, b) => (b.fav - a.fav) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    return list;
  }

  function getFilteredFamiliars(ctx) {
    const enemiesMap = ctx && ctx.content && ctx.content.enemies;
    if (!enemiesMap) return [];
    const q = normText(UI_STATE.famSearch.trim());
    const list = [];
    enemiesMap.forEach((en, id) => {
      if (!id || !en) return;
      const kind = detectFamKind(id, en);
      if (!kind) return;
      if (UI_STATE.famKind !== 'all' && kind !== UI_STATE.famKind) return;
      const cg = Number(en.canhGioi ?? en.realm ?? en.bac ?? 0);
      if (cg < UI_STATE.famMinRealm) return;
      if (!matchElements(en, UI_STATE.famElems)) return;
      const ten = String(en.ten || id);
      if (q && !normText(ten).includes(q) && !normText(id).includes(q)) return;
      list.push({ id, en, ten, kind, cg, elems: getObjElements(en) });
    });
    list.sort((a, b) => b.cg - a.cg || a.ten.localeCompare(b.ten, 'vi'));
    return list;
  }

  function addSingleItem(nv, id, qty, mode, qualitySuffix) {
    const finalId = qualitySuffix && !id.includes('~') ? (id + qualitySuffix) : id;
    const cur = Number(nv.tuiDo[finalId]) || 0;
    const n = Math.max(1, Math.floor(Number(qty) || 1));
    if (mode === 'min') {
      if (cur < n) {
        nv.tuiDo[finalId] = n;
        return true;
      }
      return false;
    } else {
      nv.tuiDo[finalId] = cur + n;
      return true;
    }
  }

  function addSingleFamiliar(nv, item, qty) {
    if (!Array.isArray(nv.familiars)) nv.familiars = [];
    const n = Math.max(1, Math.min(20, Math.floor(Number(qty) || 1)));
    const en = item.en;
    const rawSkills = Array.isArray(en.chieu) ? en.chieu : (Array.isArray(en.skills) ? en.skills : []);
    const skills = rawSkills.slice(0, 3);
    const elem = item.elems[0] || 'vo_sac';

    for (let i = 0; i < n; i++) {
      const fam = {
        id: 'fam_' + Math.random().toString(36).slice(2, 8),
        kind: item.kind,
        template: item.id,
        realm: UI_STATE.famTargetRealm,
        stage: UI_STATE.famTargetStage,
        exp: 0,
        aptitude: UI_STATE.famAptitude,
        element: elem,
        skills: skills.slice(),
        traits: ['nguyen_to', 'ho_chu'],
        skillSlots: Math.max(3, skills.length),
        traitSlots: 3,
        bond: 100,
        temper: 'hien',
        passives: [
          { id: 'might', tier: 4 },
          { id: 'agile', tier: 4 },
          { id: 'resolve', tier: 4 }
        ]
      };
      if (item.kind === 'trung') fam.swarm = 100;
      nv.familiars.push(fam);
    }
    return n;
  }

  function showToast(msg) {
    let t = document.getElementById('kbvk-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'kbvk-toast';
      Object.assign(t.style, {
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: '100002',
        background: '#0f172a',
        color: '#e0f2fe',
        border: '1px solid #38bdf8',
        borderRadius: '10px',
        padding: '10px 18px',
        fontSize: '13px',
        fontWeight: '600',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        transition: 'opacity 0.25s'
      });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2800);
  }

  function injectStyles() {
    if (document.getElementById('kbvk-styles')) return;
    const style = document.createElement('style');
    style.id = 'kbvk-styles';
    style.textContent = `
      #kbvk-overlay {
        position: fixed; inset: 0; z-index: 100000;
        background: rgba(2, 6, 23, 0.72);
        display: flex; align-items: center; justify-content: center;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      }
      #kbvk-modal {
        width: min(720px, 95vw); max-height: 90vh;
        background: #0f172a; color: #e2e8f0;
        border: 1px solid #334155; border-radius: 14px;
        display: flex; flex-direction: column; overflow: hidden;
        box-shadow: 0 20px 50px rgba(0,0,0,0.65);
      }
      .kbvk-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 12px 16px; background: #1e293b; border-bottom: 1px solid #334155;
      }
      .kbvk-title { font-weight: 700; font-size: 15px; color: #7dd3fc; }
      .kbvk-close {
        background: transparent; border: none; color: #94a3b8;
        font-size: 18px; cursor: pointer; padding: 2px 8px; border-radius: 6px;
      }
      .kbvk-close:hover { background: #334155; color: #fff; }
      .kbvk-tabs { display: flex; gap: 6px; padding: 10px 16px 0; background: #0f172a; }
      .kbvk-tab {
        flex: 1; padding: 8px 6px; border: 1px solid #334155; border-bottom: none;
        border-radius: 8px 8px 0 0; background: #1e293b; color: #94a3b8;
        cursor: pointer; font-weight: 600; font-size: 12.5px;
      }
      .kbvk-tab.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
      .kbvk-body { padding: 12px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
      .kbvk-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .kbvk-label { font-size: 12px; color: #94a3b8; min-width: 70px; font-weight: 600; }
      .kbvk-chips { display: flex; flex-wrap: wrap; gap: 5px; flex: 1; max-height: 92px; overflow-y: auto; }
      .kbvk-chip {
        padding: 4px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600;
        border: 1px solid #334155; background: #1e293b; color: #cbd5e1; cursor: pointer;
      }
      .kbvk-chip.active { background: #0369a1; border-color: #7dd3fc; color: #fff; }
      .kbvk-select, .kbvk-input {
        background: #1e293b; color: #f1f5f9; border: 1px solid #334155;
        border-radius: 7px; padding: 5px 9px; font-size: 12.5px;
      }
      .kbvk-input[type="number"] { width: 74px; text-align: center; }
      .kbvk-qbtn {
        background: #1e293b; color: #7dd3fc; border: 1px solid #334155;
        border-radius: 6px; padding: 4px 8px; font-size: 12px; cursor: pointer; font-weight: 600;
      }
      .kbvk-qbtn:hover { background: #334155; }
      .kbvk-list {
        border: 1px solid #334155; border-radius: 8px; background: #020617;
        max-height: 260px; overflow-y: auto; padding: 4px;
      }
      .kbvk-item {
        display: flex; align-items: center; justify-content: space-between;
        padding: 6px 8px; border-bottom: 1px solid #1e293b; font-size: 12.5px; gap: 8px;
      }
      .kbvk-item:last-child { border-bottom: none; }
      .kbvk-item-meta { font-size: 11px; color: #94a3b8; }
      .kbvk-add-one {
        background: #0369a1; color: #fff; border: none; border-radius: 6px;
        padding: 4px 10px; font-size: 11.5px; font-weight: 600; cursor: pointer; white-space: nowrap;
      }
      .kbvk-add-one:hover { background: #0284c7; }
      .kbvk-more-btn {
        width: 100%; margin-top: 4px; padding: 6px; border: 1px dashed #334155;
        background: #0f172a; color: #7dd3fc; border-radius: 6px; cursor: pointer; font-size: 12px;
      }
      .kbvk-more-btn:hover { background: #1e293b; }
      .kbvk-footer {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 12px 16px; background: #1e293b; border-top: 1px solid #334155;
      }
      .kbvk-btn-primary {
        background: linear-gradient(135deg, #0284c7, #0369a1);
        color: #fff; border: 1px solid #7dd3fc; border-radius: 8px;
        padding: 8px 16px; font-size: 13px; font-weight: 700; cursor: pointer;
      }
      .kbvk-btn-primary:hover { filter: brightness(1.12); }
      .kbvk-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
      .kbvk-note { font-size: 11.5px; color: #94a3b8; }
      .kbvk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 8px; }
      .kbvk-card {
        background: #020617; border: 1px solid #334155; border-radius: 8px;
        padding: 8px 10px; display: flex; flex-direction: column; gap: 5px;
      }
      .kbvk-card-title { font-size: 12px; color: #94a3b8; font-weight: 600; display: flex; justify-content: space-between; }
      .kbvk-card-row { display: flex; gap: 5px; align-items: center; }
      .kbvk-card-row input { flex: 1; min-width: 0; }
      .kbvk-sec-title { font-size: 12.5px; font-weight: 700; color: #7dd3fc; margin-top: 4px; }
      .kbvk-banner {
        padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.45;
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
      }
      .kbvk-banner.err { background: #450a0a; border: 1px solid #ef4444; color: #fecaca; }
      .kbvk-banner.warn { background: #422006; border: 1px solid #eab308; color: #fef08a; }
      .kbvk-banner.ok { background: #052e16; border: 1px solid #22c55e; color: #bbf7d0; }
      .kbvk-pre {
        background: #020617; border: 1px solid #334155; border-radius: 8px;
        padding: 8px 10px; font-size: 11.5px; font-family: ui-monospace, Consolas, monospace;
        white-space: pre-wrap; color: #cbd5e1; max-height: 170px; overflow-y: auto;
      }
      .kbvk-item-desc {
        font-size: 11px; color: #64748b; margin-top: 2px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 470px;
      }
      .kbvk-item-actions { display: flex; gap: 4px; align-items: center; flex-shrink: 0; }
      .kbvk-star {
        background: transparent; border: none; cursor: pointer; font-size: 14px;
        padding: 0 4px; color: #64748b; line-height: 1;
      }
      .kbvk-star.on { color: #facc15; }
      .kbvk-btn-del {
        background: #7f1d1d; color: #fecaca; border: none; border-radius: 6px;
        padding: 4px 7px; font-size: 11.5px; font-weight: 600; cursor: pointer;
      }
      .kbvk-btn-del:hover { background: #991b1b; }
      .kbvk-btn-undo {
        background: #78350f; color: #fef3c7; border: 1px solid #f59e0b; border-radius: 7px;
        padding: 4px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .kbvk-btn-undo:hover { background: #92400e; }
    `;
    document.head.appendChild(style);
  }

  function closeModal() {
    const ov = document.getElementById('kbvk-overlay');
    if (ov) ov.remove();
  }

  function renderModal() {
    injectStyles();
    closeModal();

    const apiRep = checkGameApi(TT_REF);
    const { meta, run, nv, ctx } = getContext();
    if ((!nv || !nv.tuiDo || !ctx) && UI_STATE.tab !== 'system') {
      if (apiRep.status === 'error') {
        UI_STATE.tab = 'system';
      } else {
        alert('Hãy vào kiếp chơi trước rồi mở Kho Bảo Vạn Kiếp nhé!');
        return;
      }
    }

    const overlay = document.createElement('div');
    overlay.id = 'kbvk-overlay';
    overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };

    const modal = document.createElement('div');
    modal.id = 'kbvk-modal';

    // Header
    const header = document.createElement('div');
    header.className = 'kbvk-header';
    header.innerHTML = `<div class="kbvk-title">🎁 ${MOD_NAME} (v${MOD_VER})</div>`;
    const hdrRight = document.createElement('div');
    hdrRight.style.cssText = 'display:flex;align-items:center;gap:8px;';
    if (UNDO_SNAPSHOT) {
      const btnUndo = document.createElement('button');
      btnUndo.className = 'kbvk-btn-undo';
      btnUndo.title = `Hoàn tác "${UNDO_SNAPSHOT.label}" (${UNDO_SNAPSHOT.time})`;
      btnUndo.textContent = '↩ Hoàn tác';
      btnUndo.onclick = () => {
        if (performUndo(nv, meta)) renderModal();
      };
      hdrRight.appendChild(btnUndo);
    }
    const closeBtn = document.createElement('button');
    closeBtn.className = 'kbvk-close';
    closeBtn.textContent = '✕';
    closeBtn.title = 'Đóng (Esc hoặc ' + getHotkeyLabel(loadSysCfg().hotkey) + ')';
    closeBtn.onclick = closeModal;
    hdrRight.appendChild(closeBtn);
    header.appendChild(hdrRight);
    modal.appendChild(header);

    // Tabs
    const tabs = document.createElement('div');
    tabs.className = 'kbvk-tabs';
    [
      { id: 'all_items', label: '📦 Tất Cả Đồ' },
      { id: 'items', label: '❄️ Lọc Hệ' },
      { id: 'familiars', label: '🐾 Linh Thú' },
      { id: 'stats', label: '⚡ Nhân Vật' },
      { id: 'tu_luyen', label: '🌀 Kinh Mạch & Build' },
      { id: 'npc', label: '🤝 NPC' },
      { id: 'system', label: '⚙ Hệ Thống' }
    ].forEach((t) => {
      const b = document.createElement('button');
      b.className = 'kbvk-tab' + (UI_STATE.tab === t.id ? ' active' : '');
      b.textContent = t.label;
      b.onclick = () => { UI_STATE.tab = t.id; renderModal(); };
      tabs.appendChild(b);
    });
    modal.appendChild(tabs);

    const body = document.createElement('div');
    body.className = 'kbvk-body';

    if (apiRep && apiRep.status === 'error' && UI_STATE.tab !== 'system') {
      const ban = document.createElement('div');
      ban.className = 'kbvk-banner err';
      ban.innerHTML = `<div><b>🔴 Phát hiện game đổi cấu trúc API!</b> ${apiRep.errors[0]}</div>`;
      const bView = document.createElement('button');
      bView.className = 'kbvk-add-one';
      bView.textContent = 'Xem chi tiết';
      bView.onclick = () => { UI_STATE.tab = 'system'; renderModal(); };
      ban.appendChild(bView);
      body.appendChild(ban);
    } else if (UPDATE_INFO && UPDATE_INFO.status === 'available' && UI_STATE.tab !== 'system') {
      const ban = document.createElement('div');
      ban.className = 'kbvk-banner ok';
      ban.innerHTML = `<div><b>⬆ Có bản cập nhật mới v${UPDATE_INFO.remote.version}!</b> ${UPDATE_INFO.remote.changelog || ''}</div>`;
      const bUpd = document.createElement('button');
      bUpd.className = 'kbvk-add-one';
      bUpd.textContent = 'Cập nhật ngay';
      bUpd.onclick = () => { UI_STATE.tab = 'system'; renderModal(); };
      ban.appendChild(bUpd);
      body.appendChild(ban);
    }

    const footer = document.createElement('div');
    footer.className = 'kbvk-footer';

    if (UI_STATE.tab === 'all_items') {
      // 1. Dynamic category chips (every item type in game)
      const cats = getAllItemCategories(ctx);
      const rowCat = document.createElement('div');
      rowCat.className = 'kbvk-row';
      rowCat.innerHTML = '<div class="kbvk-label">Loại đồ:</div>';
      const chips = document.createElement('div');
      chips.className = 'kbvk-chips';
      cats.forEach((cat) => {
        const c = document.createElement('button');
        c.className = 'kbvk-chip' + (UI_STATE.allType === cat.id ? ' active' : '');
        c.textContent = cat.label;
        c.onclick = () => {
          UI_STATE.allType = cat.id;
          UI_STATE.allLimit = 100;
          renderModal();
        };
        chips.appendChild(c);
      });
      rowCat.appendChild(chips);
      body.appendChild(rowCat);

      // 2. Search + Grade filter
      const rowTop = document.createElement('div');
      rowTop.className = 'kbvk-row';
      rowTop.innerHTML = '<div class="kbvk-label">Tìm nhanh:</div>';

      const inpSearch = document.createElement('input');
      inpSearch.type = 'text';
      inpSearch.className = 'kbvk-input';
      inpSearch.style.flex = '1';
      inpSearch.placeholder = 'Gõ tên món (có dấu hoặc không dấu, vd: truc co, bang phach, di hoa)...';
      inpSearch.value = UI_STATE.allSearch;

      const selGrade = document.createElement('select');
      selGrade.className = 'kbvk-select';
      [
        { v: 'all', t: 'Tất cả phẩm' },
        { v: '6+', t: 'Tiên phẩm trở lên (6+)' },
        ...GRADES.map((g) => ({ v: String(g.val), t: g.label }))
      ].forEach((g) => {
        const o = document.createElement('option');
        o.value = g.v; o.textContent = g.t;
        if (g.v === UI_STATE.allGrade) o.selected = true;
        selGrade.appendChild(o);
      });
      selGrade.onchange = () => {
        UI_STATE.allGrade = selGrade.value;
        UI_STATE.allLimit = 100;
        refreshAllList();
      };

      const btnOwnedOnly = document.createElement('button');
      btnOwnedOnly.className = 'kbvk-chip' + (UI_STATE.allOwnedOnly ? ' active' : '');
      btnOwnedOnly.textContent = '🎒 Đang có';
      btnOwnedOnly.onclick = () => { UI_STATE.allOwnedOnly = !UI_STATE.allOwnedOnly; UI_STATE.allLimit = 100; renderModal(); };

      const btnFavOnly = document.createElement('button');
      btnFavOnly.className = 'kbvk-chip' + (UI_STATE.allFavOnly ? ' active' : '');
      btnFavOnly.textContent = '⭐ Yêu thích';
      btnFavOnly.onclick = () => { UI_STATE.allFavOnly = !UI_STATE.allFavOnly; UI_STATE.allLimit = 100; renderModal(); };

      rowTop.append(inpSearch, selGrade, btnOwnedOnly, btnFavOnly);
      body.appendChild(rowTop);

      // 3. Quantity, Mode, Quality
      const rowQty = document.createElement('div');
      rowQty.className = 'kbvk-row';
      rowQty.innerHTML = '<div class="kbvk-label">Số lượng:</div>';

      const inpQty = document.createElement('input');
      inpQty.type = 'number'; inpQty.min = '1'; inpQty.max = '99999';
      inpQty.className = 'kbvk-input';
      inpQty.value = UI_STATE.allQty;
      inpQty.onchange = () => { UI_STATE.allQty = Math.max(1, Number(inpQty.value) || 1); };
      rowQty.appendChild(inpQty);

      [1, 10, 50, 99].forEach((n) => {
        const qb = document.createElement('button');
        qb.className = 'kbvk-qbtn';
        qb.textContent = '×' + n;
        qb.onclick = () => { UI_STATE.allQty = n; inpQty.value = n; };
        rowQty.appendChild(qb);
      });

      const selMode = document.createElement('select');
      selMode.className = 'kbvk-select';
      [
        { v: 'add', t: 'Cộng thêm vào túi' },
        { v: 'min', t: 'Đặt tối thiểu bằng SL' }
      ].forEach((m) => {
        const o = document.createElement('option');
        o.value = m.v; o.textContent = m.t;
        if (m.v === UI_STATE.allMode) o.selected = true;
        selMode.appendChild(o);
      });
      selMode.onchange = () => { UI_STATE.allMode = selMode.value; };

      const selQual = document.createElement('select');
      selQual.className = 'kbvk-select';
      [
        { v: '', t: 'Hạng gốc' },
        { v: '~top', t: 'Hạng Thượng (~top)' }
      ].forEach((q) => {
        const o = document.createElement('option');
        o.value = q.v; o.textContent = q.t;
        if (q.v === UI_STATE.allQuality) o.selected = true;
        selQual.appendChild(o);
      });
      selQual.onchange = () => { UI_STATE.allQuality = selQual.value; };

      rowQty.append(selMode, selQual);
      body.appendChild(rowQty);

      // 4. List
      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list';
      const countNote = document.createElement('div');
      countNote.className = 'kbvk-note';
      const btnAddAll = document.createElement('button');
      btnAddAll.className = 'kbvk-btn-primary';

      function refreshAllList() {
        const items = getAllFilteredItems(ctx, nv);
        listBox.innerHTML = '';
        if (items.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy vật phẩm nào.</div>';
        } else {
          items.slice(0, UI_STATE.allLimit).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            left.style.minWidth = '0';
            const gName = GRADE_NAMES[entry.pham] || ('Phẩm ' + entry.pham);
            const tName = TYPE_LABELS[entry.cat] || entry.cat;
            const curQty = getOwnedQty(nv, entry.id);
            const desc = getItemDesc(entry.it);
            if (desc) row.title = desc;
            left.innerHTML = `<div><b>${entry.ten}</b> <span class="kbvk-item-meta">· ${tName} · ${gName} · hệ ${entry.elems.join('/')} · có: ${curQty}</span></div>`
              + (desc ? `<div class="kbvk-item-desc">${desc}</div>` : '');

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';

            const btnStar = document.createElement('button');
            btnStar.className = 'kbvk-star' + (FAV_SET.has(entry.id) ? ' on' : '');
            btnStar.textContent = FAV_SET.has(entry.id) ? '★' : '☆';
            btnStar.title = 'Ghim yêu thích';
            btnStar.onclick = () => { toggleFav(entry.id); refreshAllList(); };
            acts.appendChild(btnStar);

            if (curQty > 0) {
              const btnSub = document.createElement('button');
              btnSub.className = 'kbvk-qbtn';
              btnSub.textContent = '-';
              btnSub.title = 'Giảm bớt theo số lượng đang chọn';
              btnSub.onclick = () => {
                const qn = Math.max(1, Number(inpQty.value) || 1);
                removeSingleItem(nv, entry.id, qn);
                showToast(`Đã trừ ${entry.ten} (-${qn})`);
                refreshAllList();
              };
              const btnDel = document.createElement('button');
              btnDel.className = 'kbvk-btn-del';
              btnDel.textContent = '🗑';
              btnDel.title = 'Xóa sạch món này khỏi túi';
              btnDel.onclick = () => {
                removeSingleItem(nv, entry.id, Infinity);
                showToast(`🗑 Đã xóa ${entry.ten} khỏi túi!`);
                refreshAllList();
              };
              acts.append(btnSub, btnDel);
            }

            const btnOne = document.createElement('button');
            btnOne.className = 'kbvk-add-one';
            btnOne.textContent = '+ Thêm';
            btnOne.onclick = () => {
              const qn = Math.max(1, Number(inpQty.value) || 1);
              addSingleItem(nv, entry.id, qn, UI_STATE.allMode, UI_STATE.allQuality);
              showToast(`Đã thêm ${entry.ten} (×${qn})`);
              refreshAllList();
            };
            acts.appendChild(btnOne);

            row.append(left, acts);
            listBox.appendChild(row);
          });
          if (items.length > UI_STATE.allLimit) {
            const moreBtn = document.createElement('button');
            moreBtn.className = 'kbvk-more-btn';
            moreBtn.textContent = `▾ Xem thêm 100 món (đang hiện ${UI_STATE.allLimit}/${items.length})`;
            moreBtn.onclick = () => {
              UI_STATE.allLimit += 100;
              refreshAllList();
            };
            listBox.appendChild(moreBtn);
          }
        }
        countNote.textContent = `Tìm thấy ${items.length} vật phẩm · Nhớ bấm Lưu tiến trình sau khi thêm.`;
        btnAddAll.textContent = `🎁 Thêm tất cả (${items.length} món)`;
        btnAddAll.disabled = items.length === 0;
        btnAddAll.onclick = () => {
          if (items.length > 100 && !confirm(`Bạn chắc chắn muốn thêm toàn bộ ${items.length} loại vật phẩm đang lọc vào túi đồ không?`)) {
            return;
          }
          saveUndoSnapshot(nv, meta, `Thêm ${items.length} món`);
          const qn = Math.max(1, Number(inpQty.value) || 1);
          let added = 0;
          items.forEach((entry) => {
            if (addSingleItem(nv, entry.id, qn, UI_STATE.allMode, UI_STATE.allQuality)) added++;
          });
          showToast(`✅ Đã thêm ${added} loại vật phẩm (×${qn}) vào túi đồ!`);
          renderModal();
        };
      }

      inpSearch.oninput = () => {
        UI_STATE.allSearch = inpSearch.value;
        UI_STATE.allLimit = 100;
        refreshAllList();
      };
      body.appendChild(listBox);
      footer.append(countNote, btnAddAll);
      refreshAllList();
    } else if (UI_STATE.tab === 'items') {
      // 1. Element chips
      const rowElem = document.createElement('div');
      rowElem.className = 'kbvk-row';
      rowElem.innerHTML = '<div class="kbvk-label">Hệ:</div>';
      const chips = document.createElement('div');
      chips.className = 'kbvk-chips';
      ELEMENTS.forEach((el) => {
        const c = document.createElement('button');
        c.className = 'kbvk-chip' + (UI_STATE.itemElems.has(el.id) ? ' active' : '');
        c.textContent = el.label;
        c.onclick = () => {
          if (el.id === 'all') {
            UI_STATE.itemElems = new Set(['all']);
          } else {
            UI_STATE.itemElems.delete('all');
            if (UI_STATE.itemElems.has(el.id)) UI_STATE.itemElems.delete(el.id);
            else UI_STATE.itemElems.add(el.id);
            if (UI_STATE.itemElems.size === 0) UI_STATE.itemElems.add('all');
          }
          renderModal();
        };
        chips.appendChild(c);
      });
      rowElem.appendChild(chips);
      body.appendChild(rowElem);

      // 2. Grade & Type
      const rowFilter = document.createElement('div');
      rowFilter.className = 'kbvk-row';
      rowFilter.innerHTML = '<div class="kbvk-label">Phẩm & Loại:</div>';

      const selMin = document.createElement('select');
      selMin.className = 'kbvk-select';
      GRADES.forEach((g) => {
        const opt = document.createElement('option');
        opt.value = g.val; opt.textContent = 'Từ ' + g.label;
        if (g.val === UI_STATE.minGrade) opt.selected = true;
        selMin.appendChild(opt);
      });
      selMin.onchange = () => {
        UI_STATE.minGrade = Number(selMin.value);
        if (UI_STATE.maxGrade < UI_STATE.minGrade) UI_STATE.maxGrade = UI_STATE.minGrade;
        renderModal();
      };

      const selMax = document.createElement('select');
      selMax.className = 'kbvk-select';
      GRADES.forEach((g) => {
        const opt = document.createElement('option');
        opt.value = g.val; opt.textContent = 'Đến ' + g.label;
        if (g.val === UI_STATE.maxGrade) opt.selected = true;
        selMax.appendChild(opt);
      });
      selMax.onchange = () => {
        UI_STATE.maxGrade = Number(selMax.value);
        if (UI_STATE.minGrade > UI_STATE.maxGrade) UI_STATE.minGrade = UI_STATE.maxGrade;
        renderModal();
      };

      const selType = document.createElement('select');
      selType.className = 'kbvk-select';
      ITEM_TYPES.forEach((t) => {
        const opt = document.createElement('option');
        opt.value = t.id; opt.textContent = t.label;
        if (t.id === UI_STATE.itemType) opt.selected = true;
        selType.appendChild(opt);
      });
      selType.onchange = () => { UI_STATE.itemType = selType.value; renderModal(); };

      rowFilter.append(selMin, selMax, selType);
      body.appendChild(rowFilter);

      // 3. Quantity, Mode, Quality
      const rowQty = document.createElement('div');
      rowQty.className = 'kbvk-row';
      rowQty.innerHTML = '<div class="kbvk-label">Số lượng:</div>';

      const inpQty = document.createElement('input');
      inpQty.type = 'number'; inpQty.min = '1'; inpQty.max = '99999';
      inpQty.className = 'kbvk-input';
      inpQty.value = UI_STATE.itemQty;
      inpQty.onchange = () => { UI_STATE.itemQty = Math.max(1, Number(inpQty.value) || 1); };

      rowQty.appendChild(inpQty);
      [1, 10, 50, 99].forEach((n) => {
        const qb = document.createElement('button');
        qb.className = 'kbvk-qbtn';
        qb.textContent = '×' + n;
        qb.onclick = () => { UI_STATE.itemQty = n; inpQty.value = n; };
        rowQty.appendChild(qb);
      });

      const selMode = document.createElement('select');
      selMode.className = 'kbvk-select';
      [
        { v: 'add', t: 'Cộng thêm vào túi' },
        { v: 'min', t: 'Đặt tối thiểu bằng SL' }
      ].forEach((m) => {
        const o = document.createElement('option');
        o.value = m.v; o.textContent = m.t;
        if (m.v === UI_STATE.itemMode) o.selected = true;
        selMode.appendChild(o);
      });
      selMode.onchange = () => { UI_STATE.itemMode = selMode.value; };

      const selQual = document.createElement('select');
      selQual.className = 'kbvk-select';
      [
        { v: '', t: 'Hạng gốc' },
        { v: '~top', t: 'Hạng Thượng (~top)' }
      ].forEach((q) => {
        const o = document.createElement('option');
        o.value = q.v; o.textContent = q.t;
        if (q.v === UI_STATE.itemQuality) o.selected = true;
        selQual.appendChild(o);
      });
      selQual.onchange = () => { UI_STATE.itemQuality = selQual.value; };

      rowQty.append(selMode, selQual);
      body.appendChild(rowQty);

      // 4. Search
      const rowSearch = document.createElement('div');
      rowSearch.className = 'kbvk-row';
      rowSearch.innerHTML = '<div class="kbvk-label">Tìm tên:</div>';
      const inpSearch = document.createElement('input');
      inpSearch.type = 'text'; inpSearch.className = 'kbvk-input';
      inpSearch.style.flex = '1';
      inpSearch.placeholder = 'Gõ tên món hoặc ID (có dấu hoặc không dấu)...';
      inpSearch.value = UI_STATE.itemSearch;
      const btnIOwned = document.createElement('button');
      btnIOwned.className = 'kbvk-chip' + (UI_STATE.itemOwnedOnly ? ' active' : '');
      btnIOwned.textContent = '🎒 Đang có';
      btnIOwned.onclick = () => { UI_STATE.itemOwnedOnly = !UI_STATE.itemOwnedOnly; renderModal(); };

      const btnIFav = document.createElement('button');
      btnIFav.className = 'kbvk-chip' + (UI_STATE.itemFavOnly ? ' active' : '');
      btnIFav.textContent = '⭐ Yêu thích';
      btnIFav.onclick = () => { UI_STATE.itemFavOnly = !UI_STATE.itemFavOnly; renderModal(); };

      rowSearch.append(inpSearch, btnIOwned, btnIFav);
      body.appendChild(rowSearch);

      // 5. Preview list
      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list';
      const countNote = document.createElement('div');
      countNote.className = 'kbvk-note';
      const btnAddAll = document.createElement('button');
      btnAddAll.className = 'kbvk-btn-primary';

      function refreshItemList() {
        const items = getFilteredItems(ctx, nv);
        listBox.innerHTML = '';
        if (items.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có vật phẩm nào khớp bộ lọc.</div>';
        } else {
          items.slice(0, 120).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            left.style.minWidth = '0';
            const gName = GRADE_NAMES[entry.pham] || ('Phẩm ' + entry.pham);
            const curQty = getOwnedQty(nv, entry.id);
            const desc = getItemDesc(entry.it);
            if (desc) row.title = desc;
            left.innerHTML = `<div><b>${entry.ten}</b> <span class="kbvk-item-meta">· ${gName} · hệ ${entry.elems.join('/')} · có: ${curQty}</span></div>`
              + (desc ? `<div class="kbvk-item-desc">${desc}</div>` : '');

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';

            const btnStar = document.createElement('button');
            btnStar.className = 'kbvk-star' + (FAV_SET.has(entry.id) ? ' on' : '');
            btnStar.textContent = FAV_SET.has(entry.id) ? '★' : '☆';
            btnStar.title = 'Ghim yêu thích';
            btnStar.onclick = () => { toggleFav(entry.id); refreshItemList(); };
            acts.appendChild(btnStar);

            if (curQty > 0) {
              const btnSub = document.createElement('button');
              btnSub.className = 'kbvk-qbtn';
              btnSub.textContent = '-';
              btnSub.onclick = () => {
                const qn = Math.max(1, Number(inpQty.value) || 1);
                removeSingleItem(nv, entry.id, qn);
                showToast(`Đã trừ ${entry.ten} (-${qn})`);
                refreshItemList();
              };
              const btnDel = document.createElement('button');
              btnDel.className = 'kbvk-btn-del';
              btnDel.textContent = '🗑';
              btnDel.onclick = () => {
                removeSingleItem(nv, entry.id, Infinity);
                showToast(`🗑 Đã xóa ${entry.ten} khỏi túi!`);
                refreshItemList();
              };
              acts.append(btnSub, btnDel);
            }

            const btnOne = document.createElement('button');
            btnOne.className = 'kbvk-add-one';
            btnOne.textContent = '+ Thêm';
            btnOne.onclick = () => {
              const qn = Math.max(1, Number(inpQty.value) || 1);
              addSingleItem(nv, entry.id, qn, UI_STATE.itemMode, UI_STATE.itemQuality);
              showToast(`Đã thêm ${entry.ten} (×${qn})`);
              refreshItemList();
            };
            acts.appendChild(btnOne);

            row.append(left, acts);
            listBox.appendChild(row);
          });
          if (items.length > 120) {
            const more = document.createElement('div');
            more.style.cssText = 'padding:6px;text-align:center;color:#94a3b8;font-size:11.5px;';
            more.textContent = `... và còn ${items.length - 120} món nữa (bấm Thêm tất cả sẽ thêm đủ ${items.length} món).`;
            listBox.appendChild(more);
          }
        }
        countNote.textContent = `Tìm thấy ${items.length} vật phẩm · Nhớ bấm Lưu tiến trình sau khi thêm.`;
        btnAddAll.textContent = `🎁 Thêm tất cả (${items.length} món)`;
        btnAddAll.disabled = items.length === 0;
        btnAddAll.onclick = () => {
          saveUndoSnapshot(nv, meta, `Thêm ${items.length} món theo hệ`);
          const qn = Math.max(1, Number(inpQty.value) || 1);
          let added = 0;
          items.forEach((entry) => {
            if (addSingleItem(nv, entry.id, qn, UI_STATE.itemMode, UI_STATE.itemQuality)) added++;
          });
          showToast(`✅ Đã thêm ${added} loại vật phẩm (×${qn}) vào túi đồ!`);
          renderModal();
        };
      }

      inpSearch.oninput = () => { UI_STATE.itemSearch = inpSearch.value; refreshItemList(); };
      body.appendChild(listBox);
      footer.append(countNote, btnAddAll);
      refreshItemList();
    } else if (UI_STATE.tab === 'familiars') {
      // TAB FAMILIARS: Sub-switch between Catalog & Owned Pen
      const ownedFams = Array.isArray(nv.familiars) ? nv.familiars : [];
      const rowSub = document.createElement('div');
      rowSub.className = 'kbvk-row';
      const bCat = document.createElement('button');
      bCat.className = 'kbvk-chip' + (UI_STATE.famView === 'catalog' ? ' active' : '');
      bCat.textContent = '✨ Triệu hồi mới';
      bCat.onclick = () => { UI_STATE.famView = 'catalog'; renderModal(); };
      const bOwn = document.createElement('button');
      bOwn.className = 'kbvk-chip' + (UI_STATE.famView === 'owned' ? ' active' : '');
      bOwn.textContent = `🏡 Chuồng đang nuôi (${ownedFams.length} con)`;
      bOwn.onclick = () => { UI_STATE.famView = 'owned'; renderModal(); };
      rowSub.append(bCat, bOwn);
      body.appendChild(rowSub);

      if (UI_STATE.famView === 'owned') {
        const enemiesMap = ctx && ctx.content && ctx.content.enemies;
        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list';
        listBox.style.maxHeight = '320px';

        if (ownedFams.length === 0) {
          listBox.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12.5px;">Chuồng Ngự linh đang trống. Chuyển sang "Triệu hồi mới" để thêm nhé!</div>';
        } else {
          ownedFams.forEach((fam, idx) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const en = enemiesMap && typeof enemiesMap.get === 'function' ? enemiesMap.get(fam.template) : null;
            const ten = (fam.name || (en && en.ten) || fam.template || 'Linh thú');
            const rName = REALM_LABELS[Number(fam.realm) || 0] || ('CG ' + fam.realm);
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${ten}</b> <span class="kbvk-item-meta">· ${rName} · Tư chất ${fam.aptitude || 1} · Thân mật ${fam.bond || 0} · hệ ${fam.element || 'vo_sac'}</span></div>`;

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';

            const btnMax = document.createElement('button');
            btnMax.className = 'kbvk-add-one';
            btnMax.textContent = '⬆ Max';
            btnMax.title = 'Nâng Hóa Thần ĐVM + Tư chất 4 + Thân mật 100';
            btnMax.onclick = () => {
              saveUndoSnapshot(nv, meta, `Max linh thú ${ten}`);
              fam.realm = 5; fam.stage = 3; fam.aptitude = 4; fam.bond = 100;
              if (fam.kind === 'trung') fam.swarm = 100;
              showToast(`⬆ Đã nâng ${ten} lên Hóa Thần ĐVM, Tư chất 4, Thân mật 100!`);
              renderModal();
            };

            const btnDel = document.createElement('button');
            btnDel.className = 'kbvk-btn-del';
            btnDel.textContent = '🗑';
            btnDel.title = 'Thả / Xóa con này';
            btnDel.onclick = () => {
              saveUndoSnapshot(nv, meta, `Xóa linh thú ${ten}`);
              nv.familiars.splice(idx, 1);
              showToast(`🗑 Đã xóa ${ten} khỏi chuồng!`);
              renderModal();
            };

            acts.append(btnMax, btnDel);
            row.append(left, acts);
            listBox.appendChild(row);
          });
        }
        body.appendChild(listBox);

        const note = document.createElement('div');
        note.className = 'kbvk-note';
        note.textContent = `Tổng ${ownedFams.length} linh thú trong chuồng · Nhớ bấm Lưu tiến trình game.`;
        const btnMaxAll = document.createElement('button');
        btnMaxAll.className = 'kbvk-btn-primary';
        btnMaxAll.textContent = `⬆ Max tất cả (${ownedFams.length} con)`;
        btnMaxAll.disabled = ownedFams.length === 0;
        btnMaxAll.onclick = () => {
          saveUndoSnapshot(nv, meta, `Max toàn bộ ${ownedFams.length} linh thú`);
          ownedFams.forEach((fam) => {
            fam.realm = 5; fam.stage = 3; fam.aptitude = 4; fam.bond = 100;
            if (fam.kind === 'trung') fam.swarm = 100;
          });
          showToast(`⬆ Đã nâng toàn bộ ${ownedFams.length} linh thú lên đỉnh phong!`);
          renderModal();
        };
        footer.append(note, btnMaxAll);
      } else {
      // TAB FAMILIARS CATALOG
      const rowElem = document.createElement('div');
      rowElem.className = 'kbvk-row';
      rowElem.innerHTML = '<div class="kbvk-label">Hệ:</div>';
      const chips = document.createElement('div');
      chips.className = 'kbvk-chips';
      ELEMENTS.forEach((el) => {
        const c = document.createElement('button');
        c.className = 'kbvk-chip' + (UI_STATE.famElems.has(el.id) ? ' active' : '');
        c.textContent = el.label;
        c.onclick = () => {
          if (el.id === 'all') {
            UI_STATE.famElems = new Set(['all']);
          } else {
            UI_STATE.famElems.delete('all');
            if (UI_STATE.famElems.has(el.id)) UI_STATE.famElems.delete(el.id);
            else UI_STATE.famElems.add(el.id);
            if (UI_STATE.famElems.size === 0) UI_STATE.famElems.add('all');
          }
          renderModal();
        };
        chips.appendChild(c);
      });
      rowElem.appendChild(chips);
      body.appendChild(rowElem);

      const rowFamFilter = document.createElement('div');
      rowFamFilter.className = 'kbvk-row';
      rowFamFilter.innerHTML = '<div class="kbvk-label">Nhóm & Gốc:</div>';

      const selKind = document.createElement('select');
      selKind.className = 'kbvk-select';
      FAM_KINDS.forEach((k) => {
        const o = document.createElement('option');
        o.value = k.id; o.textContent = k.label;
        if (k.id === UI_STATE.famKind) o.selected = true;
        selKind.appendChild(o);
      });
      selKind.onchange = () => { UI_STATE.famKind = selKind.value; renderModal(); };

      const selMinCG = document.createElement('select');
      selMinCG.className = 'kbvk-select';
      REALM_LABELS.forEach((name, idx) => {
        const o = document.createElement('option');
        o.value = idx; o.textContent = 'Gốc từ ' + name;
        if (idx === UI_STATE.famMinRealm) o.selected = true;
        selMinCG.appendChild(o);
      });
      selMinCG.onchange = () => { UI_STATE.famMinRealm = Number(selMinCG.value); renderModal(); };

      rowFamFilter.append(selKind, selMinCG);
      body.appendChild(rowFamFilter);

      const rowSpawn = document.createElement('div');
      rowSpawn.className = 'kbvk-row';
      rowSpawn.innerHTML = '<div class="kbvk-label">Chỉ số tạo:</div>';

      const selTargetCG = document.createElement('select');
      selTargetCG.className = 'kbvk-select';
      REALM_LABELS.forEach((name, idx) => {
        const o = document.createElement('option');
        o.value = idx; o.textContent = 'Tạo ở ' + name;
        if (idx === UI_STATE.famTargetRealm) o.selected = true;
        selTargetCG.appendChild(o);
      });
      selTargetCG.onchange = () => { UI_STATE.famTargetRealm = Number(selTargetCG.value); };

      const selApt = document.createElement('select');
      selApt.className = 'kbvk-select';
      [1, 2, 3, 4].forEach((a) => {
        const o = document.createElement('option');
        o.value = a; o.textContent = 'Tư chất ' + a;
        if (a === UI_STATE.famAptitude) o.selected = true;
        selApt.appendChild(o);
      });
      selApt.onchange = () => { UI_STATE.famAptitude = Number(selApt.value); };

      const inpFQty = document.createElement('input');
      inpFQty.type = 'number'; inpFQty.min = '1'; inpFQty.max = '10';
      inpFQty.className = 'kbvk-input';
      inpFQty.value = UI_STATE.famQty;
      inpFQty.title = 'Số con mỗi loài';
      inpFQty.onchange = () => { UI_STATE.famQty = Math.max(1, Math.min(10, Number(inpFQty.value) || 1)); };

      rowSpawn.append(selTargetCG, selApt, inpFQty);
      body.appendChild(rowSpawn);

      const rowSearch = document.createElement('div');
      rowSearch.className = 'kbvk-row';
      rowSearch.innerHTML = '<div class="kbvk-label">Tìm tên:</div>';
      const inpSearch = document.createElement('input');
      inpSearch.type = 'text'; inpSearch.className = 'kbvk-input';
      inpSearch.style.flex = '1';
      inpSearch.placeholder = 'Gõ tên linh thú / yêu thú / trùng / hồn (có dấu hoặc không dấu)...';
      inpSearch.value = UI_STATE.famSearch;
      rowSearch.appendChild(inpSearch);
      body.appendChild(rowSearch);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list';
      const countNote = document.createElement('div');
      countNote.className = 'kbvk-note';
      const btnAddAll = document.createElement('button');
      btnAddAll.className = 'kbvk-btn-primary';

      function refreshFamList() {
        const fams = getFilteredFamiliars(ctx);
        listBox.innerHTML = '';
        if (fams.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có linh thú nào khớp bộ lọc.</div>';
        } else {
          fams.slice(0, 100).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            const rName = REALM_LABELS[entry.cg] || ('CG ' + entry.cg);
            left.innerHTML = `<div><b>${entry.ten}</b> <span class="kbvk-item-meta">· ${entry.kind} · ${rName} · hệ ${entry.elems.join('/')}</span></div>`;
            const btnOne = document.createElement('button');
            btnOne.className = 'kbvk-add-one';
            btnOne.textContent = '+ Thêm';
            btnOne.onclick = () => {
              const qn = Math.max(1, Math.min(10, Number(inpFQty.value) || 1));
              addSingleFamiliar(nv, entry, qn);
              showToast(`🐾 Đã thêm ${entry.ten} (×${qn}) vào chuồng Ngự linh!`);
            };
            row.append(left, btnOne);
            listBox.appendChild(row);
          });
        }
        countNote.textContent = `Tìm thấy ${fams.length} loài · Mở Ngự linh (phím P) để xem.`;
        btnAddAll.textContent = `🐾 Thêm tất cả (${fams.length} loài)`;
        btnAddAll.disabled = fams.length === 0;
        btnAddAll.onclick = () => {
          const qn = Math.max(1, Math.min(10, Number(inpFQty.value) || 1));
          let total = 0;
          fams.forEach((entry) => { total += addSingleFamiliar(nv, entry, qn); });
          showToast(`🐾 Đã thêm ${total} linh thú vào chuồng Ngự linh!`);
        };
      }

      inpSearch.oninput = () => { UI_STATE.famSearch = inpSearch.value; refreshFamList(); };
      body.appendChild(listBox);
      footer.append(countNote, btnAddAll);
      refreshFamList();
      }
    } else if (UI_STATE.tab === 'stats') {
      // TAB STATS & RESOURCES
      if (!nv.chiSo) nv.chiSo = {};

      // Section 0: Cảnh giới & Tuổi thọ (v3.4.0)
      const secRealm = document.createElement('div');
      secRealm.className = 'kbvk-sec-title';
      secRealm.textContent = '🌟 Cảnh Giới & Tuổi Thọ';
      body.appendChild(secRealm);

      const rowRealm = document.createElement('div');
      rowRealm.className = 'kbvk-row';

      const selCG = document.createElement('select');
      selCG.className = 'kbvk-select';
      REALM_LABELS.forEach((name, idx) => {
        const o = document.createElement('option');
        o.value = idx; o.textContent = name;
        if (idx === (Number(nv.canhGioi) || 0)) o.selected = true;
        selCG.appendChild(o);
      });

      const selStage = document.createElement('select');
      selStage.className = 'kbvk-select';
      STAGE_LABELS.forEach((name, idx) => {
        const o = document.createElement('option');
        o.value = idx; o.textContent = name;
        if (idx === (Number(nv.tieuCanhGioi) || 0)) o.selected = true;
        selStage.appendChild(o);
      });

      const btnSetRealm = document.createElement('button');
      btnSetRealm.className = 'kbvk-add-one';
      btnSetRealm.textContent = 'Đặt Cảnh Giới';
      btnSetRealm.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi cảnh giới');
        nv.canhGioi = Number(selCG.value);
        nv.tieuCanhGioi = Number(selStage.value);
        if ((Number(nv.peakStage) || 0) < nv.tieuCanhGioi) nv.peakStage = nv.tieuCanhGioi;
        showToast(`🌟 Đã đặt cảnh giới: ${REALM_LABELS[nv.canhGioi]} ${STAGE_LABELS[nv.tieuCanhGioi]}!`);
        renderModal();
      };

      const inpAge = document.createElement('input');
      inpAge.type = 'number'; inpAge.min = '12'; inpAge.max = '99999';
      inpAge.className = 'kbvk-input';
      inpAge.value = Math.floor(Number(nv.tuoi) || 18);
      inpAge.title = 'Tuổi hiện tại';

      const btnSetAge = document.createElement('button');
      btnSetAge.className = 'kbvk-qbtn';
      btnSetAge.textContent = 'Đặt tuổi';
      btnSetAge.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi tuổi');
        nv.tuoi = Math.max(12, Number(inpAge.value) || 18);
        showToast(`⏳ Đã đặt tuổi hiện tại = ${nv.tuoi} tuổi!`);
        renderModal();
      };

      const btnYoung = document.createElement('button');
      btnYoung.className = 'kbvk-qbtn';
      btnYoung.textContent = `🌿 Trẻ hóa & Xóa thọ mất (${Math.round(Number(nv.lifespanLost) || 0)})`;
      btnYoung.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Trẻ hóa & xóa thọ mất');
        nv.tuoi = 18;
        nv.lifespanLost = 0;
        showToast('🌿 Đã trẻ hóa về 18 tuổi và khôi phục toàn bộ thọ nguyên đã mất!');
        renderModal();
      };

      rowRealm.append(selCG, selStage, btnSetRealm, inpAge, btnSetAge, btnYoung);
      body.appendChild(rowRealm);

      const secRes = document.createElement('div');
      secRes.className = 'kbvk-sec-title';
      secRes.textContent = '💰 Tài Nguyên & Trạng Thái';
      body.appendChild(secRes);

      const resGrid = document.createElement('div');
      resGrid.className = 'kbvk-grid';

      const resFields = [
        { label: 'Linh thạch', get: () => Number(nv.linhThach) || 0, set: (v) => { nv.linhThach = v; }, step: 1000000, addBtn: '+1Tr' },
        { label: 'Cống hiến tông', get: () => Number(nv.congHien) || 0, set: (v) => { nv.congHien = v; }, step: 100000, addBtn: '+100k' },
        { label: 'Điểm luân hồi', get: () => Number(meta && meta.diemLuanHoi) || 0, set: (v) => { if (meta) meta.diemLuanHoi = v; }, step: 100000, addBtn: '+100k', disabled: !meta },
        { label: 'Tu vi hiện tại', get: () => Number(nv.tuVi) || 0, set: (v) => { nv.tuVi = v; }, step: 10000, addBtn: '+10k' },
        { label: 'Lịch luyện', get: () => Math.round(Number(nv.lichLuyen) || 0), set: (v) => { nv.lichLuyen = v; }, step: 100, addBtn: '+100' },
        { label: 'Thọ nguyên thêm', get: () => Number(nv.thoNguyenThem) || 0, set: (v) => { nv.thoNguyenThem = v; }, step: 500, addBtn: '+500' },
        { label: 'Ô túi đồ thêm', get: () => Number(nv.oTuiThem) || 0, set: (v) => { nv.oTuiThem = v; }, step: 100, addBtn: '+100' },
        { label: 'Thương thế (0=lành)', get: () => Number(nv.thuongThe) || 0, set: (v) => { nv.thuongThe = Math.max(0, v); }, step: 0, addBtn: 'Về 0' },
        { label: 'Hỏa độc (0=sạch)', get: () => Math.round(Number(nv.fireToxin) || 0), set: (v) => { nv.fireToxin = Math.max(0, v); }, step: 0, addBtn: 'Về 0' }
      ];

      const inputsList = [];

      function buildCard(grid, f) {
        const card = document.createElement('div');
        card.className = 'kbvk-card';
        card.innerHTML = `<div class="kbvk-card-title"><span>${f.label}</span></div>`;
        const row = document.createElement('div');
        row.className = 'kbvk-card-row';

        const inp = document.createElement('input');
        inp.type = 'number';
        inp.className = 'kbvk-input';
        inp.value = f.get();
        if (f.disabled) inp.disabled = true;

        const btnQuick = document.createElement('button');
        btnQuick.className = 'kbvk-qbtn';
        btnQuick.textContent = f.addBtn;
        if (f.disabled) btnQuick.disabled = true;
        btnQuick.onclick = () => {
          const cur = Number(inp.value) || 0;
          const next = f.step === 0 ? 0 : (cur + f.step);
          inp.value = next;
          f.set(next);
          showToast(`✅ Đã cập nhật ${f.label}: ${next.toLocaleString('vi-VN')}`);
        };

        const btnSet = document.createElement('button');
        btnSet.className = 'kbvk-add-one';
        btnSet.textContent = 'Lưu';
        if (f.disabled) btnSet.disabled = true;
        btnSet.onclick = () => {
          const val = Number(inp.value);
          if (Number.isNaN(val)) return;
          f.set(val);
          showToast(`✅ Đã đặt ${f.label} = ${val.toLocaleString('vi-VN')}`);
        };

        row.append(inp, btnQuick, btnSet);
        card.appendChild(row);
        grid.appendChild(card);
        inputsList.push({ f, inp });
      }

      resFields.forEach((f) => buildCard(resGrid, f));
      body.appendChild(resGrid);

      const secStat = document.createElement('div');
      secStat.className = 'kbvk-sec-title';
      secStat.textContent = '📊 Chỉ Số Nhân Vật';
      body.appendChild(secStat);

      const statGrid = document.createElement('div');
      statGrid.className = 'kbvk-grid';

      const statFields = [
        { label: 'Thần thức', key: 'than_thuc', step: 1000, addBtn: '+1k' },
        { label: 'Ngộ tính', key: 'ngo_tinh', step: 1000, addBtn: '+1k' },
        { label: 'Khí vận', key: 'khi_van', step: 1000, addBtn: '+1k' },
        { label: 'Thân pháp', key: 'than_phap', step: 1000, addBtn: '+1k' },
        { label: 'Căn cốt', key: 'can_cot', step: 1000, addBtn: '+1k' },
        { label: 'Đạo tâm', key: 'dao_tam', step: 1000, addBtn: '+1k' },
        { label: 'Tâm ma (0=sạch)', key: 'tam_ma', step: 0, addBtn: 'Về 0' }
      ];

      statFields.forEach((s) => {
        buildCard(statGrid, {
          label: s.label,
          get: () => Number(nv.chiSo[s.key]) || 0,
          set: (v) => { nv.chiSo[s.key] = Math.max(0, v); },
          step: s.step,
          addBtn: s.addBtn
        });
      });
      body.appendChild(statGrid);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = 'Bấm Lưu từng ô hoặc bấm Áp dụng tất cả · Nhớ Lưu tiến trình game.';

      const btnSaveAll = document.createElement('button');
      btnSaveAll.className = 'kbvk-btn-primary';
      btnSaveAll.textContent = '⚡ Áp dụng tất cả chỉ số';
      btnSaveAll.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Chỉnh chỉ số nhân vật');
        inputsList.forEach(({ f, inp }) => {
          if (f.disabled) return;
          const val = Number(inp.value);
          if (!Number.isNaN(val)) f.set(val);
        });
        showToast('⚡ Đã cập nhật toàn bộ chỉ số & tài nguyên!');
      };

      footer.append(note, btnSaveAll);
    } else if (UI_STATE.tab === 'tu_luyen') {
      // TAB KINH MẠCH, NGHỀ, DỊ HỎA & BUILD NHANH
      const secKM = document.createElement('div');
      secKM.className = 'kbvk-sec-title';
      secKM.textContent = '🌀 Kinh Mạch & Lĩnh Ngộ';
      body.appendChild(secKM);

      const rowKM1 = document.createElement('div');
      rowKM1.className = 'kbvk-row';

      const btnOpenKM = document.createElement('button');
      btnOpenKM.className = 'kbvk-add-one';
      btnOpenKM.textContent = '✨ Đả thông & Chữa 100% ô kinh mạch';
      btnOpenKM.onclick = () => {
        if (!nv.kinhMach || !Array.isArray(nv.kinhMach.trangThai)) {
          showToast('❌ Không tìm thấy dữ liệu kinh mạch.');
          return;
        }
        let changed = 0;
        for (let i = 0; i < nv.kinhMach.trangThai.length; i++) {
          if (nv.kinhMach.trangThai[i] !== 'thong') {
            nv.kinhMach.trangThai[i] = 'thong';
            changed++;
          }
        }
        showToast(`✨ Đã đả thông & chữa lành ${changed} ô kinh mạch!`);
      };

      const btnMasterAll = document.createElement('button');
      btnMasterAll.className = 'kbvk-add-one';
      btnMasterAll.textContent = '📖 Lĩnh ngộ 100% đồ đang lắp';
      btnMasterAll.onclick = () => {
        if (!nv.kinhMach) return;
        if (!Array.isArray(nv.kinhMach.daLinhNgo)) nv.kinhMach.daLinhNgo = [];
        if (!nv.kinhMach.wornYears || typeof nv.kinhMach.wornYears !== 'object') nv.kinhMach.wornYears = {};
        const manh = Array.isArray(nv.kinhMach.manh) ? nv.kinhMach.manh : [];
        let count = 0;
        manh.forEach((m) => {
          if (!m || !m.item) return;
          const base = String(m.item).split('~')[0];
          if (!nv.kinhMach.daLinhNgo.includes(base)) nv.kinhMach.daLinhNgo.push(base);
          if ((Number(nv.kinhMach.wornYears[base]) || 0) < 200) {
            nv.kinhMach.wornYears[base] = 200;
          }
          count++;
        });
        showToast(`📖 Đã lĩnh ngộ 100% cho ${count} công pháp / pháp bảo đang lắp!`);
      };

      rowKM1.append(btnOpenKM, btnMasterAll);
      body.appendChild(rowKM1);

      // Paint meridian element
      const rowKM2 = document.createElement('div');
      rowKM2.className = 'kbvk-row';
      rowKM2.innerHTML = '<div class="kbvk-label">Đổi màu ô:</div>';

      const selKMElem = document.createElement('select');
      selKMElem.className = 'kbvk-select';
      ELEMENTS.filter((e) => e.id !== 'all').forEach((el) => {
        const o = document.createElement('option');
        o.value = el.id; o.textContent = 'Hệ ' + el.label;
        if (el.id === UI_STATE.kmTargetElem) o.selected = true;
        selKMElem.appendChild(o);
      });
      selKMElem.onchange = () => { UI_STATE.kmTargetElem = selKMElem.value; };

      const btnPaintKM = document.createElement('button');
      btnPaintKM.className = 'kbvk-qbtn';
      btnPaintKM.textContent = '🎨 Phủ toàn bộ kinh mạch';
      btnPaintKM.onclick = () => {
        if (!nv.kinhMach || !Array.isArray(nv.kinhMach.mau)) {
          showToast('❌ Không tìm thấy mảng màu kinh mạch.');
          return;
        }
        const target = UI_STATE.kmTargetElem;
        for (let i = 0; i < nv.kinhMach.mau.length; i++) {
          nv.kinhMach.mau[i] = target;
        }
        showToast(`🎨 Đã phủ toàn bộ ${nv.kinhMach.mau.length} ô kinh mạch sang hệ ${target}!`);
      };

      rowKM2.append(selKMElem, btnPaintKM);
      body.appendChild(rowKM2);

      // Section 2: Nghề, Đan phương, Dị hỏa & Phẩm chất
      const secCraft = document.createElement('div');
      secCraft.className = 'kbvk-sec-title';
      secCraft.textContent = '⚗ Nghề, Đan Phương, Dị Hỏa & Phẩm Chất';
      body.appendChild(secCraft);

      const rowCraft = document.createElement('div');
      rowCraft.className = 'kbvk-row';

      const btnMaxCraft = document.createElement('button');
      btnMaxCraft.className = 'kbvk-qbtn';
      btnMaxCraft.textContent = '🔨 Max 4 Nghề (Bậc 4)';
      btnMaxCraft.onclick = () => {
        if (!nv.nghe || typeof nv.nghe !== 'object') nv.nghe = {};
        ['luyen_bao', 'tran_phap', 'luyen_dan', 'che_phu'].forEach((k) => {
          if (!nv.nghe[k]) nv.nghe[k] = { bac: 4, kinhNghiem: 0, insights: [] };
          else nv.nghe[k].bac = Math.max(4, Number(nv.nghe[k].bac) || 0);
        });
        showToast('🔨 Đã nâng cả 4 nghề lên bậc 4 (Tông sư)!');
      };

      const btnAllRecipes = document.createElement('button');
      btnAllRecipes.className = 'kbvk-qbtn';
      btnAllRecipes.textContent = '📜 Học toàn bộ Đan / Đồ phương';
      btnAllRecipes.onclick = () => {
        const dpMap = ctx && ctx.content && ctx.content.donPhuong;
        if (!dpMap) {
          showToast('❌ Không tìm thấy bảng donPhuong trong game.');
          return;
        }
        if (!Array.isArray(nv.donPhuong)) nv.donPhuong = [];
        const existing = new Set(nv.donPhuong);
        let added = 0;
        if (typeof dpMap.forEach === 'function') {
          dpMap.forEach((_, id) => {
            if (id && !existing.has(id)) { nv.donPhuong.push(id); existing.add(id); added++; }
          });
        } else if (typeof dpMap === 'object') {
          Object.keys(dpMap).forEach((id) => {
            if (id && !existing.has(id)) { nv.donPhuong.push(id); existing.add(id); added++; }
          });
        }
        showToast(`📜 Đã học thêm ${added} bí phương (tổng ${nv.donPhuong.length})!`);
      };

      const btnMaxFire = document.createElement('button');
      btnMaxFire.className = 'kbvk-qbtn';
      btnMaxFire.textContent = '🔥 Max Dị Hỏa & Xóa Hỏa Độc';
      btnMaxFire.onclick = () => {
        if (nv.fire && nv.fire.id) {
          nv.fire.refined = true;
          nv.fire.tier = Math.max(9, Number(nv.fire.tier) || 0);
          nv.fireToxin = 0;
          showToast(`🔥 Đã luyện hóa & nâng Dị hỏa lên bậc ${nv.fire.tier}, hỏa độc về 0!`);
        } else {
          nv.fireToxin = 0;
          showToast('🔥 Đã xóa sạch hỏa độc (chưa đeo dị hỏa nào).');
        }
      };

      const btnPerfectRealm = document.createElement('button');
      btnPerfectRealm.className = 'kbvk-qbtn';
      btnPerfectRealm.textContent = '💎 Phẩm Chất Cảnh Giới Hoàn Mỹ';
      btnPerfectRealm.onclick = () => {
        if (!nv.phamChat || typeof nv.phamChat !== 'object') nv.phamChat = {};
        const maxCG = Math.max(2, Number(nv.canhGioi) || 2);
        for (let r = 2; r <= maxCG; r++) {
          nv.phamChat[String(r)] = 'hoan_my';
        }
        if (maxCG >= 3) nv.kimDan = 1;
        showToast(`💎 Đã đặt phẩm chất Hoàn Mỹ (Kim đan Nhất phẩm) tới cảnh giới ${maxCG}!`);
      };

      rowCraft.append(btnMaxCraft, btnAllRecipes, btnMaxFire, btnPerfectRealm);
      body.appendChild(rowCraft);

      // Section 2.5: Linh Căn & Thể Chất (v3.4.0)
      const secRoot = document.createElement('div');
      secRoot.className = 'kbvk-sec-title';
      secRoot.textContent = '🧬 Linh Căn & Thể Chất';
      body.appendChild(secRoot);

      const rowRoot = document.createElement('div');
      rowRoot.className = 'kbvk-row';

      const curRootPham = (nv.linhCan && nv.linhCan.pham) || 'thien';
      const curRootHe = (nv.linhCan && Array.isArray(nv.linhCan.he) && nv.linhCan.he[0]) || 'bang';

      const selRootPham = document.createElement('select');
      selRootPham.className = 'kbvk-select';
      ROOT_GRADES.forEach((rg) => {
        const o = document.createElement('option');
        o.value = rg.id; o.textContent = rg.label;
        if (rg.id === curRootPham) o.selected = true;
        selRootPham.appendChild(o);
      });

      const selRootHe = document.createElement('select');
      selRootHe.className = 'kbvk-select';
      ELEMENTS.filter((e) => e.id !== 'all' && e.id !== 'vo_sac').forEach((el) => {
        const o = document.createElement('option');
        o.value = el.id; o.textContent = 'Hệ ' + el.label;
        if (el.id === curRootHe) o.selected = true;
        selRootHe.appendChild(o);
      });

      const btnSetRoot = document.createElement('button');
      btnSetRoot.className = 'kbvk-add-one';
      btnSetRoot.textContent = 'Đổi Linh Căn';
      btnSetRoot.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi linh căn');
        nv.linhCan = { pham: selRootPham.value, he: [selRootHe.value] };
        showToast(`🧬 Đã đổi sang ${selRootPham.options[selRootPham.selectedIndex].text} · ${selRootHe.options[selRootHe.selectedIndex].text}!`);
        renderModal();
      };

      // Physique selector (scan content.theChat / constitutions if available, fallback to defaults)
      const physList = [];
      const physSeen = new Set();
      const physMap = ctx && ctx.content && (ctx.content.theChat || ctx.content.constitutions);
      if (physMap && typeof physMap.forEach === 'function') {
        physMap.forEach((p, id) => {
          if (!id || physSeen.has(id)) return;
          physSeen.add(id);
          physList.push({ id, label: (p && (p.ten || p.name)) || id });
        });
      }
      DEFAULT_PHYSIQUES.forEach((p) => {
        if (!physSeen.has(p.id)) { physSeen.add(p.id); physList.push(p); }
      });
      if (nv.theChat && !physSeen.has(nv.theChat)) {
        physList.unshift({ id: nv.theChat, label: nv.theChat });
      }

      const selPhys = document.createElement('select');
      selPhys.className = 'kbvk-select';
      physList.forEach((p) => {
        const o = document.createElement('option');
        o.value = p.id; o.textContent = p.label;
        if (p.id === nv.theChat) o.selected = true;
        selPhys.appendChild(o);
      });

      const btnSetPhys = document.createElement('button');
      btnSetPhys.className = 'kbvk-qbtn';
      btnSetPhys.textContent = 'Đổi Thể Chất';
      btnSetPhys.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi thể chất');
        nv.theChat = selPhys.value;
        showToast(`🧬 Đã đổi thể chất thành: ${selPhys.options[selPhys.selectedIndex].text}!`);
        renderModal();
      };

      rowRoot.append(selRootPham, selRootHe, btnSetRoot, selPhys, btnSetPhys);
      body.appendChild(rowRoot);

      // Section 2.8: Tông Môn, Thù Oán & Danh Vọng (v3.4.0)
      const secSect = document.createElement('div');
      secSect.className = 'kbvk-sec-title';
      secSect.textContent = '🏯 Tông Môn, Thù Oán & Danh Vọng';
      body.appendChild(secSect);

      const rowSect = document.createElement('div');
      rowSect.className = 'kbvk-row';

      const btnMaxSect = document.createElement('button');
      btnMaxSect.className = 'kbvk-qbtn';
      btnMaxSect.textContent = '👑 Max Cấp Tông Môn & +100k Công Tích';
      btnMaxSect.onclick = () => {
        if (!run || !run.tongMon) {
          showToast('❌ Bạn chưa gia nhập tông môn nào trong kiếp này.');
          return;
        }
        run.tongMon.capBac = Math.max(4, Number(run.tongMon.capBac) || 0);
        run.tongMon.congTich = (Number(run.tongMon.congTich) || 0) + 100000;
        nv.congHien = (Number(nv.congHien) || 0) + 100000;
        showToast(`👑 Đã nâng cấp bậc tông môn lên ${run.tongMon.capBac} & +100k công tích!`);
      };

      const btnClearGrudge = document.createElement('button');
      btnClearGrudge.className = 'kbvk-qbtn';
      btnClearGrudge.textContent = '🕊 Xóa Sạch Thù Oán & Truy Sát';
      btnClearGrudge.onclick = () => {
        if (!run) return;
        run.thuOan = {};
        if (run.fame && typeof run.fame === 'object') run.fame.avengers = {};
        run.stains = {};
        run.factionHunters = {};
        showToast('🕊 Đã xóa sạch toàn bộ thù oán, vết nhơ và lệnh truy sát!');
      };

      const btnMaxRep = document.createElement('button');
      btnMaxRep.className = 'kbvk-qbtn';
      btnMaxRep.textContent = '🏆 Max Danh Vọng Các Thế Lực';
      btnMaxRep.onclick = () => {
        if (!run) return;
        if (!run.danhVong || typeof run.danhVong !== 'object') run.danhVong = {};
        const keys = Object.keys(run.danhVong);
        if (keys.length === 0) {
          ['thanh_van', 'dan_ha', 'van_bao', 'kim_cuong', 'huyen_vu'].forEach((k) => { run.danhVong[k] = 100; });
        } else {
          keys.forEach((k) => { run.danhVong[k] = Math.max(100, Number(run.danhVong[k]) || 0); });
        }
        showToast(`🏆 Đã nâng Danh Vọng lên 100 cho ${Object.keys(run.danhVong).length} thế lực!`);
      };

      rowSect.append(btnMaxSect, btnClearGrudge, btnMaxRep);
      body.appendChild(rowSect);

      // Section 3: Build Nhanh (1-click Presets)
      const secBuild = document.createElement('div');
      secBuild.className = 'kbvk-sec-title';
      secBuild.textContent = '🚀 Build Nhanh (1-Click Preset)';
      body.appendChild(secBuild);

      const buildDesc = document.createElement('div');
      buildDesc.className = 'kbvk-note';
      buildDesc.textContent = 'Bấm 1 nút để: Nhận đủ đồ Tiên–Thần phẩm của hệ + Đả thông & phủ màu kinh mạch + Max Ý cảnh hệ đó + Thêm linh thú hệ đó (Hóa Thần Đại viên mãn).';
      body.appendChild(buildDesc);

      const buildRow = document.createElement('div');
      buildRow.className = 'kbvk-row';

      function runQuickBuild(elemId, label) {
        if (!confirm(`Chạy Build Nhanh "${label}"?\n\nSẽ thêm toàn bộ đồ Tiên+ hệ ${label}, phủ màu kinh mạch, tăng điểm Ý cảnh và thêm linh thú hệ ${label}.`)) return;
        saveUndoSnapshot(nv, meta, `Build Nhanh ${label}`);
        const itemsMap = ctx && ctx.content && ctx.content.items;
        let itemAdded = 0;
        if (itemsMap) {
          itemsMap.forEach((it, id) => {
            if (!id || !it) return;
            const p = Number(it.pham) || 1;
            if (p < 6) return;
            if (!matchElements(it, new Set([elemId]))) return;
            const loai = String(it.loai || '');
            const qty = /dan_duoc|phu_luc|linh_duoc|nguyen_lieu|yeu_tai|trung/.test(loai) ? 50 : 1;
            if (addSingleItem(nv, id, qty, 'min', '')) itemAdded++;
          });
        }

        // Open & paint meridians
        if (nv.kinhMach) {
          if (Array.isArray(nv.kinhMach.trangThai)) {
            for (let i = 0; i < nv.kinhMach.trangThai.length; i++) nv.kinhMach.trangThai[i] = 'thong';
          }
          if (Array.isArray(nv.kinhMach.mau)) {
            for (let i = 0; i < nv.kinhMach.mau.length; i++) nv.kinhMach.mau[i] = elemId;
          }
        }

        // Boost intent
        if (!nv.intentPoints || typeof nv.intentPoints !== 'object') nv.intentPoints = {};
        nv.intentPoints[elemId] = Math.max(9999, Number(nv.intentPoints[elemId]) || 0);
        nv.mainIntent = elemId;
        nv.chosenIntent = elemId;

        // Add top familiars of this element (avoid duplicates)
        const enemiesMap = ctx && ctx.content && ctx.content.enemies;
        let famAdded = 0;
        if (enemiesMap) {
          if (!Array.isArray(nv.familiars)) nv.familiars = [];
          const existing = new Set(nv.familiars.map((f) => f && f.template));
          enemiesMap.forEach((en, id) => {
            if (!id || !en || existing.has(id)) return;
            const kind = detectFamKind(id, en);
            if (!kind) return;
            const cg = Number(en.canhGioi ?? en.realm ?? en.bac ?? 0);
            if (cg < 4) return;
            if (!matchElements(en, new Set([elemId]))) return;
            addSingleFamiliar(nv, { id, en, kind, elems: [elemId] }, 1);
            existing.add(id);
            famAdded++;
          });
        }

        showToast(`🚀 Build ${label} xong: +${itemAdded} đồ Tiên+, +${famAdded} linh thú, full kinh mạch!`);
      }

      [
        { id: 'bang', label: '❄️ Full Băng Tu' },
        { id: 'hoa', label: '🔥 Full Hỏa Tu' },
        { id: 'loi', label: '⚡ Full Lôi Tu' },
        { id: 'kim', label: '⚔ Full Kim / Kiếm Tu' },
        { id: 'thuy', label: '🌊 Full Thủy Tu' },
        { id: 'moc', label: '🌿 Full Mộc Tu' },
        { id: 'phong', label: '🌪 Full Phong Tu' },
        { id: 'am', label: '🌑 Full Ám / Quỷ Tu' }
      ].forEach((p) => {
        const b = document.createElement('button');
        b.className = 'kbvk-btn-primary';
        b.style.cssText = 'padding:6px 12px;font-size:12px;';
        b.textContent = p.label;
        b.onclick = () => runQuickBuild(p.id, p.label);
        buildRow.appendChild(b);
      });
      body.appendChild(buildRow);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Mẹo: Bấm ${getHotkeyLabel(loadSysCfg().hotkey)} để mở/đóng nhanh (đổi phím ở tab ⚙ Hệ Thống) · Nhớ Lưu tiến trình.`;
      footer.append(note);
    } else if (UI_STATE.tab === 'npc') {
      // TAB NPC: TÌM KIẾM & MAX HẢO CẢM (v3.4.0)
      const npcMap = (run && run.npc && typeof run.npc === 'object') ? run.npc : {};

      const rowSearch = document.createElement('div');
      rowSearch.className = 'kbvk-row';
      rowSearch.innerHTML = '<div class="kbvk-label">Tìm NPC:</div>';

      const inpNpc = document.createElement('input');
      inpNpc.type = 'text';
      inpNpc.className = 'kbvk-input';
      inpNpc.style.flex = '1';
      inpNpc.placeholder = 'Gõ tên NPC hoặc ID (có dấu hoặc không dấu)...';
      inpNpc.value = UI_STATE.npcSearch;
      rowSearch.appendChild(inpNpc);
      body.appendChild(rowSearch);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list';
      listBox.style.maxHeight = '320px';
      const countNote = document.createElement('div');
      countNote.className = 'kbvk-note';
      const btnMaxAllNpc = document.createElement('button');
      btnMaxAllNpc.className = 'kbvk-btn-primary';

      function getFilteredNpcs() {
        const q = normText(UI_STATE.npcSearch.trim());
        const arr = [];
        Object.keys(npcMap).forEach((id) => {
          const n = npcMap[id];
          if (!n || typeof n !== 'object') return;
          const ten = String(n.ten || n.name || id);
          if (q && !normText(ten).includes(q) && !normText(id).includes(q)) return;
          arr.push({ id, n, ten, hc: Number(n.haoCam) || 0, cg: Number(n.canhGioi) || 0 });
        });
        arr.sort((a, b) => (b.hc - a.hc) || (b.cg - a.cg) || a.ten.localeCompare(b.ten, 'vi'));
        return arr;
      }

      function refreshNpcList() {
        const list = getFilteredNpcs();
        listBox.innerHTML = '';
        if (list.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy NPC nào.</div>';
        } else {
          list.slice(0, UI_STATE.npcLimit).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const rName = REALM_LABELS[entry.cg] || ('CG ' + entry.cg);
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${entry.ten}</b> <span class="kbvk-item-meta">· ${rName} · Hảo cảm: <b style="color:#f472b6">${entry.hc}</b></span></div>`;

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';

            const btnAdd20 = document.createElement('button');
            btnAdd20.className = 'kbvk-qbtn';
            btnAdd20.textContent = '+20';
            btnAdd20.onclick = () => {
              entry.n.haoCam = Math.min(100, (Number(entry.n.haoCam) || 0) + 20);
              showToast(`💖 Hảo cảm ${entry.ten}: ${entry.n.haoCam}`);
              refreshNpcList();
            };

            const btnMax = document.createElement('button');
            btnMax.className = 'kbvk-add-one';
            btnMax.textContent = '💖 Max 100';
            btnMax.onclick = () => {
              entry.n.haoCam = 100;
              showToast(`💖 Đã kéo hảo cảm ${entry.ten} lên 100!`);
              refreshNpcList();
            };

            acts.append(btnAdd20, btnMax);
            row.append(left, acts);
            listBox.appendChild(row);
          });
          if (list.length > UI_STATE.npcLimit) {
            const moreBtn = document.createElement('button');
            moreBtn.className = 'kbvk-more-btn';
            moreBtn.textContent = `▾ Xem thêm 80 NPC (đang hiện ${UI_STATE.npcLimit}/${list.length})`;
            moreBtn.onclick = () => { UI_STATE.npcLimit += 80; refreshNpcList(); };
            listBox.appendChild(moreBtn);
          }
        }
        countNote.textContent = `Tìm thấy ${list.length} NPC trong kiếp hiện tại · Nhớ bấm Lưu tiến trình game.`;
        btnMaxAllNpc.textContent = `💖 Max 100 tất cả (${list.length} NPC)`;
        btnMaxAllNpc.disabled = list.length === 0;
        btnMaxAllNpc.onclick = () => {
          if (list.length > 50 && !confirm(`Kéo hảo cảm lên 100 cho toàn bộ ${list.length} NPC đang lọc?`)) return;
          list.forEach((entry) => { entry.n.haoCam = 100; });
          showToast(`💖 Đã kéo hảo cảm lên 100 cho ${list.length} NPC!`);
          refreshNpcList();
        };
      }

      inpNpc.oninput = () => {
        UI_STATE.npcSearch = inpNpc.value;
        UI_STATE.npcLimit = 80;
        refreshNpcList();
      };
      body.appendChild(listBox);
      footer.append(countNote, btnMaxAllNpc);
      refreshNpcList();
    } else {
      // TAB SYSTEM: AUTO-UPDATE & API DIAGNOSTICS
      const cfg = loadSysCfg();
      const rep = apiRep || checkGameApi(TT_REF);

      // Section 1: API Health Check
      const secApi = document.createElement('div');
      secApi.className = 'kbvk-sec-title';
      secApi.textContent = '🛡 Kiểm Tra Cấu Trúc API Game';
      body.appendChild(secApi);

      const apiBanner = document.createElement('div');
      apiBanner.className = 'kbvk-banner ' + (rep.status === 'error' ? 'err' : (rep.status === 'warn' ? 'warn' : 'ok'));
      const statusLabel = rep.status === 'error'
        ? `🔴 LỖI API: Phát hiện ${rep.errors.length} thành phần bị đổi cấu trúc! Mod có thể không hoạt động đúng.`
        : (rep.status === 'warn'
          ? `⚠ CẢNH BÁO: Game ${rep.gameVer} khác bản chuẩn ${TARGET_GAME_VER} (hoặc chưa vào kiếp). Các hàm cốt lõi vẫn ổn.`
          : `🟢 TƯƠNG THÍCH TỐT: Game ${rep.gameVer} · apiVersion ${rep.apiVer ?? '?'} · Mọi API đều hoạt động bình thường.`);
      apiBanner.innerHTML = `<div>${statusLabel}</div>`;
      body.appendChild(apiBanner);

      const pre = document.createElement('div');
      pre.className = 'kbvk-pre';
      pre.textContent = buildDiagnosticText();
      body.appendChild(pre);

      const rowApiBtns = document.createElement('div');
      rowApiBtns.className = 'kbvk-row';

      const btnRescan = document.createElement('button');
      btnRescan.className = 'kbvk-qbtn';
      btnRescan.textContent = '🔍 Quét lại API';
      btnRescan.onclick = () => {
        checkGameApi(TT_REF);
        showToast('🔍 Đã quét lại cấu trúc API game.');
        renderModal();
      };

      const btnCopyDiag = document.createElement('button');
      btnCopyDiag.className = 'kbvk-add-one';
      btnCopyDiag.textContent = '📋 Copy báo lỗi API';
      btnCopyDiag.onclick = async () => {
        const txt = buildDiagnosticText();
        try {
          await navigator.clipboard.writeText(txt);
          showToast('📋 Đã chép báo lỗi API! Dán gửi để sửa mod ngay.');
        } catch (_) {
          prompt('Copy đoạn báo lỗi API bên dưới:', txt);
        }
      };

      rowApiBtns.append(btnRescan, btnCopyDiag);
      body.appendChild(rowApiBtns);

      // Section 2: Auto-Update
      const secUpd = document.createElement('div');
      secUpd.className = 'kbvk-sec-title';
      secUpd.textContent = '🔄 Tự Động Cập Nhật Mod';
      body.appendChild(secUpd);

      const rowUrl = document.createElement('div');
      rowUrl.className = 'kbvk-row';
      rowUrl.innerHTML = '<div class="kbvk-label">Link JSON:</div>';
      const inpUrl = document.createElement('input');
      inpUrl.type = 'text';
      inpUrl.className = 'kbvk-input';
      inpUrl.style.flex = '1';
      inpUrl.placeholder = 'https://raw.githubusercontent.com/<ten>/<repo>/main/version.json';
      inpUrl.value = cfg.updateUrl;

      const btnSaveUrl = document.createElement('button');
      btnSaveUrl.className = 'kbvk-qbtn';
      btnSaveUrl.textContent = 'Lưu link';
      btnSaveUrl.onclick = () => {
        cfg.updateUrl = inpUrl.value.trim();
        saveSysCfg(cfg);
        showToast('✅ Đã lưu link cập nhật!');
      };
      rowUrl.append(inpUrl, btnSaveUrl);
      body.appendChild(rowUrl);

      const rowAuto = document.createElement('div');
      rowAuto.className = 'kbvk-row';
      const chkAuto = document.createElement('input');
      chkAuto.type = 'checkbox';
      chkAuto.id = 'kbvk-auto-chk';
      chkAuto.checked = cfg.autoCheck;
      chkAuto.onchange = () => {
        cfg.autoCheck = chkAuto.checked;
        saveSysCfg(cfg);
      };
      const lblAuto = document.createElement('label');
      lblAuto.htmlFor = 'kbvk-auto-chk';
      lblAuto.style.cssText = 'font-size:12.5px;color:#cbd5e1;cursor:pointer;';
      lblAuto.textContent = 'Tự động kiểm tra bản mới mỗi khi mở game';
      rowAuto.append(chkAuto, lblAuto);
      body.appendChild(rowAuto);

      const rowHotkey = document.createElement('div');
      rowHotkey.className = 'kbvk-row';
      rowHotkey.innerHTML = '<div class="kbvk-label">Phím tắt:</div>';
      const selHk = document.createElement('select');
      selHk.className = 'kbvk-select';
      HOTKEY_OPTIONS.forEach((opt) => {
        const o = document.createElement('option');
        o.value = opt.id; o.textContent = opt.label;
        if (opt.id === cfg.hotkey) o.selected = true;
        selHk.appendChild(o);
      });
      selHk.onchange = () => {
        cfg.hotkey = selHk.value;
        saveSysCfg(cfg);
        const fab = document.getElementById('btn-kho-bao-van-kiep');
        if (fab) fab.title = `Bấm để mở (${getHotkeyLabel(cfg.hotkey)}) · Giữ và kéo để đổi vị trí nút`;
        showToast(`⌨ Đã đổi phím tắt mở mod sang: ${getHotkeyLabel(cfg.hotkey)}`);
      };
      rowHotkey.appendChild(selHk);
      body.appendChild(rowHotkey);

      const updStatus = document.createElement('div');
      updStatus.className = 'kbvk-banner ' + (UPDATE_INFO.status === 'available' || UPDATE_INFO.status === 'installed' ? 'ok' : (UPDATE_INFO.status === 'error' ? 'err' : 'warn'));
      updStatus.innerHTML = `<div><b>Trạng thái cập nhật:</b> ${UPDATE_INFO.msg}${UPDATE_INFO.remote && UPDATE_INFO.remote.changelog ? '<br>📝 ' + UPDATE_INFO.remote.changelog : ''}</div>`;
      body.appendChild(updStatus);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Phiên bản hiện tại: v${MOD_VER} · Hỗ trợ cài đè trực tiếp qua IndexedDB của game.`;

      const btnGroup = document.createElement('div');
      btnGroup.style.cssText = 'display:flex;gap:8px;';

      const btnCheckUpd = document.createElement('button');
      btnCheckUpd.className = 'kbvk-qbtn';
      btnCheckUpd.textContent = '🔄 Kiểm tra bản mới';
      btnCheckUpd.onclick = async () => {
        cfg.updateUrl = inpUrl.value.trim();
        saveSysCfg(cfg);
        await checkModUpdate(false);
        renderModal();
      };
      btnGroup.appendChild(btnCheckUpd);

      if (UPDATE_INFO.status === 'available') {
        const btnInstall = document.createElement('button');
        btnInstall.className = 'kbvk-btn-primary';
        btnInstall.textContent = `⬇ Cài v${UPDATE_INFO.remote.version} ngay`;
        btnInstall.onclick = () => installModUpdate();
        btnGroup.appendChild(btnInstall);
      }

      footer.append(note, btnGroup);
    }

    modal.appendChild(body);
    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  }

  function mountButton(tt) {
    TT_REF = tt;
    const oldBtn = document.getElementById('btn-bang-tu-tien-pham');
    if (oldBtn) oldBtn.remove();
    if (document.getElementById('btn-kho-bao-van-kiep')) return;

    const btn = document.createElement('button');
    btn.id = 'btn-kho-bao-van-kiep';
    btn.textContent = '🎁 Kho Bảo Vạn Kiếp';
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '16px',
      left: '16px',
      zIndex: '99999',
      padding: '8px 14px',
      borderRadius: '10px',
      border: '1px solid #7dd3fc',
      background: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
      color: '#e0f2fe',
      fontWeight: 'bold',
      fontSize: '13px',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(0,0,0,0.4)'
    });
    // Khôi phục vị trí nút nổi nếu từng kéo thả
    try {
      const savedPos = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
      if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
        btn.style.bottom = 'auto';
        btn.style.left = Math.max(8, Math.min(window.innerWidth - 140, savedPos.left)) + 'px';
        btn.style.top = Math.max(8, Math.min(window.innerHeight - 44, savedPos.top)) + 'px';
      }
    } catch (_) {}

    btn.title = `Bấm để mở (${getHotkeyLabel(loadSysCfg().hotkey)}) · Giữ và kéo để đổi vị trí nút`;
    let dragStart = null;
    let dragged = false;
    btn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const rect = btn.getBoundingClientRect();
      dragStart = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top };
      dragged = false;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    });
    btn.addEventListener('pointermove', (e) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (!dragged && Math.hypot(dx, dy) > 5) dragged = true;
      if (dragged) {
        const nl = Math.max(4, Math.min(window.innerWidth - btn.offsetWidth - 4, dragStart.left + dx));
        const nt = Math.max(4, Math.min(window.innerHeight - btn.offsetHeight - 4, dragStart.top + dy));
        btn.style.bottom = 'auto';
        btn.style.left = nl + 'px';
        btn.style.top = nt + 'px';
      }
    });
    btn.addEventListener('pointerup', (e) => {
      if (!dragStart) return;
      if (dragged) {
        const rect = btn.getBoundingClientRect();
        try { localStorage.setItem(POS_KEY, JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) })); } catch (_) {}
      } else {
        renderModal();
      }
      dragStart = null;
      try { btn.releasePointerCapture(e.pointerId); } catch (_) {}
    });
    document.body.appendChild(btn);

    if (!window.__KBVK_HOTKEY_BOUND) {
      window.__KBVK_HOTKEY_BOUND = true;
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const ov = document.getElementById('kbvk-overlay');
          if (ov) { closeModal(); return; }
        }
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
        const hk = loadSysCfg().hotkey;
        if (matchHotkey(e, hk)) {
          e.preventDefault();
          const ov = document.getElementById('kbvk-overlay');
          if (ov) closeModal();
          else renderModal();
        }
      });
    }
  }

  (window.tuTienMods || (window.tuTienMods = [])).push({
    id: MOD_ID,
    name: MOD_NAME,
    version: MOD_VER,
    apiVersion: 1,
    ready(tt) {
      setTimeout(() => {
        try {
          mountButton(tt);
          const rep = checkGameApi(tt);
          if (rep.status === 'error') {
            showToast('🔴 Kho Bảo Vạn Kiếp: Phát hiện game đổi cấu trúc API! Bấm nút đỏ góc trái để xem.');
          }
          const cfg = loadSysCfg();
          if (cfg.autoCheck && cfg.updateUrl) {
            setTimeout(() => checkModUpdate(true), 2500);
          }
        } catch (e) {
          logSysError('ready', e);
        }
      }, 1200);
    }
  });
})();
