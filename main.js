(function () {
  'use strict';
  const MOD_ID = 'bang_tu_tien_pham';
  const MOD_NAME = 'Kho Bảo Vạn Kiếp · All-in-One';
  const MOD_VER = '3.4.1';
  const TARGET_GAME_VER = '0.3.6d';
  const TARGET_API_VER = 1;
  const CFG_KEY = 'mod:' + MOD_ID + ':sys_cfg';
  const FAV_KEY = 'mod:' + MOD_ID + ':favs';
  const POS_KEY = 'mod:' + MOD_ID + ':fab_pos';
  const KM_OPT_KEY = 'mod:' + MOD_ID + ':km_opt';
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
    { id: 'all', label: 'Tất cả' },
    { id: 'ngu_thu', label: '⚔ Ngự thú (xuất chiến)' },
    { id: 'linh_thu', label: '🐾 Linh thú' },
    { id: 'trung', label: '🪲 Trùng' },
    { id: 'hon', label: '👻 Hồn' },
    { id: 'thi', label: '🧟 Thi khôi' }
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

  const SYNERGY_MAP = {
    kim: ['thuy', 'bang', 'loi'],
    thuy: ['moc', 'bang'],
    moc: ['hoa', 'phong'],
    hoa: ['tho', 'loi'],
    tho: ['kim'],
    bang: ['thuy', 'kim', 'phong'],
    loi: ['hoa', 'kim', 'phong'],
    phong: ['moc', 'hoa', 'bang'],
    am: ['thuy', 'bang']
  };
  const CLASH_MAP = {
    kim: ['moc', 'hoa'],
    moc: ['tho', 'kim'],
    tho: ['thuy', 'moc', 'bang'],
    thuy: ['hoa', 'tho'],
    hoa: ['kim', 'thuy', 'bang'],
    bang: ['hoa', 'tho'],
    loi: ['tho', 'moc'],
    phong: ['tho', 'kim'],
    am: ['hoa', 'loi']
  };

  let TT_REF = null;
  const SYS_ERRORS = [];
  let LAST_API_REPORT = null;
  let UPDATE_INFO = { status: 'idle', msg: 'Chưa kiểm tra', remote: null };
  let UNDO_SNAPSHOT = null;
  let KM_HISTORY = [];
  let KM_PREVIEW = null;

  // ===== CHUẨN HÓA TÌM KIẾM =====
  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function matchSearch(query, ...fields) {
    const q = normText(query);
    if (!q) return true;
    const tokens = q.split(' ').filter(Boolean);
    const hay = normText(fields.filter(Boolean).join(' '));
    for (let i = 0; i < tokens.length; i++) {
      if (!hay.includes(tokens[i])) return false;
    }
    return true;
  }

  function fmtNumVi(n, dec) {
    const v = Number(n) || 0;
    return v.toLocaleString('vi-VN', {
      minimumFractionDigits: dec ? 1 : 0,
      maximumFractionDigits: dec ? 1 : 0
    });
  }

  // ===== LƯU CỤC BỘ =====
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

  function loadKmOpt() {
    try {
      const raw = JSON.parse(localStorage.getItem(KM_OPT_KEY) || '{}');
      return {
        pathElem: typeof raw.pathElem === 'string' ? raw.pathElem : 'bang',
        allowEvil: !!raw.allowEvil,
        allowClash: !!raw.allowClash,
        useBag: !!raw.useBag,
        keep: Array.isArray(raw.keep) ? raw.keep : [],
        ban: Array.isArray(raw.ban) ? raw.ban : []
      };
    } catch (_) {
      return { pathElem: 'bang', allowEvil: false, allowClash: false, useBag: false, keep: [], ban: [] };
    }
  }
  function saveKmOpt(opt) {
    try { localStorage.setItem(KM_OPT_KEY, JSON.stringify(opt)); } catch (_) {}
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
        binhCanh: nv.binhCanh,
        lichLuyen: nv.lichLuyen,
        thoNguyenThem: nv.thoNguyenThem,
        lifespanBonusPct: nv.lifespanBonusPct,
        breakthroughBonus: nv.breakthroughBonus,
        tucTue: nv.tucTue,
        oTuiThem: nv.oTuiThem,
        thuongThe: nv.thuongThe,
        fireToxin: nv.fireToxin,
        karmaDemon: nv.karmaDemon,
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
    return (Number(nv.tuiDo[id]) || 0) + (Number(nv.tuiDo[id + '~top']) || 0) + (Number(nv.tuiDo[id + '~low']) || 0);
  }

  function removeSingleItem(nv, id, qty) {
    if (!nv || !nv.tuiDo) return false;
    const keys = [id, id + '~top', id + '~low'];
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
      addCheck('nhanVat.kinhMach', !!(nv.kinhMach && Array.isArray(nv.kinhMach.mau)), nv.kinhMach ? 'OK' : 'Không đọc được lưới kinh mạch', false);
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
      ...rep.checks.map((c) => `${c.ok ? '[OK]' : (c.critical ? '[LỖI]' : '[CẢNH BÁO]')} ${c.name}: ${c.detail}`)
    ];
    if (SYS_ERRORS.length) {
      lines.push('--- Lỗi chạy thực tế ---');
      SYS_ERRORS.slice(0, 8).forEach((e) => lines.push(`[${e.time}] (${e.where}) ${e.msg}`));
    }
    return lines.join('\n');
  }

  // ===== TỰ ĐỘNG CẬP NHẬT MOD =====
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

      try { new Function(newJsText); } catch (syntaxErr) {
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
        if (!db.objectStoreNames.contains('mods')) throw new Error('Kho mod không có bảng "mods".');
        const cur = await idbTx(db, 'mods', 'readonly', (s) => s.get(MOD_ID));
        if (!cur) throw new Error('Mod chưa nằm trong kho IndexedDB.');
        const enc = new TextEncoder();
        const rec = Object.assign({}, cur, { id: MOD_ID, version: remote.version, updatedAt: Date.now() });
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
      alert('❌ Không thể tự cập nhật: ' + (e.message || e));
      return false;
    }
  }

  // ===== NÚT BẤM MỞ MOD GỌN ĐẸP (v3.4.1) =====
  function updateFabBadge() {
    const btn = document.getElementById('btn-kho-bao-van-kiep');
    if (!btn) return;
    const hasErr = (LAST_API_REPORT && LAST_API_REPORT.status === 'error') || SYS_ERRORS.length > 0;
    const hasUpd = UPDATE_INFO && UPDATE_INFO.status === 'available';

    if (hasErr) {
      btn.innerHTML = '<span class="kbvk-fab-dot err"></span><span>Kho Bảo</span>';
      btn.style.borderColor = 'rgba(248, 113, 113, 0.75)';
    } else if (hasUpd) {
      btn.innerHTML = '<span class="kbvk-fab-dot upd"></span><span>Kho Bảo</span>';
      btn.style.borderColor = 'rgba(74, 222, 128, 0.75)';
    } else {
      btn.innerHTML = '<span class="kbvk-fab-ico">✦</span><span>Kho Bảo</span>';
      btn.style.borderColor = 'rgba(125, 211, 252, 0.45)';
    }
  }

  const UI_STATE = {
    tab: 'kho_do',
    khoSub: 'all',
    famView: 'owned',
    radarSub: 'events',
    allType: 'all',
    allGrade: 'all',
    allSearch: '',
    allQty: 1,
    allMode: 'add',
    allQuality: '',
    allLimit: 100,
    allOwnedOnly: false,
    allFavOnly: false,
    itemElems: new Set(['bang']),
    minGrade: 1,
    maxGrade: 8,
    itemType: 'all',
    itemSearch: '',
    itemQty: 1,
    itemMode: 'add',
    itemQuality: '',
    itemOwnedOnly: false,
    itemFavOnly: false,
    cleanMinGrade: 1,
    cleanMaxGrade: 2,
    cleanType: 'all',
    famOwnedKind: 'all',
    famOwnedSearch: '',
    famElems: new Set(['bang']),
    famKind: 'all',
    famMinRealm: 4,
    famSearch: '',
    famTargetRealm: 5,
    famTargetStage: 3,
    famAptitude: 4,
    famQty: 1,
    kmTargetElem: 'bang',
    kmPickerMode: null,
    kmPickerSearch: '',
    radarSearch: '',
    npcSearch: '',
    npcLimit: 80
  };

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
    const pushEl = (val) => {
      if (!val) return;
      const k = normText(String(val)).replace(/\s+/g, '_');
      if (k && !res.includes(k)) res.push(k);
    };
    if (typeof obj.he === 'string') pushEl(obj.he);
    else if (Array.isArray(obj.he)) obj.he.forEach(pushEl);
    if (typeof obj.element === 'string') pushEl(obj.element);
    if (Array.isArray(obj.elements)) obj.elements.forEach(pushEl);
    if (typeof obj.nguyenTo === 'string') pushEl(obj.nguyenTo);
    return res;
  }

  function matchElementsStrict(obj, selectedSet) {
    if (selectedSet.has('all') || selectedSet.size === 0) return true;
    const elems = getObjElements(obj);
    if (elems.length === 0) return selectedSet.has('vo_sac');
    for (const e of elems) {
      if (selectedSet.has(e)) return true;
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
    return keys.map((k) => ({ id: k, label: (TYPE_LABELS[k] || k) + ' (' + counts[k] + ')', count: counts[k] }));
  }

  function getAllFilteredItems(ctx, nv) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return [];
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
      if (!matchSearch(UI_STATE.allSearch, ten, id)) return;
      const elems = getObjElements(it);
      list.push({ id, it, ten, pham: p, cat: getItemCategory(id, it), elems: elems.length ? elems : ['vo_sac'], fav: FAV_SET.has(id) });
    });
    list.sort((a, b) => (b.fav - a.fav) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    return list;
  }

  function getFilteredItemsByElem(ctx, nv) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return [];
    const list = [];
    itemsMap.forEach((it, id) => {
      if (!id || !it) return;
      if (UI_STATE.itemFavOnly && !FAV_SET.has(id)) return;
      if (UI_STATE.itemOwnedOnly && getOwnedQty(nv, id) <= 0) return;
      const p = Number(it.pham) || 1;
      if (p < UI_STATE.minGrade || p > UI_STATE.maxGrade) return;
      if (!matchElementsStrict(it, UI_STATE.itemElems)) return;
      if (!matchItemType(id, it, UI_STATE.itemType)) return;
      const ten = String(it.ten || id);
      if (!matchSearch(UI_STATE.itemSearch, ten, id)) return;
      const elems = getObjElements(it);
      list.push({ id, it, ten, pham: p, elems: elems.length ? elems : ['vo_sac'], fav: FAV_SET.has(id) });
    });
    list.sort((a, b) => (b.fav - a.fav) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    return list;
  }

  function getProtectedItemIds(nv, ctx) {
    const locked = new Set();
    if (!nv) return locked;
    if (Array.isArray(nv.lockedItems)) nv.lockedItems.forEach((id) => locked.add(String(id).split('~')[0]));
    FAV_SET.forEach((id) => locked.add(String(id).split('~')[0]));
    if (nv.trangBi && typeof nv.trangBi === 'object') {
      Object.values(nv.trangBi).forEach((id) => { if (id) locked.add(String(id).split('~')[0]); });
    }
    if (nv.kinhMach && Array.isArray(nv.kinhMach.manh)) {
      nv.kinhMach.manh.forEach((m) => { if (m && m.item) locked.add(String(m.item).split('~')[0]); });
    }
    if (nv.fire && nv.fire.id) locked.add(String(nv.fire.id).split('~')[0]);
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (itemsMap && nv.tuiDo) {
      Object.keys(nv.tuiDo).forEach((rawKey) => {
        const base = rawKey.split('~')[0];
        const it = itemsMap.get(base);
        if (it && (it.loai === 'nhiem_vu' || it.quest || it.khongBan)) locked.add(base);
      });
    }
    return locked;
  }

  function getCleanableItems(ctx, nv) {
    if (!nv || !nv.tuiDo) return [];
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const locked = getProtectedItemIds(nv, ctx);
    const list = [];
    Object.keys(nv.tuiDo).forEach((rawKey) => {
      const qty = Number(nv.tuiDo[rawKey]) || 0;
      if (qty <= 0) return;
      const base = rawKey.split('~')[0];
      if (locked.has(base)) return;
      const it = itemsMap && typeof itemsMap.get === 'function' ? itemsMap.get(base) : null;
      const pham = it ? (Number(it.pham) || 1) : 1;
      if (pham < UI_STATE.cleanMinGrade || pham > UI_STATE.cleanMaxGrade) return;
      if (UI_STATE.cleanType !== 'all' && !matchItemType(base, it, UI_STATE.cleanType)) return;
      list.push({ rawKey, base, qty, pham, ten: (it && it.ten) || rawKey, cat: getItemCategory(base, it) });
    });
    list.sort((a, b) => a.pham - b.pham || a.ten.localeCompare(b.ten, 'vi'));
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

  function isFamiliarDeployed(nv, famId) {
    if (!nv || !famId) return false;
    if (nv.petSlot === famId) return true;
    if (Array.isArray(nv.familiarSlots) && nv.familiarSlots.includes(famId)) return true;
    return false;
  }

  function maxFamiliarFull(fam) {
    if (!fam) return;
    fam.realm = 5;
    fam.stage = 3;
    fam.aptitude = 4;
    fam.bond = 100;
    fam.temper = 'hien';
    const curSkills = Array.isArray(fam.skills) ? fam.skills.length : 0;
    const curTraits = Array.isArray(fam.traits) ? fam.traits.length : 0;
    fam.skillSlots = Math.max(3, curSkills, Number(fam.skillSlots) || 0);
    fam.traitSlots = Math.max(3, curTraits, Number(fam.traitSlots) || 0);
    if (!Array.isArray(fam.passives) || fam.passives.length === 0) {
      fam.passives = [{ id: 'might', tier: 4 }, { id: 'agile', tier: 4 }, { id: 'resolve', tier: 4 }];
    } else {
      fam.passives.forEach((p) => { if (p && typeof p === 'object') p.tier = Math.max(4, Number(p.tier) || 0); });
    }
    if (fam.kind === 'trung') fam.swarm = 100;
  }

  function getFilteredFamiliars(ctx) {
    const enemiesMap = ctx && ctx.content && ctx.content.enemies;
    if (!enemiesMap) return [];
    const list = [];
    enemiesMap.forEach((en, id) => {
      if (!id || !en) return;
      const kind = detectFamKind(id, en);
      if (!kind) return;
      if (UI_STATE.famKind !== 'all' && UI_STATE.famKind !== 'ngu_thu' && kind !== UI_STATE.famKind) return;
      const cg = Number(en.canhGioi ?? en.realm ?? en.bac ?? 0);
      if (cg < UI_STATE.famMinRealm) return;
      if (!matchElementsStrict(en, UI_STATE.famElems)) return;
      const ten = String(en.ten || id);
      if (!matchSearch(UI_STATE.famSearch, ten, id)) return;
      const elems = getObjElements(en);
      list.push({ id, en, ten, kind, cg, elems: elems.length ? elems : ['vo_sac'] });
    });
    list.sort((a, b) => b.cg - a.cg || a.ten.localeCompare(b.ten, 'vi'));
    return list;
  }

  function addSingleItem(nv, id, qty, mode, qualitySuffix) {
    const finalId = qualitySuffix && !id.includes('~') ? (id + qualitySuffix) : id;
    const cur = Number(nv.tuiDo[finalId]) || 0;
    const n = Math.max(1, Math.floor(Number(qty) || 1));
    if (mode === 'min') {
      if (cur < n) { nv.tuiDo[finalId] = n; return true; }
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
        passives: [{ id: 'might', tier: 4 }, { id: 'agile', tier: 4 }, { id: 'resolve', tier: 4 }]
      };
      if (item.kind === 'trung') fam.swarm = 100;
      nv.familiars.push(fam);
    }
    return n;
  }

  // ===== TỰ XẾP KINH MẠCH TỐI ƯU + SO SÁNH CHỈ SỐ THỰC CHIẾN (v3.4.1) =====
  const KM_GRID_N = 11;

  function parseItemShape(it) {
    if (!it) return null;
    const raw = it.hinh || it.shape || it.o || it.cells || it.manh || it.grid;
    if (Array.isArray(raw) && raw.length > 0) {
      if (Array.isArray(raw[0]) && typeof raw[0][0] === 'number' && raw[0].length === 2 && raw.every((c) => Array.isArray(c) && c.length === 2)) {
        const isMatrix = raw.every((r) => r.every((v) => v === 0 || v === 1)) && raw.length === 2 && (raw[0][0] === 0 || raw[0][1] === 0 || raw[1][0] === 0 || raw[1][1] === 0) && raw.some((r) => r[0] === 1 || r[1] === 1);
        if (!isMatrix) return normalizeCells(raw.map((c) => [c[0], c[1]]));
      }
      if (typeof raw[0] === 'object' && raw[0] !== null && 'x' in raw[0] && 'y' in raw[0]) {
        return normalizeCells(raw.map((c) => [Number(c.x) || 0, Number(c.y) || 0]));
      }
      if (Array.isArray(raw[0])) {
        const pts = [];
        for (let y = 0; y < raw.length; y++) {
          for (let x = 0; x < raw[y].length; x++) {
            if (raw[y][x]) pts.push([x, y]);
          }
        }
        if (pts.length) return normalizeCells(pts);
      }
      if (typeof raw[0] === 'string') {
        const pts = [];
        for (let y = 0; y < raw.length; y++) {
          for (let x = 0; x < raw[y].length; x++) {
            if (raw[y][x] !== '.' && raw[y][x] !== ' ' && raw[y][x] !== '0') pts.push([x, y]);
          }
        }
        if (pts.length) return normalizeCells(pts);
      }
    }
    if (it.w && it.h) {
      const pts = [];
      for (let y = 0; y < Number(it.h); y++) {
        for (let x = 0; x < Number(it.w); x++) pts.push([x, y]);
      }
      if (pts.length) return normalizeCells(pts);
    }
    return null;
  }

  function normalizeCells(pts) {
    let minX = Infinity, minY = Infinity;
    pts.forEach(([x, y]) => { if (x < minX) minX = x; if (y < minY) minY = y; });
    return pts.map(([x, y]) => [x - minX, y - minY]);
  }

  function rotateCells(cells, rot) {
    let cur = cells.map(([x, y]) => [x, y]);
    const r = ((rot % 4) + 4) % 4;
    for (let i = 0; i < r; i++) cur = cur.map(([x, y]) => [-y, x]);
    return normalizeCells(cur);
  }

  function isEvilItem(id, it) {
    if (!it) return false;
    if (it.ta || it.isEvil || it.phe === 'ta' || it.path === 'ta') return true;
    if (Array.isArray(it.tags) && it.tags.some((t) => /ta|ma_dao|evil|huyet_sat|quy_dao/.test(String(t)))) return true;
    const text = normText((it.ten || '') + ' ' + id);
    return /\b(ma|huyet|quy|am_ti|le_quy|cot_lao|cuu_cot|phe_than|thon_huyet)\b/.test(text);
  }

  function isMeridianEquippable(id, it) {
    if (!it) return false;
    const loai = String(it.loai || '');
    if (/cong_phap|phap_khi|tran_ban/.test(loai)) return true;
    return parseItemShape(it) !== null;
  }

  function isValidKmCell(km, x, y) {
    if (x < 0 || y < 0 || x >= KM_GRID_N || y >= KM_GRID_N) return false;
    if (x === 5 && y === 5) return false;
    if (Math.abs(x - 5) + Math.abs(y - 5) > 8) return false;
    const idx = y * KM_GRID_N + x;
    if (Array.isArray(km.trangThai) && km.trangThai[idx] !== 'thong') return false;
    return true;
  }

  function extractItemCombatStats(it) {
    const out = { linhLuc: 0, tocDo: 0, khiHuyet: 0, hoThe: 0, dotPha: 0, khangTamMa: 0, uyLuc: 0 };
    if (!it) return out;
    const bags = [it, it.chiSo, it.stats, it.buff, it.hieuUng, it.effects, it.passive].filter((b) => b && typeof b === 'object');
    const pick = (keys) => {
      for (const b of bags) {
        for (const k of keys) {
          if (typeof b[k] === 'number' && !Number.isNaN(b[k])) return b[k];
        }
      }
      return 0;
    };
    const toPct = (v) => (Math.abs(v) > 0 && Math.abs(v) <= 2 ? v * 100 : v);

    out.linhLuc = pick(['linhLuc', 'phapLuc', 'mp', 'spirit', 'mana', 'linh_luc']);
    out.tocDo = pick(['tocDo', 'speed', 'thanPhap', 'toc_do']);
    out.khiHuyet = toPct(pick(['khiHuyetPct', 'khiHuyet', 'hpPct', 'khi_huyet', 'hp']));
    out.hoThe = toPct(pick(['hoThePct', 'hoThe', 'defPct', 'ho_the', 'giap']));
    out.dotPha = toPct(pick(['dotPhaPct', 'dotPha', 'breakthrough', 'dot_pha']));
    out.khangTamMa = toPct(pick(['khangTamMaPct', 'khangTamMa', 'antiDemon', 'khang_tam_ma']));
    out.uyLuc = pick(['uyLuc', 'power', 'satThuong', 'dmg', 'damage', 'uy_luc']);

    // Nếu item có mảng chieu / skills chứa uyLuc
    if (out.uyLuc === 0 && Array.isArray(it.chieu)) {
      it.chieu.forEach((c) => {
        if (c && typeof c === 'object') {
          out.uyLuc += Number(c.uyLuc || c.satThuong || c.power || c.dmg || 0);
        }
      });
    }
    return out;
  }

  function evaluateMeridianLayout(km, placements, itemsMap, pathElem) {
    const mau = Array.isArray(km.mau) ? km.mau : [];
    const huyetSet = new Set(Array.isArray(km.huyetGoc) ? km.huyetGoc : []);
    const cellOwner = new Array(KM_GRID_N * KM_GRID_N).fill(-1);
    const pieceElems = [];
    const pieceColorOk = [];
    const pieceItems = [];
    let totalCells = 0;
    let colorMatches = 0;
    let huyetHits = 0;
    let gradeScore = 0;

    placements.forEach((p, pi) => {
      const base = String(p.item).split('~')[0];
      const it = itemsMap && itemsMap.get(base);
      const shape = parseItemShape(it) || [[0, 0]];
      const cells = rotateCells(shape, p.xoay || 0);
      const elems = getObjElements(it);
      const mainEl = elems[0] || 'vo_sac';
      pieceElems.push(mainEl);
      pieceItems.push(it);
      const pham = it ? (Number(it.pham) || 1) : 1;
      gradeScore += pham * (mainEl === pathElem ? 22 : (mainEl === 'vo_sac' ? 12 : 10));
      let matchCnt = 0;
      cells.forEach(([dx, dy]) => {
        const cx = p.x + dx;
        const cy = p.y + dy;
        if (cx >= 0 && cy >= 0 && cx < KM_GRID_N && cy < KM_GRID_N) {
          const idx = cy * KM_GRID_N + cx;
          cellOwner[idx] = pi;
          totalCells++;
          if (huyetSet.has(idx)) huyetHits++;
          if (mau[idx] && (mau[idx] === mainEl || mau[idx] === 'vo_sac' || mainEl === 'vo_sac')) matchCnt++;
        }
      });
      const fullColor = matchCnt === cells.length && mainEl !== 'vo_sac';
      pieceColorOk.push(fullColor);
      if (fullColor) colorMatches++;
    });

    const pairs = new Set();
    const synPerPiece = new Array(placements.length).fill(0);
    const clashPerPiece = new Array(placements.length).fill(0);
    let synergyCount = 0;
    let clashCount = 0;
    const dirs = [[1, 0], [0, 1]];
    for (let y = 0; y < KM_GRID_N; y++) {
      for (let x = 0; x < KM_GRID_N; x++) {
        const a = cellOwner[y * KM_GRID_N + x];
        if (a < 0) continue;
        for (const [dx, dy] of dirs) {
          const nx = x + dx, ny = y + dy;
          if (nx >= KM_GRID_N || ny >= KM_GRID_N) continue;
          const b = cellOwner[ny * KM_GRID_N + nx];
          if (b < 0 || b === a) continue;
          const key = a < b ? `${a}_${b}` : `${b}_${a}`;
          if (pairs.has(key)) continue;
          pairs.add(key);
          const ea = pieceElems[a], eb = pieceElems[b];
          if (ea === 'vo_sac' || eb === 'vo_sac') continue;
          if ((SYNERGY_MAP[ea] && SYNERGY_MAP[ea].includes(eb)) || (SYNERGY_MAP[eb] && SYNERGY_MAP[eb].includes(ea)) || ea === eb) {
            synergyCount++;
            synPerPiece[a]++;
            synPerPiece[b]++;
          } else if ((CLASH_MAP[ea] && CLASH_MAP[ea].includes(eb)) || (CLASH_MAP[eb] && CLASH_MAP[eb].includes(ea))) {
            clashCount++;
            clashPerPiece[a]++;
            clashPerPiece[b]++;
          }
        }
      }
    }

    // Tổng hợp 7 chỉ số thực chiến của bộ kinh mạch
    const stats = { linhLuc: 0, tocDo: 0, khiHuyet: 0, hoThe: 0, dotPha: 0, khangTamMa: 0, uyLuc: 0 };
    placements.forEach((_, pi) => {
      const st = extractItemCombatStats(pieceItems[pi]);
      const cMult = pieceColorOk[pi] ? 1.3 : 1.0;
      const sMult = synPerPiece[pi] > 0 ? (1 + Math.min(0.35, synPerPiece[pi] * 0.12)) : 1.0;
      const kMult = clashPerPiece[pi] > 0 ? Math.max(0.6, 1 - clashPerPiece[pi] * 0.15) : 1.0;
      const mult = cMult * sMult * kMult;
      stats.linhLuc += st.linhLuc * mult;
      stats.tocDo += st.tocDo * mult;
      stats.khiHuyet += st.khiHuyet * mult;
      stats.hoThe += st.hoThe * mult;
      stats.dotPha += st.dotPha * mult;
      stats.khangTamMa += st.khangTamMa * mult;
      stats.uyLuc += st.uyLuc * mult;
    });

    const totalScore = Math.round(totalCells * 10 + colorMatches * 35 + synergyCount * 22 + huyetHits * 40 + gradeScore - clashCount * 50);
    return {
      totalCells,
      pieceCount: placements.length,
      colorMatches,
      synergyCount,
      clashCount,
      huyetHits,
      totalScore,
      stats
    };
  }

  function runMeridianOptimizer(nv, ctx, opt) {
    const km = nv && nv.kinhMach;
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!km || !itemsMap) return { error: 'Không tìm thấy dữ liệu kinh mạch hoặc vật phẩm.' };

    const curManh = Array.isArray(km.manh) ? km.manh : [];
    const keepSet = new Set(opt.keep || []);
    const banSet = new Set(opt.ban || []);

    const poolMap = new Map();
    const addCandidate = (rawId) => {
      if (!rawId) return;
      const base = String(rawId).split('~')[0];
      if (banSet.has(base) || poolMap.has(base)) return;
      const it = itemsMap.get(base);
      if (!it || !isMeridianEquippable(base, it)) return;
      const shape = parseItemShape(it);
      if (!shape) return;
      const evil = isEvilItem(base, it);
      if (!opt.allowEvil && evil && !keepSet.has(base)) return;
      const elems = getObjElements(it);
      const mainEl = elems[0] || 'vo_sac';
      const isClashPath = !opt.allowClash && CLASH_MAP[opt.pathElem] && CLASH_MAP[opt.pathElem].includes(mainEl);
      if (isClashPath && !keepSet.has(base)) return;

      const pham = Number(it.pham) || 1;
      let priority = pham * 100 + shape.length * 15;
      if (keepSet.has(base)) priority += 100000;
      else if (mainEl === opt.pathElem) priority += 2000;
      else if (SYNERGY_MAP[opt.pathElem] && SYNERGY_MAP[opt.pathElem].includes(mainEl)) priority += 900;
      else if (mainEl === 'vo_sac') priority += 400;

      poolMap.set(base, { rawId, base, it, shape, mainEl, pham, priority, isKeep: keepSet.has(base) });
    };

    curManh.forEach((m) => m && addCandidate(m.item));
    if (opt.useBag && nv.tuiDo) {
      Object.keys(nv.tuiDo).forEach((k) => { if ((Number(nv.tuiDo[k]) || 0) > 0) addCandidate(k); });
    }

    const candidates = [...poolMap.values()];
    if (candidates.length === 0) {
      return { error: 'Không đọc được hình dạng (shape) của mảnh kinh mạch từ API game hiện tại nên không thể tự xếp an toàn.' };
    }

    candidates.sort((a, b) => b.priority - a.priority || b.shape.length - a.shape.length);

    const mau = Array.isArray(km.mau) ? km.mau : [];
    const huyetSet = new Set(Array.isArray(km.huyetGoc) ? km.huyetGoc : []);
    const occ = new Array(KM_GRID_N * KM_GRID_N).fill(-1);
    const placedElems = [];
    const placements = [];

    for (const cand of candidates) {
      let best = null;
      for (let rot = 0; rot < 4; rot++) {
        const cells = rotateCells(cand.shape, rot);
        for (let y = 0; y < KM_GRID_N; y++) {
          for (let x = 0; x < KM_GRID_N; x++) {
            let ok = true;
            let colorHit = 0;
            let huyetHit = 0;
            let synHit = 0;
            let clashHit = 0;
            const neighborSeen = new Set();

            for (let i = 0; i < cells.length; i++) {
              const cx = x + cells[i][0];
              const cy = y + cells[i][1];
              if (!isValidKmCell(km, cx, cy)) { ok = false; break; }
              const idx = cy * KM_GRID_N + cx;
              if (occ[idx] !== -1) { ok = false; break; }
              if (mau[idx] && (mau[idx] === cand.mainEl || (cand.mainEl === 'vo_sac' && mau[idx] === opt.pathElem))) colorHit++;
              if (huyetSet.has(idx)) huyetHit++;
              const nb = [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]];
              for (const [nx, ny] of nb) {
                if (nx < 0 || ny < 0 || nx >= KM_GRID_N || ny >= KM_GRID_N) continue;
                const oIdx = occ[ny * KM_GRID_N + nx];
                if (oIdx >= 0 && !neighborSeen.has(oIdx)) {
                  neighborSeen.add(oIdx);
                  const oe = placedElems[oIdx];
                  if (oe !== 'vo_sac' && cand.mainEl !== 'vo_sac') {
                    if (oe === cand.mainEl || (SYNERGY_MAP[cand.mainEl] && SYNERGY_MAP[cand.mainEl].includes(oe))) synHit++;
                    else if (CLASH_MAP[cand.mainEl] && CLASH_MAP[cand.mainEl].includes(oe)) clashHit++;
                  }
                }
              }
            }
            if (!ok) continue;
            if (!opt.allowClash && clashHit > 0 && !cand.isKeep) continue;

            const score = colorHit * 28 + (colorHit === cells.length ? 30 : 0) + synHit * 22 + huyetHit * 35 - clashHit * 60 + neighborSeen.size * 5;
            if (!best || score > best.score) best = { x, y, xoay: rot, cells, score };
          }
        }
      }

      if (best) {
        const pi = placements.length;
        best.cells.forEach(([dx, dy]) => { occ[(best.y + dy) * KM_GRID_N + (best.x + dx)] = pi; });
        placedElems.push(cand.mainEl);
        placements.push({ item: cand.rawId, x: best.x, y: best.y, xoay: best.xoay });
      }
    }

    const before = evaluateMeridianLayout(km, curManh, itemsMap, opt.pathElem);
    const after = evaluateMeridianLayout(km, placements, itemsMap, opt.pathElem);
    const oldIds = new Set(curManh.map((m) => String(m.item).split('~')[0]));
    const newIds = new Set(placements.map((m) => String(m.item).split('~')[0]));
    const addedNames = [...newIds].filter((id) => !oldIds.has(id)).map((id) => (itemsMap.get(id) && itemsMap.get(id).ten) || id);
    const removedNames = [...oldIds].filter((id) => !newIds.has(id)).map((id) => (itemsMap.get(id) && itemsMap.get(id).ten) || id);

    return { placements, before, after, addedNames, removedNames };
  }

  // ===== ĐỌC TÊN ĐỊA ĐIỂM / TÔNG MÔN & ĐỊNH VỊ BẢN ĐỒ GAME (v3.4.1) =====
  function lookupMapObj(container, key) {
    if (!container || !key) return null;
    if (typeof container.get === 'function') return container.get(key) || null;
    if (typeof container === 'object') return container[key] || null;
    return null;
  }

  function resolvePlaceName(run, ctx, slotId) {
    if (!slotId) return '?';
    try {
      if (run && run.tongMon && run.tongMon.slot === slotId) {
        const tn = run.tongMon.ten || run.tongMon.name;
        if (tn) return tn;
      }
      const sources = [
        ctx && ctx.world && ctx.world.slots,
        ctx && ctx.world && ctx.world.nodes,
        ctx && ctx.world && ctx.world.places,
        ctx && ctx.world && ctx.world.factions,
        ctx && ctx.world && ctx.world.bySlot,
        ctx && ctx.map && ctx.map.slots,
        ctx && ctx.map && ctx.map.nodes,
        ctx && ctx.map && ctx.map.places,
        ctx && ctx.places,
        ctx && ctx.nodes,
        ctx && ctx.factions,
        ctx && ctx.content && ctx.content.places,
        ctx && ctx.content && ctx.content.factions,
        ctx && ctx.content && ctx.content.tongMon,
        run && run.nodes,
        run && run.factionLive
      ];
      for (const src of sources) {
        const obj = lookupMapObj(src, slotId);
        if (!obj || typeof obj !== 'object') continue;
        const n = obj.ten || obj.name || obj.title || obj.label || obj.factionName || obj.placeName || (obj.faction && (obj.faction.ten || obj.faction.name));
        if (n && typeof n === 'string' && n !== slotId) return n;
        const fid = obj.factionId || obj.tongMonId || obj.id;
        if (fid && fid !== slotId) {
          const fObj = lookupMapObj(ctx && ctx.content && ctx.content.factions, fid)
            || lookupMapObj(ctx && ctx.world && ctx.world.factions, fid);
          if (fObj && (fObj.ten || fObj.name)) return fObj.ten || fObj.name;
        }
      }
    } catch (_) {}
    return slotId;
  }

  function focusSlotOnGameMap(slotId, placeName) {
    closeModal();
    let handled = false;
    try {
      const t = TT_REF;
      const tryCall = (obj, fns) => {
        if (!obj) return false;
        for (const fn of fns) {
          if (typeof obj[fn] === 'function') {
            try {
              obj[fn](slotId);
              return true;
            } catch (_) {}
          }
        }
        return false;
      };
      handled = tryCall(t && t.ui, ['focusSlot', 'focusNode', 'panToSlot', 'panTo', 'selectSlot', 'highlightSlot', 'openMapAt'])
        || tryCall(t && t.map, ['focus', 'focusSlot', 'panTo', 'highlight', 'select'])
        || tryCall(t && t.game, ['focusSlot', 'focusNode', 'panToSlot', 'selectSlot']);
    } catch (_) {}

    // Fallback: tìm trực tiếp phần tử địa điểm trên DOM/SVG bản đồ game và căn giữa + hiện vòng tròn định vị
    if (!handled) {
      try {
        const selectors = [
          `[data-slot="${slotId}"]`,
          `[data-node="${slotId}"]`,
          `[data-id="${slotId}"]`
        ];
        let el = null;
        for (const s of selectors) {
          el = document.querySelector(s);
          if (el) break;
        }
        if (!el && placeName && placeName !== slotId) {
          const q = normText(placeName);
          const labels = document.querySelectorAll('svg text, .map-node, .map-label, [class*="map"] button, [class*="map"] span');
          for (const node of labels) {
            if (normText(node.textContent) === q) { el = node; break; }
          }
        }
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const ring = document.createElement('div');
            ring.className = 'kbvk-map-ping';
            ring.style.left = (rect.left + rect.width / 2) + 'px';
            ring.style.top = (rect.top + rect.height / 2) + 'px';
            document.body.appendChild(ring);
            setTimeout(() => ring.remove(), 4500);
            handled = true;
          }
        }
      } catch (_) {}
    }

    try {
      window.dispatchEvent(new CustomEvent('tt:focus-slot', { detail: { slot: slotId, place: placeName } }));
    } catch (_) {}

    if (handled) {
      showToast(`🧭 Đã định vị ${placeName} trên bản đồ!`);
    } else {
      showToast(`🧭 Mục tiêu: ${placeName} (${slotId}) — Hãy mở Bản đồ (M) để xem vị trí!`);
    }
  }

  function scanRadarEvents(run, ctx) {
    const out = [];
    if (!run) return out;
    const now = Number(run.nam) || 0;
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const evMap = ctx && ctx.content && ctx.content.events;

    if (run.nodes && typeof run.nodes === 'object') {
      Object.keys(run.nodes).forEach((slot) => {
        const node = run.nodes[slot];
        if (!node || !node.encounter) return;
        const evId = node.encounter;
        const evObj = evMap && typeof evMap.get === 'function' ? evMap.get(evId) : null;
        const evName = (evObj && (evObj.ten || evObj.title || evObj.name)) || evId;
        const rem = node.hetHanNam ? Math.max(0, Number(node.hetHanNam) - now) : null;
        const rewards = [];
        if (node.vars && typeof node.vars === 'object') {
          ['bao', 'dan', 'vat', 'item', 'reward'].forEach((k) => {
            const v = node.vars[k];
            if (typeof v === 'string' && v.startsWith('item.')) {
              const it = itemsMap && itemsMap.get(v);
              rewards.push((it && it.ten) || v);
            }
          });
        }
        out.push({
          kind: 'event',
          slot,
          place: resolvePlaceName(run, ctx, slot),
          title: evName,
          reward: rewards.join(', ') || 'Ngẫu nhiên / Cơ duyên',
          remainYears: rem
        });
      });
    }

    if (run.noiChon && typeof run.noiChon === 'object') {
      Object.keys(run.noiChon).forEach((slot) => {
        const nc = run.noiChon[slot];
        if (!nc) return;
        const lots = (nc.dauGia && nc.dauGia.lots) || (nc.auctionHouse && nc.auctionHouse.lots);
        if (Array.isArray(lots) && lots.length > 0) {
          const openLots = lots.filter((l) => !l.result);
          if (openLots.length > 0) {
            const topItems = openLots.slice(-3).map((l) => {
              const it = itemsMap && itemsMap.get(l.itemId);
              return (it && it.ten) || l.itemId;
            });
            out.push({
              kind: 'auction',
              slot,
              place: resolvePlaceName(run, ctx, slot),
              title: `🏛 Đấu Giá Hội (${openLots.length} lô mở)`,
              reward: topItems.join(', '),
              remainYears: null
            });
          }
        }
      });
    }

    out.sort((a, b) => {
      if (a.remainYears !== null && b.remainYears !== null) return a.remainYears - b.remainYears;
      if (a.remainYears !== null) return -1;
      if (b.remainYears !== null) return 1;
      return a.place.localeCompare(b.place, 'vi');
    });
    return out;
  }

  function scanRadarSects(run, ctx) {
    const out = [];
    if (!run || !run.factionLive) return out;
    const mySlot = run.tongMon && run.tongMon.slot;
    Object.keys(run.factionLive).forEach((slot) => {
      const f = run.factionLive[slot];
      if (!f || typeof f !== 'object') return;
      const head = String(f.head || '').split(':').pop() || 'Chưa rõ';
      const power = Math.round(Number(f.p) || 0);
      const isMine = slot === mySlot;
      const resolved = resolvePlaceName(run, ctx, slot);
      out.push({
        slot,
        place: resolved,
        head,
        power,
        traits: Array.isArray(f.traits) ? f.traits.join(', ') : '',
        isMine
      });
    });
    out.sort((a, b) => (b.isMine - a.isMine) || (b.power - a.power));
    return out;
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
      #btn-kho-bao-van-kiep {
        position: fixed; bottom: 14px; left: 14px; z-index: 99999;
        display: inline-flex; align-items: center; gap: 6px;
        padding: 6px 12px; border-radius: 999px;
        border: 1px solid rgba(125, 211, 252, 0.45);
        background: rgba(15, 23, 42, 0.86);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        color: #e0f2fe; font-weight: 700; font-size: 12px; letter-spacing: 0.2px;
        cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.42);
        transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      }
      #btn-kho-bao-van-kiep:hover {
        transform: translateY(-1px);
        border-color: #7dd3fc;
        box-shadow: 0 6px 18px rgba(56, 189, 248, 0.28);
      }
      .kbvk-fab-ico { color: #38bdf8; font-size: 13px; line-height: 1; }
      .kbvk-fab-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
      .kbvk-fab-dot.upd { background: #4ade80; box-shadow: 0 0 8px #4ade80; }
      .kbvk-fab-dot.err { background: #f87171; box-shadow: 0 0 8px #f87171; }
      @keyframes kbvkPingAnim {
        0% { transform: translate(-50%, -50%) scale(0.6); opacity: 1; }
        70% { transform: translate(-50%, -50%) scale(1.35); opacity: 0.45; }
        100% { transform: translate(-50%, -50%) scale(1.7); opacity: 0; }
      }
      .kbvk-map-ping {
        position: fixed; z-index: 100001; pointer-events: none;
        width: 46px; height: 46px; border-radius: 50%;
        border: 3px solid #facc15; box-shadow: 0 0 16px rgba(250, 204, 21, 0.85);
        animation: kbvkPingAnim 1.4s ease-out infinite;
      }
      #kbvk-overlay {
        position: fixed; inset: 0; z-index: 100000;
        background: rgba(2, 6, 23, 0.74);
        display: flex; align-items: center; justify-content: center;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      }
      #kbvk-modal {
        width: min(760px, 96vw); max-height: 91vh;
        background: #0f172a; color: #e2e8f0;
        border: 1px solid #334155; border-radius: 14px;
        display: flex; flex-direction: column; overflow: hidden;
        box-shadow: 0 20px 50px rgba(0,0,0,0.68);
      }
      .kbvk-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 11px 16px; background: #1e293b; border-bottom: 1px solid #334155;
      }
      .kbvk-title { font-weight: 700; font-size: 15px; color: #7dd3fc; }
      .kbvk-close {
        background: transparent; border: none; color: #94a3b8;
        font-size: 18px; cursor: pointer; padding: 2px 8px; border-radius: 6px;
      }
      .kbvk-close:hover { background: #334155; color: #fff; }
      .kbvk-tabs { display: flex; gap: 5px; padding: 9px 14px 0; background: #0f172a; flex-wrap: wrap; }
      .kbvk-tab {
        flex: 1; min-width: 96px; padding: 8px 6px; border: 1px solid #334155; border-bottom: none;
        border-radius: 8px 8px 0 0; background: #1e293b; color: #94a3b8;
        cursor: pointer; font-weight: 600; font-size: 12.5px; text-align: center;
      }
      .kbvk-tab.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
      .kbvk-body { padding: 12px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
      .kbvk-row { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
      .kbvk-label { font-size: 12px; color: #94a3b8; min-width: 68px; font-weight: 600; }
      .kbvk-chips { display: flex; flex-wrap: wrap; gap: 5px; flex: 1; max-height: 88px; overflow-y: auto; }
      .kbvk-chip {
        padding: 4px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600;
        border: 1px solid #334155; background: #1e293b; color: #cbd5e1; cursor: pointer;
      }
      .kbvk-chip.active { background: #0369a1; border-color: #7dd3fc; color: #fff; }
      .kbvk-select, .kbvk-input {
        background: #1e293b; color: #f1f5f9; border: 1px solid #334155;
        border-radius: 7px; padding: 5px 9px; font-size: 12.5px;
      }
      .kbvk-input[type="number"] { width: 78px; text-align: center; }
      .kbvk-qbtn {
        background: #1e293b; color: #7dd3fc; border: 1px solid #334155;
        border-radius: 6px; padding: 4px 8px; font-size: 12px; cursor: pointer; font-weight: 600;
      }
      .kbvk-qbtn:hover { background: #334155; }
      .kbvk-list {
        border: 1px solid #334155; border-radius: 8px; background: #020617;
        max-height: 255px; overflow-y: auto; padding: 4px;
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
        padding: 11px 16px; background: #1e293b; border-top: 1px solid #334155;
      }
      .kbvk-btn-primary {
        background: linear-gradient(135deg, #0284c7, #0369a1);
        color: #fff; border: 1px solid #7dd3fc; border-radius: 8px;
        padding: 8px 15px; font-size: 13px; font-weight: 700; cursor: pointer;
      }
      .kbvk-btn-primary:hover { filter: brightness(1.12); }
      .kbvk-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
      .kbvk-note { font-size: 11.5px; color: #94a3b8; }
      .kbvk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap: 8px; }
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
        white-space: pre-wrap; color: #cbd5e1; max-height: 160px; overflow-y: auto;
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
      .kbvk-km-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .kbvk-km-tile {
        background: #1e293b; border: 1px solid #334155; border-radius: 9px;
        padding: 8px 11px; cursor: pointer; display: flex; justify-content: space-between; align-items: center;
      }
      .kbvk-km-tile:hover { border-color: #38bdf8; }
      .kbvk-tbl { width: 100%; border-collapse: collapse; font-size: 12px; background: #020617; border-radius: 8px; overflow: hidden; }
      .kbvk-tbl th, .kbvk-tbl td { padding: 6px 8px; border-bottom: 1px solid #1e293b; text-align: center; }
      .kbvk-tbl td:first-child { text-align: left; padding-left: 12px; color: #cbd5e1; }
      .kbvk-tbl th { background: #1e293b; color: #7dd3fc; font-weight: 700; }
      .kbvk-diff-pos { color: #4ade80; font-weight: 700; }
      .kbvk-diff-neg { color: #f87171; font-weight: 700; }
      .kbvk-km-pills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
      .kbvk-km-pill {
        background: #020617; border: 1px solid #334155; border-radius: 8px;
        padding: 6px 8px; text-align: center; font-size: 11.5px;
      }
      .kbvk-km-pill b { font-size: 13.5px; color: #f1f5f9; display: block; }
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

    const header = document.createElement('div');
    header.className = 'kbvk-header';
    header.innerHTML = `<div class="kbvk-title">✦ ${MOD_NAME} (v${MOD_VER})</div>`;
    const hdrRight = document.createElement('div');
    hdrRight.style.cssText = 'display:flex;align-items:center;gap:8px;';
    if (UNDO_SNAPSHOT) {
      const btnUndo = document.createElement('button');
      btnUndo.className = 'kbvk-btn-undo';
      btnUndo.title = `Hoàn tác "${UNDO_SNAPSHOT.label}" (${UNDO_SNAPSHOT.time})`;
      btnUndo.textContent = '↩ Hoàn tác';
      btnUndo.onclick = () => { if (performUndo(nv, meta)) renderModal(); };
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

    const tabs = document.createElement('div');
    tabs.className = 'kbvk-tabs';
    [
      { id: 'kho_do', label: '📦 Kho Đồ' },
      { id: 'familiars', label: '🐾 Linh Thú' },
      { id: 'stats', label: '⚡ Nhân Vật' },
      { id: 'kinh_mach', label: '🌀 Kinh Mạch' },
      { id: 'radar_npc', label: '🧭 Radar & NPC' },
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

    // ==================== TAB 1: KHO ĐỒ ====================
    if (UI_STATE.tab === 'kho_do') {
      const rowSub = document.createElement('div');
      rowSub.className = 'kbvk-row';
      [
        { id: 'all', label: '📦 Tất Cả Đồ' },
        { id: 'elem', label: '❄️ Lọc Hệ (Chặt)' },
        { id: 'clean', label: '🗑 Bán / Dọn Túi Nhanh' }
      ].forEach((s) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.khoSub === s.id ? ' active' : '');
        b.textContent = s.label;
        b.onclick = () => { UI_STATE.khoSub = s.id; renderModal(); };
        rowSub.appendChild(b);
      });
      body.appendChild(rowSub);

      if (UI_STATE.khoSub === 'all') {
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
          c.onclick = () => { UI_STATE.allType = cat.id; UI_STATE.allLimit = 100; renderModal(); };
          chips.appendChild(c);
        });
        rowCat.appendChild(chips);
        body.appendChild(rowCat);

        const rowTop = document.createElement('div');
        rowTop.className = 'kbvk-row';
        rowTop.innerHTML = '<div class="kbvk-label">Tìm nhanh:</div>';

        const inpSearch = document.createElement('input');
        inpSearch.type = 'text'; inpSearch.className = 'kbvk-input'; inpSearch.style.flex = '1';
        inpSearch.placeholder = 'Gõ tên hoặc ID (có dấu / không dấu đều khớp)...';
        inpSearch.value = UI_STATE.allSearch;

        const selGrade = document.createElement('select');
        selGrade.className = 'kbvk-select';
        [{ v: 'all', t: 'Tất cả phẩm' }, { v: '6+', t: 'Tiên phẩm+ (6+)' }, ...GRADES.map((g) => ({ v: String(g.val), t: g.label }))].forEach((g) => {
          const o = document.createElement('option');
          o.value = g.v; o.textContent = g.t;
          if (g.v === UI_STATE.allGrade) o.selected = true;
          selGrade.appendChild(o);
        });
        selGrade.onchange = () => { UI_STATE.allGrade = selGrade.value; UI_STATE.allLimit = 100; refreshAllList(); };

        const btnOwnedOnly = document.createElement('button');
        btnOwnedOnly.className = 'kbvk-chip' + (UI_STATE.allOwnedOnly ? ' active' : '');
        btnOwnedOnly.textContent = '🎒 Đang có';
        btnOwnedOnly.onclick = () => { UI_STATE.allOwnedOnly = !UI_STATE.allOwnedOnly; UI_STATE.allLimit = 100; renderModal(); };

        const btnFavOnly = document.createElement('button');
        btnFavOnly.className = 'kbvk-chip' + (UI_STATE.allFavOnly ? ' active' : '');
        btnFavOnly.textContent = '⭐ Yêu thích';
        btnFavOnly.onclick = () => { UI_STATE.allFavOnly = !UI_STATE.allFavOnly; UI_STATE.allLimit = 100; renderModal(); };

        const btnReset = document.createElement('button');
        btnReset.className = 'kbvk-qbtn';
        btnReset.textContent = '↺ Reset';
        btnReset.onclick = () => {
          UI_STATE.allType = 'all'; UI_STATE.allGrade = 'all'; UI_STATE.allSearch = '';
          UI_STATE.allOwnedOnly = false; UI_STATE.allFavOnly = false; UI_STATE.allLimit = 100;
          renderModal();
        };

        rowTop.append(inpSearch, selGrade, btnOwnedOnly, btnFavOnly, btnReset);
        body.appendChild(rowTop);

        const rowQty = document.createElement('div');
        rowQty.className = 'kbvk-row';
        rowQty.innerHTML = '<div class="kbvk-label">Số lượng:</div>';

        const inpQty = document.createElement('input');
        inpQty.type = 'number'; inpQty.min = '1'; inpQty.max = '99999';
        inpQty.className = 'kbvk-input'; inpQty.value = UI_STATE.allQty;
        inpQty.onchange = () => { UI_STATE.allQty = Math.max(1, Number(inpQty.value) || 1); };
        rowQty.appendChild(inpQty);

        [1, 10, 50, 99].forEach((n) => {
          const qb = document.createElement('button');
          qb.className = 'kbvk-qbtn'; qb.textContent = '×' + n;
          qb.onclick = () => { UI_STATE.allQty = n; inpQty.value = n; };
          rowQty.appendChild(qb);
        });

        const selMode = document.createElement('select');
        selMode.className = 'kbvk-select';
        [{ v: 'add', t: 'Cộng thêm' }, { v: 'min', t: 'Đặt tối thiểu' }].forEach((m) => {
          const o = document.createElement('option');
          o.value = m.v; o.textContent = m.t;
          if (m.v === UI_STATE.allMode) o.selected = true;
          selMode.appendChild(o);
        });
        selMode.onchange = () => { UI_STATE.allMode = selMode.value; };

        const selQual = document.createElement('select');
        selQual.className = 'kbvk-select';
        [{ v: '', t: 'Hạng gốc' }, { v: '~top', t: 'Thượng (~top)' }].forEach((q) => {
          const o = document.createElement('option');
          o.value = q.v; o.textContent = q.t;
          if (q.v === UI_STATE.allQuality) o.selected = true;
          selQual.appendChild(o);
        });
        selQual.onchange = () => { UI_STATE.allQuality = selQual.value; };

        rowQty.append(selMode, selQual);
        body.appendChild(rowQty);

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
              btnStar.onclick = () => { toggleFav(entry.id); refreshAllList(); };
              acts.appendChild(btnStar);

              if (curQty > 0) {
                const btnSub = document.createElement('button');
                btnSub.className = 'kbvk-qbtn'; btnSub.textContent = '-';
                btnSub.onclick = () => {
                  const qn = Math.max(1, Number(inpQty.value) || 1);
                  removeSingleItem(nv, entry.id, qn);
                  showToast(`Đã trừ ${entry.ten} (-${qn})`);
                  refreshAllList();
                };
                const btnDel = document.createElement('button');
                btnDel.className = 'kbvk-btn-del'; btnDel.textContent = '🗑';
                btnDel.onclick = () => {
                  removeSingleItem(nv, entry.id, Infinity);
                  showToast(`🗑 Đã xóa ${entry.ten} khỏi túi!`);
                  refreshAllList();
                };
                acts.append(btnSub, btnDel);
              }

              const btnOne = document.createElement('button');
              btnOne.className = 'kbvk-add-one'; btnOne.textContent = '+ Thêm';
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
              moreBtn.onclick = () => { UI_STATE.allLimit += 100; refreshAllList(); };
              listBox.appendChild(moreBtn);
            }
          }
          countNote.textContent = `Tìm thấy ${items.length} vật phẩm · Nhớ bấm Lưu tiến trình.`;
          btnAddAll.textContent = `🎁 Thêm tất cả (${items.length} món)`;
          btnAddAll.disabled = items.length === 0;
          btnAddAll.onclick = () => {
            saveUndoSnapshot(nv, meta, `Thêm ${items.length} món`);
            const qn = Math.max(1, Number(inpQty.value) || 1);
            let added = 0;
            items.forEach((entry) => { if (addSingleItem(nv, entry.id, qn, UI_STATE.allMode, UI_STATE.allQuality)) added++; });
            showToast(`✅ Đã thêm ${added} loại vật phẩm (×${qn}) vào túi đồ!`);
            renderModal();
          };
        }

        inpSearch.oninput = () => { UI_STATE.allSearch = inpSearch.value; UI_STATE.allLimit = 100; refreshAllList(); };
        body.appendChild(listBox);
        footer.append(countNote, btnAddAll);
        refreshAllList();
      } else if (UI_STATE.khoSub === 'elem') {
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
            if (el.id === 'all') UI_STATE.itemElems = new Set(['all']);
            else {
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

        const btnReset = document.createElement('button');
        btnReset.className = 'kbvk-qbtn'; btnReset.textContent = '↺ Reset';
        btnReset.onclick = () => {
          UI_STATE.itemElems = new Set(['all']); UI_STATE.minGrade = 1; UI_STATE.maxGrade = 8;
          UI_STATE.itemType = 'all'; UI_STATE.itemSearch = ''; UI_STATE.itemOwnedOnly = false; UI_STATE.itemFavOnly = false;
          renderModal();
        };

        rowFilter.append(selMin, selMax, selType, btnReset);
        body.appendChild(rowFilter);

        const rowQty = document.createElement('div');
        rowQty.className = 'kbvk-row';
        rowQty.innerHTML = '<div class="kbvk-label">Số lượng:</div>';

        const inpQty = document.createElement('input');
        inpQty.type = 'number'; inpQty.min = '1'; inpQty.max = '99999';
        inpQty.className = 'kbvk-input'; inpQty.value = UI_STATE.itemQty;
        inpQty.onchange = () => { UI_STATE.itemQty = Math.max(1, Number(inpQty.value) || 1); };
        rowQty.appendChild(inpQty);

        [1, 10, 50, 99].forEach((n) => {
          const qb = document.createElement('button');
          qb.className = 'kbvk-qbtn'; qb.textContent = '×' + n;
          qb.onclick = () => { UI_STATE.itemQty = n; inpQty.value = n; };
          rowQty.appendChild(qb);
        });

        const selMode = document.createElement('select');
        selMode.className = 'kbvk-select';
        [{ v: 'add', t: 'Cộng thêm' }, { v: 'min', t: 'Đặt tối thiểu' }].forEach((m) => {
          const o = document.createElement('option');
          o.value = m.v; o.textContent = m.t;
          if (m.v === UI_STATE.itemMode) o.selected = true;
          selMode.appendChild(o);
        });
        selMode.onchange = () => { UI_STATE.itemMode = selMode.value; };

        const selQual = document.createElement('select');
        selQual.className = 'kbvk-select';
        [{ v: '', t: 'Hạng gốc' }, { v: '~top', t: 'Thượng (~top)' }].forEach((q) => {
          const o = document.createElement('option');
          o.value = q.v; o.textContent = q.t;
          if (q.v === UI_STATE.itemQuality) o.selected = true;
          selQual.appendChild(o);
        });
        selQual.onchange = () => { UI_STATE.itemQuality = selQual.value; };
        rowQty.append(selMode, selQual);
        body.appendChild(rowQty);

        const rowSearch = document.createElement('div');
        rowSearch.className = 'kbvk-row';
        rowSearch.innerHTML = '<div class="kbvk-label">Tìm tên:</div>';
        const inpSearch = document.createElement('input');
        inpSearch.type = 'text'; inpSearch.className = 'kbvk-input'; inpSearch.style.flex = '1';
        inpSearch.placeholder = 'Chỉ lọc món có gắn thẻ hệ chuẩn (món không gắn thẻ nằm ở Tất Cả Đồ)...';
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

        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list';
        const countNote = document.createElement('div');
        countNote.className = 'kbvk-note';
        const btnAddAll = document.createElement('button');
        btnAddAll.className = 'kbvk-btn-primary';

        function refreshItemList() {
          const items = getFilteredItemsByElem(ctx, nv);
          listBox.innerHTML = '';
          if (items.length === 0) {
            listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có món nào gắn thẻ hệ này trong khung phẩm đang chọn.</div>';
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
              btnStar.onclick = () => { toggleFav(entry.id); refreshItemList(); };
              acts.appendChild(btnStar);

              if (curQty > 0) {
                const btnSub = document.createElement('button');
                btnSub.className = 'kbvk-qbtn'; btnSub.textContent = '-';
                btnSub.onclick = () => {
                  const qn = Math.max(1, Number(inpQty.value) || 1);
                  removeSingleItem(nv, entry.id, qn);
                  showToast(`Đã trừ ${entry.ten} (-${qn})`);
                  refreshItemList();
                };
                const btnDel = document.createElement('button');
                btnDel.className = 'kbvk-btn-del'; btnDel.textContent = '🗑';
                btnDel.onclick = () => {
                  removeSingleItem(nv, entry.id, Infinity);
                  showToast(`🗑 Đã xóa ${entry.ten} khỏi túi!`);
                  refreshItemList();
                };
                acts.append(btnSub, btnDel);
              }

              const btnOne = document.createElement('button');
              btnOne.className = 'kbvk-add-one'; btnOne.textContent = '+ Thêm';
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
          }
          countNote.textContent = `Tìm thấy ${items.length} vật phẩm có thẻ hệ khớp · Nhớ bấm Lưu tiến trình.`;
          btnAddAll.textContent = `🎁 Thêm tất cả (${items.length} món)`;
          btnAddAll.disabled = items.length === 0;
          btnAddAll.onclick = () => {
            saveUndoSnapshot(nv, meta, `Thêm ${items.length} món theo hệ`);
            const qn = Math.max(1, Number(inpQty.value) || 1);
            let added = 0;
            items.forEach((entry) => { if (addSingleItem(nv, entry.id, qn, UI_STATE.itemMode, UI_STATE.itemQuality)) added++; });
            showToast(`✅ Đã thêm ${added} loại vật phẩm (×${qn}) vào túi đồ!`);
            renderModal();
          };
        }

        inpSearch.oninput = () => { UI_STATE.itemSearch = inpSearch.value; refreshItemList(); };
        body.appendChild(listBox);
        footer.append(countNote, btnAddAll);
        refreshItemList();
      } else {
        const info = document.createElement('div');
        info.className = 'kbvk-banner ok';
        info.innerHTML = '<div><b>🛡 Tự động bảo vệ:</b> Đồ đang lắp trên Kinh Mạch, Trang bị đang mặc, Dị Hỏa, Vật phẩm Nhiệm vụ, Món Yêu thích (★) và Đồ đã khóa sẽ <b>không bao giờ bị xóa</b>.</div>';
        body.appendChild(info);

        const rowClean = document.createElement('div');
        rowClean.className = 'kbvk-row';
        rowClean.innerHTML = '<div class="kbvk-label">Khung dọn:</div>';

        const selCMin = document.createElement('select');
        selCMin.className = 'kbvk-select';
        GRADES.forEach((g) => {
          const o = document.createElement('option');
          o.value = g.val; o.textContent = 'Từ ' + g.label;
          if (g.val === UI_STATE.cleanMinGrade) o.selected = true;
          selCMin.appendChild(o);
        });
        selCMin.onchange = () => {
          UI_STATE.cleanMinGrade = Number(selCMin.value);
          if (UI_STATE.cleanMaxGrade < UI_STATE.cleanMinGrade) UI_STATE.cleanMaxGrade = UI_STATE.cleanMinGrade;
          renderModal();
        };

        const selCMax = document.createElement('select');
        selCMax.className = 'kbvk-select';
        GRADES.forEach((g) => {
          const o = document.createElement('option');
          o.value = g.val; o.textContent = 'Đến ' + g.label;
          if (g.val === UI_STATE.cleanMaxGrade) o.selected = true;
          selCMax.appendChild(o);
        });
        selCMax.onchange = () => {
          UI_STATE.cleanMaxGrade = Number(selCMax.value);
          if (UI_STATE.cleanMinGrade > UI_STATE.cleanMaxGrade) UI_STATE.cleanMinGrade = UI_STATE.cleanMaxGrade;
          renderModal();
        };

        const selCType = document.createElement('select');
        selCType.className = 'kbvk-select';
        ITEM_TYPES.forEach((t) => {
          const o = document.createElement('option');
          o.value = t.id; o.textContent = t.label;
          if (t.id === UI_STATE.cleanType) o.selected = true;
          selCType.appendChild(o);
        });
        selCType.onchange = () => { UI_STATE.cleanType = selCType.value; renderModal(); };

        rowClean.append(selCMin, selCMax, selCType);
        body.appendChild(rowClean);

        const cleanList = getCleanableItems(ctx, nv);
        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list';
        if (cleanList.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có món rác nào trong khung phẩm đang chọn.</div>';
        } else {
          cleanList.forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const gName = GRADE_NAMES[entry.pham] || ('Phẩm ' + entry.pham);
            const tName = TYPE_LABELS[entry.cat] || entry.cat;
            row.innerHTML = `<div><b>${entry.ten}</b> <span class="kbvk-item-meta">· ${tName} · ${gName} · SL: ${entry.qty}</span></div>`;
            const btnDelOne = document.createElement('button');
            btnDelOne.className = 'kbvk-btn-del'; btnDelOne.textContent = '🗑 Xóa';
            btnDelOne.onclick = () => {
              saveUndoSnapshot(nv, meta, `Dọn ${entry.ten}`);
              delete nv.tuiDo[entry.rawKey];
              showToast(`🗑 Đã dọn ${entry.ten} khỏi túi!`);
              renderModal();
            };
            row.appendChild(btnDelOne);
            listBox.appendChild(row);
          });
        }
        body.appendChild(listBox);

        const note = document.createElement('div');
        note.className = 'kbvk-note';
        note.textContent = `Xem trước: ${cleanList.length} loại đồ sẽ bị dọn · Tự lưu Undo trước khi xóa.`;
        const btnCleanAll = document.createElement('button');
        btnCleanAll.className = 'kbvk-btn-primary';
        btnCleanAll.style.background = 'linear-gradient(135deg, #b91c1c, #991b1b)';
        btnCleanAll.style.borderColor = '#f87171';
        btnCleanAll.textContent = `🗑 Dọn nhanh ${cleanList.length} loại đồ`;
        btnCleanAll.disabled = cleanList.length === 0;
        btnCleanAll.onclick = () => {
          saveUndoSnapshot(nv, meta, `Dọn túi ${cleanList.length} loại đồ`);
          cleanList.forEach((entry) => { delete nv.tuiDo[entry.rawKey]; });
          showToast(`🗑 Đã dọn sạch ${cleanList.length} loại đồ thừa! (Có thể bấm ↩ Hoàn tác)`);
          renderModal();
        };
        footer.append(note, btnCleanAll);
      }

    // ==================== TAB 2: LINH THÚ ====================
    } else if (UI_STATE.tab === 'familiars') {
      const ownedFams = Array.isArray(nv.familiars) ? nv.familiars : [];
      const rowSub = document.createElement('div');
      rowSub.className = 'kbvk-row';
      const bOwn = document.createElement('button');
      bOwn.className = 'kbvk-chip' + (UI_STATE.famView === 'owned' ? ' active' : '');
      bOwn.textContent = `🏡 Chuồng đang nuôi (${ownedFams.length})`;
      bOwn.onclick = () => { UI_STATE.famView = 'owned'; renderModal(); };
      const bCat = document.createElement('button');
      bCat.className = 'kbvk-chip' + (UI_STATE.famView === 'catalog' ? ' active' : '');
      bCat.textContent = '✨ Triệu hồi mới';
      bCat.onclick = () => { UI_STATE.famView = 'catalog'; renderModal(); };
      rowSub.append(bOwn, bCat);
      body.appendChild(rowSub);

      if (UI_STATE.famView === 'owned') {
        const rowKind = document.createElement('div');
        rowKind.className = 'kbvk-row';
        rowKind.innerHTML = '<div class="kbvk-label">Phân loại:</div>';
        const kChips = document.createElement('div');
        kChips.className = 'kbvk-chips';
        FAM_KINDS.forEach((k) => {
          const cnt = ownedFams.filter((f) => {
            if (k.id === 'all') return true;
            if (k.id === 'ngu_thu') return isFamiliarDeployed(nv, f.id);
            return f.kind === k.id;
          }).length;
          const b = document.createElement('button');
          b.className = 'kbvk-chip' + (UI_STATE.famOwnedKind === k.id ? ' active' : '');
          b.textContent = `${k.label} (${cnt})`;
          b.onclick = () => { UI_STATE.famOwnedKind = k.id; renderModal(); };
          kChips.appendChild(b);
        });
        rowKind.appendChild(kChips);
        body.appendChild(rowKind);

        const rowSearch = document.createElement('div');
        rowSearch.className = 'kbvk-row';
        rowSearch.innerHTML = '<div class="kbvk-label">Tìm nhanh:</div>';
        const inpOS = document.createElement('input');
        inpOS.type = 'text'; inpOS.className = 'kbvk-input'; inpOS.style.flex = '1';
        inpOS.placeholder = 'Gõ tên linh thú / trùng / hồn / thi khôi...';
        inpOS.value = UI_STATE.famOwnedSearch;
        rowSearch.appendChild(inpOS);
        body.appendChild(rowSearch);

        const enemiesMap = ctx && ctx.content && ctx.content.enemies;
        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list';
        listBox.style.maxHeight = '290px';
        const note = document.createElement('div');
        note.className = 'kbvk-note';
        const btnMaxAll = document.createElement('button');
        btnMaxAll.className = 'kbvk-btn-primary';

        function refreshOwnedFams() {
          const filtered = [];
          ownedFams.forEach((fam, idx) => {
            if (!fam) return;
            if (UI_STATE.famOwnedKind === 'ngu_thu' && !isFamiliarDeployed(nv, fam.id)) return;
            if (UI_STATE.famOwnedKind !== 'all' && UI_STATE.famOwnedKind !== 'ngu_thu' && fam.kind !== UI_STATE.famOwnedKind) return;
            const en = enemiesMap && typeof enemiesMap.get === 'function' ? enemiesMap.get(fam.template) : null;
            const ten = (fam.name || (en && en.ten) || fam.template || 'Linh thú');
            if (!matchSearch(UI_STATE.famOwnedSearch, ten, fam.template, fam.kind, fam.element)) return;
            filtered.push({ fam, idx, ten });
          });

          listBox.innerHTML = '';
          if (filtered.length === 0) {
            listBox.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12.5px;">Không có linh thú nào trong nhóm đang lọc.</div>';
          } else {
            filtered.forEach(({ fam, idx, ten }) => {
              const row = document.createElement('div');
              row.className = 'kbvk-item';
              const rName = REALM_LABELS[Number(fam.realm) || 0] || ('CG ' + fam.realm);
              const deployedTag = isFamiliarDeployed(nv, fam.id) ? ' · <b style="color:#4ade80">⚔ Xuất chiến</b>' : '';
              const left = document.createElement('div');
              left.innerHTML = `<div><b>${ten}</b> <span class="kbvk-item-meta">· ${fam.kind || '?'} · ${rName} · TC ${fam.aptitude || 1} · TM ${fam.bond || 0} · Ô chiêu ${fam.skillSlots || 1}${deployedTag}</span></div>`;

              const acts = document.createElement('div');
              acts.className = 'kbvk-item-actions';

              const btnMax = document.createElement('button');
              btnMax.className = 'kbvk-add-one'; btnMax.textContent = '⬆ Max Đồng Bộ';
              btnMax.onclick = () => {
                saveUndoSnapshot(nv, meta, `Max linh thú ${ten}`);
                maxFamiliarFull(fam);
                showToast(`⬆ Đã nâng Max toàn diện cho ${ten}!`);
                renderModal();
              };

              const btnDel = document.createElement('button');
              btnDel.className = 'kbvk-btn-del'; btnDel.textContent = '🗑';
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
          note.textContent = `Hiển thị ${filtered.length}/${ownedFams.length} con · Bấm Max tự đồng bộ ô chiêu, đặc tính & thân mật.`;
          btnMaxAll.textContent = `⬆ Max nhóm này (${filtered.length} con)`;
          btnMaxAll.disabled = filtered.length === 0;
          btnMaxAll.onclick = () => {
            saveUndoSnapshot(nv, meta, `Max ${filtered.length} linh thú`);
            filtered.forEach(({ fam }) => maxFamiliarFull(fam));
            showToast(`⬆ Đã nâng Max toàn diện cho ${filtered.length} con!`);
            renderModal();
          };
        }

        inpOS.oninput = () => { UI_STATE.famOwnedSearch = inpOS.value; refreshOwnedFams(); };
        body.appendChild(listBox);
        footer.append(note, btnMaxAll);
        refreshOwnedFams();
      } else {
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
            if (el.id === 'all') UI_STATE.famElems = new Set(['all']);
            else {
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
        FAM_KINDS.filter((k) => k.id !== 'ngu_thu').forEach((k) => {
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
        inpFQty.className = 'kbvk-input'; inpFQty.value = UI_STATE.famQty;
        inpFQty.onchange = () => { UI_STATE.famQty = Math.max(1, Math.min(10, Number(inpFQty.value) || 1)); };

        rowFamFilter.append(selKind, selMinCG, selTargetCG, selApt, inpFQty);
        body.appendChild(rowFamFilter);

        const rowSearch = document.createElement('div');
        rowSearch.className = 'kbvk-row';
        rowSearch.innerHTML = '<div class="kbvk-label">Tìm tên:</div>';
        const inpSearch = document.createElement('input');
        inpSearch.type = 'text'; inpSearch.className = 'kbvk-input'; inpSearch.style.flex = '1';
        inpSearch.placeholder = 'Gõ tên linh thú / trùng / hồn / thi khôi...';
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
              btnOne.className = 'kbvk-add-one'; btnOne.textContent = '+ Thêm';
              btnOne.onclick = () => {
                const qn = Math.max(1, Math.min(10, Number(inpFQty.value) || 1));
                addSingleFamiliar(nv, entry, qn);
                showToast(`🐾 Đã thêm ${entry.ten} (×${qn}) vào chuồng!`);
              };
              row.append(left, btnOne);
              listBox.appendChild(row);
            });
          }
          countNote.textContent = `Tìm thấy ${fams.length} loài · Mở Ngự linh (phím P) để xem.`;
          btnAddAll.textContent = `🐾 Thêm tất cả (${fams.length} loài)`;
          btnAddAll.disabled = fams.length === 0;
          btnAddAll.onclick = () => {
            saveUndoSnapshot(nv, meta, `Thêm ${fams.length} loài linh thú`);
            const qn = Math.max(1, Math.min(10, Number(inpFQty.value) || 1));
            let total = 0;
            fams.forEach((entry) => { total += addSingleFamiliar(nv, entry, qn); });
            showToast(`🐾 Đã thêm ${total} linh thú vào chuồng!`);
            renderModal();
          };
        }

        inpSearch.oninput = () => { UI_STATE.famSearch = inpSearch.value; refreshFamList(); };
        body.appendChild(listBox);
        footer.append(countNote, btnAddAll);
        refreshFamList();
      }

    // ==================== TAB 3: NHÂN VẬT ====================
    } else if (UI_STATE.tab === 'stats') {
      if (!nv.chiSo) nv.chiSo = {};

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
      btnSetRealm.className = 'kbvk-add-one'; btnSetRealm.textContent = 'Ghi Cảnh Giới';
      btnSetRealm.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi cảnh giới');
        nv.canhGioi = Number(selCG.value);
        nv.tieuCanhGioi = Number(selStage.value);
        if ((Number(nv.peakStage) || 0) < nv.tieuCanhGioi) nv.peakStage = nv.tieuCanhGioi;
        showToast(`🌟 Cảnh giới: ${REALM_LABELS[nv.canhGioi]} ${STAGE_LABELS[nv.tieuCanhGioi]}`);
        renderModal();
      };

      const inpAge = document.createElement('input');
      inpAge.type = 'number'; inpAge.min = '12'; inpAge.max = '99999';
      inpAge.className = 'kbvk-input'; inpAge.value = Math.floor(Number(nv.tuoi) || 18);

      const btnSetAge = document.createElement('button');
      btnSetAge.className = 'kbvk-qbtn'; btnSetAge.textContent = 'Ghi tuổi';
      btnSetAge.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi tuổi');
        nv.tuoi = Math.max(12, Number(inpAge.value) || 18);
        showToast(`⏳ Tuổi hiện tại = ${nv.tuoi}`);
        renderModal();
      };

      const btnClearLost = document.createElement('button');
      btnClearLost.className = 'kbvk-qbtn';
      btnClearLost.textContent = `🌿 Xóa thọ mất (${Math.round(Number(nv.lifespanLost) || 0)})`;
      btnClearLost.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Xóa thọ nguyên đã mất');
        nv.lifespanLost = 0;
        showToast('🌿 Đã khôi phục toàn bộ thọ nguyên đã mất về 0!');
        renderModal();
      };

      rowRealm.append(selCG, selStage, btnSetRealm, inpAge, btnSetAge, btnClearLost);
      body.appendChild(rowRealm);

      const secRes = document.createElement('div');
      secRes.className = 'kbvk-sec-title';
      secRes.textContent = '⚡ Chỉ Số Sức Mạnh, Tu Luyện & Tài Nguyên (Ghi Đè / Max An Toàn)';
      body.appendChild(secRes);

      const resGrid = document.createElement('div');
      resGrid.className = 'kbvk-grid';

      const allFields = [
        { label: 'Linh thạch', get: () => Number(nv.linhThach) || 0, set: (v) => { nv.linhThach = v; }, maxVal: 999999999, maxLbl: 'Max' },
        { label: 'Cống hiến tông', get: () => Number(nv.congHien) || 0, set: (v) => { nv.congHien = v; }, maxVal: 9999999, maxLbl: 'Max' },
        { label: 'Điểm luân hồi', get: () => Number(meta && meta.diemLuanHoi) || 0, set: (v) => { if (meta) meta.diemLuanHoi = v; }, maxVal: 99999999, maxLbl: 'Max', disabled: !meta },
        { label: 'Tu vi hiện tại', get: () => Number(nv.tuVi) || 0, set: (v) => { nv.tuVi = v; }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Lịch luyện', get: () => Math.round(Number(nv.lichLuyen) || 0), set: (v) => { nv.lichLuyen = v; }, maxVal: 9999, maxLbl: 'Max' },
        { label: 'Túc tuệ', get: () => Number(nv.tucTue) || 0, set: (v) => { nv.tucTue = v; }, maxVal: 99, maxLbl: 'Max' },
        { label: 'Tỉ lệ đột phá (0-0.99)', get: () => Number(nv.breakthroughBonus) || 0, set: (v) => { nv.breakthroughBonus = Math.min(0.99, Math.max(0, v)); }, maxVal: 0.99, maxLbl: 'Max 0.99' },
        { label: 'Thọ nguyên % (0-0.99)', get: () => Number(nv.lifespanBonusPct) || 0, set: (v) => { nv.lifespanBonusPct = Math.min(0.99, Math.max(0, v)); }, maxVal: 0.99, maxLbl: 'Max 0.99' },
        { label: 'Thọ nguyên thêm', get: () => Number(nv.thoNguyenThem) || 0, set: (v) => { nv.thoNguyenThem = v; }, maxVal: 9999, maxLbl: 'Max' },
        { label: 'Ô túi đồ thêm', get: () => Number(nv.oTuiThem) || 0, set: (v) => { nv.oTuiThem = v; }, maxVal: 1000, maxLbl: 'Max' },
        { label: 'Thần thức', get: () => Number(nv.chiSo.than_thuc) || 0, set: (v) => { nv.chiSo.than_thuc = Math.max(0, v); }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Ngộ tính', get: () => Number(nv.chiSo.ngo_tinh) || 0, set: (v) => { nv.chiSo.ngo_tinh = Math.max(0, v); }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Khí vận', get: () => Number(nv.chiSo.khi_van) || 0, set: (v) => { nv.chiSo.khi_van = Math.max(0, v); }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Thân pháp', get: () => Number(nv.chiSo.than_phap) || 0, set: (v) => { nv.chiSo.than_phap = Math.max(0, v); }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Căn cốt', get: () => Number(nv.chiSo.can_cot) || 0, set: (v) => { nv.chiSo.can_cot = Math.max(0, v); }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Đạo tâm', get: () => Number(nv.chiSo.dao_tam) || 0, set: (v) => { nv.chiSo.dao_tam = Math.max(0, v); }, maxVal: 999999, maxLbl: 'Max' },
        { label: 'Tâm ma (0=sạch)', get: () => Number(nv.chiSo.tam_ma) || 0, set: (v) => { nv.chiSo.tam_ma = Math.max(0, v); }, maxVal: 0, maxLbl: 'Về 0' },
        { label: 'Thương thế (0=lành)', get: () => Number(nv.thuongThe) || 0, set: (v) => { nv.thuongThe = Math.max(0, v); }, maxVal: 0, maxLbl: 'Về 0' },
        { label: 'Hỏa độc (0=sạch)', get: () => Math.round(Number(nv.fireToxin) || 0), set: (v) => { nv.fireToxin = Math.max(0, v); }, maxVal: 0, maxLbl: 'Về 0' },
        { label: 'Nghiệp ma (0=sạch)', get: () => Number(nv.karmaDemon) || 0, set: (v) => { nv.karmaDemon = Math.max(0, v); }, maxVal: 0, maxLbl: 'Về 0' },
        { label: 'Bình cảnh (0=thông)', get: () => Number(nv.binhCanh) || 0, set: (v) => { nv.binhCanh = Math.max(0, v); }, maxVal: 0, maxLbl: 'Về 0' }
      ];

      const inputsList = [];
      allFields.forEach((f) => {
        const card = document.createElement('div');
        card.className = 'kbvk-card';
        card.innerHTML = `<div class="kbvk-card-title"><span>${f.label}</span></div>`;
        const row = document.createElement('div');
        row.className = 'kbvk-card-row';

        const inp = document.createElement('input');
        inp.type = 'number'; inp.step = 'any'; inp.className = 'kbvk-input'; inp.value = f.get();
        if (f.disabled) inp.disabled = true;

        const btnMax = document.createElement('button');
        btnMax.className = 'kbvk-qbtn'; btnMax.textContent = f.maxLbl;
        if (f.disabled) btnMax.disabled = true;
        btnMax.onclick = () => { inp.value = f.maxVal; f.set(f.maxVal); showToast(`✅ ${f.label} = ${f.maxVal}`); };

        const btnSet = document.createElement('button');
        btnSet.className = 'kbvk-add-one'; btnSet.textContent = 'Ghi';
        if (f.disabled) btnSet.disabled = true;
        btnSet.onclick = () => {
          const val = Number(inp.value);
          if (Number.isNaN(val)) return;
          f.set(val);
          showToast(`✅ Đã ghi ${f.label} = ${val}`);
        };

        row.append(inp, btnMax, btnSet);
        card.appendChild(row);
        resGrid.appendChild(card);
        inputsList.push({ f, inp });
      });
      body.appendChild(resGrid);

      const secRoot = document.createElement('div');
      secRoot.className = 'kbvk-sec-title';
      secRoot.textContent = '🧬 Linh Căn, Thể Chất & Tông Môn';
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
      btnSetRoot.className = 'kbvk-add-one'; btnSetRoot.textContent = 'Đổi Linh Căn';
      btnSetRoot.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi linh căn');
        nv.linhCan = { pham: selRootPham.value, he: [selRootHe.value] };
        showToast('🧬 Đã đổi Linh Căn!');
        renderModal();
      };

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
      DEFAULT_PHYSIQUES.forEach((p) => { if (!physSeen.has(p.id)) { physSeen.add(p.id); physList.push(p); } });
      if (nv.theChat && !physSeen.has(nv.theChat)) physList.unshift({ id: nv.theChat, label: nv.theChat });

      const selPhys = document.createElement('select');
      selPhys.className = 'kbvk-select';
      physList.forEach((p) => {
        const o = document.createElement('option');
        o.value = p.id; o.textContent = p.label;
        if (p.id === nv.theChat) o.selected = true;
        selPhys.appendChild(o);
      });

      const btnSetPhys = document.createElement('button');
      btnSetPhys.className = 'kbvk-qbtn'; btnSetPhys.textContent = 'Đổi Thể Chất';
      btnSetPhys.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Đổi thể chất');
        nv.theChat = selPhys.value;
        showToast('🧬 Đã đổi thể chất!');
        renderModal();
      };

      rowRoot.append(selRootPham, selRootHe, btnSetRoot, selPhys, btnSetPhys);
      body.appendChild(rowRoot);

      const rowSect = document.createElement('div');
      rowSect.className = 'kbvk-row';

      const btnMaxSect = document.createElement('button');
      btnMaxSect.className = 'kbvk-qbtn'; btnMaxSect.textContent = '👑 Max Tông Môn';
      btnMaxSect.onclick = () => {
        if (!run || !run.tongMon) { showToast('❌ Chưa vào tông môn.'); return; }
        run.tongMon.capBac = Math.max(4, Number(run.tongMon.capBac) || 0);
        run.tongMon.congTich = (Number(run.tongMon.congTich) || 0) + 100000;
        nv.congHien = (Number(nv.congHien) || 0) + 100000;
        showToast('👑 Đã nâng cấp tông môn bậc 4 & +100k công tích!');
      };

      const btnClearGrudge = document.createElement('button');
      btnClearGrudge.className = 'kbvk-qbtn'; btnClearGrudge.textContent = '🕊 Xóa Thù Oán & Truy Sát';
      btnClearGrudge.onclick = () => {
        if (!run) return;
        run.thuOan = {};
        if (run.fame && typeof run.fame === 'object') run.fame.avengers = {};
        run.stains = {};
        run.factionHunters = {};
        showToast('🕊 Đã xóa sạch thù oán & truy sát!');
      };

      const btnMaxRep = document.createElement('button');
      btnMaxRep.className = 'kbvk-qbtn'; btnMaxRep.textContent = '🏆 Max Danh Vọng';
      btnMaxRep.onclick = () => {
        if (!run) return;
        if (!run.danhVong || typeof run.danhVong !== 'object') run.danhVong = {};
        const keys = Object.keys(run.danhVong);
        if (keys.length === 0) ['thanh_van', 'dan_ha', 'van_bao', 'kim_cuong', 'huyen_vu'].forEach((k) => { run.danhVong[k] = 100; });
        else keys.forEach((k) => { run.danhVong[k] = Math.max(100, Number(run.danhVong[k]) || 0); });
        showToast('🏆 Đã nâng Danh Vọng tất cả thế lực lên 100!');
      };

      const btnMaxIntent = document.createElement('button');
      btnMaxIntent.className = 'kbvk-qbtn'; btnMaxIntent.textContent = '🌀 Max Ý Cảnh Tất Cả Hệ';
      btnMaxIntent.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Max Ý cảnh');
        if (!nv.intentPoints || typeof nv.intentPoints !== 'object') nv.intentPoints = {};
        ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'bang', 'phong', 'am_khi', 'kiem', 'dao', 'the', 'sat', 'tu_bi'].forEach((k) => {
          nv.intentPoints[k] = Math.max(9999, Number(nv.intentPoints[k]) || 0);
        });
        showToast('🌀 Đã nâng Ý cảnh toàn bộ các hệ lên 9999!');
      };

      rowSect.append(btnMaxSect, btnClearGrudge, btnMaxRep, btnMaxIntent);
      body.appendChild(rowSect);

      const secBuild = document.createElement('div');
      secBuild.className = 'kbvk-sec-title';
      secBuild.textContent = '🚀 Build Nhanh Theo Hệ (Tự lấy phẩm cao nhất, không ép ~top)';
      body.appendChild(secBuild);

      const buildRow = document.createElement('div');
      buildRow.className = 'kbvk-row';

      function runQuickBuild(elemId, label) {
        saveUndoSnapshot(nv, meta, `Build Nhanh ${label}`);
        const itemsMap = ctx && ctx.content && ctx.content.items;
        let itemAdded = 0;
        if (itemsMap) {
          let maxGrade = 1;
          const elemItems = [];
          itemsMap.forEach((it, id) => {
            if (!id || !it) return;
            if (!matchElementsStrict(it, new Set([elemId]))) return;
            const p = Number(it.pham) || 1;
            if (p > maxGrade) maxGrade = p;
            elemItems.push({ id, it, p });
          });
          const threshold = Math.max(1, maxGrade - 1);
          elemItems.forEach(({ id, it, p }) => {
            if (p < threshold) return;
            const loai = String(it.loai || '');
            const qty = /dan_duoc|phu_luc|linh_duoc|nguyen_lieu|yeu_tai|trung/.test(loai) ? 50 : 1;
            if (addSingleItem(nv, id, qty, 'min', '')) itemAdded++;
          });
        }

        if (nv.kinhMach) {
          if (Array.isArray(nv.kinhMach.trangThai)) {
            for (let i = 0; i < nv.kinhMach.trangThai.length; i++) nv.kinhMach.trangThai[i] = 'thong';
          }
          if (Array.isArray(nv.kinhMach.mau)) {
            for (let i = 0; i < nv.kinhMach.mau.length; i++) nv.kinhMach.mau[i] = elemId;
          }
        }

        if (!nv.intentPoints || typeof nv.intentPoints !== 'object') nv.intentPoints = {};
        nv.intentPoints[elemId] = Math.max(9999, Number(nv.intentPoints[elemId]) || 0);
        nv.mainIntent = elemId;
        nv.chosenIntent = elemId;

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
            if (!matchElementsStrict(en, new Set([elemId]))) return;
            addSingleFamiliar(nv, { id, en, kind, elems: [elemId] }, 1);
            existing.add(id);
            famAdded++;
          });
        }

        showToast(`🚀 Build ${label}: +${itemAdded} đồ phẩm đỉnh, +${famAdded} linh thú, full kinh mạch!`);
        renderModal();
      }

      [
        { id: 'bang', label: '❄️ Băng Tu' }, { id: 'hoa', label: '🔥 Hỏa Tu' },
        { id: 'loi', label: '⚡ Lôi Tu' }, { id: 'kim', label: '⚔ Kim Tu' },
        { id: 'thuy', label: '🌊 Thủy Tu' }, { id: 'moc', label: '🌿 Mộc Tu' },
        { id: 'phong', label: '🌪 Phong Tu' }, { id: 'am', label: '🌑 Ám Tu' }
      ].forEach((p) => {
        const b = document.createElement('button');
        b.className = 'kbvk-btn-primary';
        b.style.cssText = 'padding:5px 11px;font-size:12px;';
        b.textContent = p.label;
        b.onclick = () => runQuickBuild(p.id, p.label);
        buildRow.appendChild(b);
      });
      body.appendChild(buildRow);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = 'Bấm Ghi từng ô hoặc Áp dụng tất cả · Nhớ Lưu tiến trình game.';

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
        showToast('⚡ Đã ghi đè toàn bộ chỉ số & tài nguyên!');
      };
      footer.append(note, btnSaveAll);

    // ==================== TAB 4: KINH MẠCH & TỰ XẾP TỐI ƯU ====================
    } else if (UI_STATE.tab === 'kinh_mach') {
      const kmOpt = loadKmOpt();

      const secQuick = document.createElement('div');
      secQuick.className = 'kbvk-sec-title';
      secQuick.textContent = '✨ Công Cụ Nhanh Kinh Mạch, Nghề & Dị Hỏa';
      body.appendChild(secQuick);

      const rowQ1 = document.createElement('div');
      rowQ1.className = 'kbvk-row';

      const btnOpenKM = document.createElement('button');
      btnOpenKM.className = 'kbvk-add-one'; btnOpenKM.textContent = '✨ Đả thông 100% ô';
      btnOpenKM.onclick = () => {
        if (!nv.kinhMach || !Array.isArray(nv.kinhMach.trangThai)) return;
        saveUndoSnapshot(nv, meta, 'Đả thông kinh mạch');
        let c = 0;
        for (let i = 0; i < nv.kinhMach.trangThai.length; i++) {
          if (nv.kinhMach.trangThai[i] !== 'thong') { nv.kinhMach.trangThai[i] = 'thong'; c++; }
        }
        showToast(`✨ Đã đả thông ${c} ô kinh mạch!`);
      };

      const btnMasterAll = document.createElement('button');
      btnMasterAll.className = 'kbvk-add-one'; btnMasterAll.textContent = '📖 Lĩnh ngộ 100% đồ đang lắp';
      btnMasterAll.onclick = () => {
        if (!nv.kinhMach) return;
        if (!Array.isArray(nv.kinhMach.daLinhNgo)) nv.kinhMach.daLinhNgo = [];
        if (!nv.kinhMach.wornYears) nv.kinhMach.wornYears = {};
        let c = 0;
        (nv.kinhMach.manh || []).forEach((m) => {
          if (!m || !m.item) return;
          const base = String(m.item).split('~')[0];
          if (!nv.kinhMach.daLinhNgo.includes(base)) nv.kinhMach.daLinhNgo.push(base);
          if ((Number(nv.kinhMach.wornYears[base]) || 0) < 200) nv.kinhMach.wornYears[base] = 200;
          c++;
        });
        showToast(`📖 Đã lĩnh ngộ 100% cho ${c} món đang lắp!`);
      };

      const selKMElem = document.createElement('select');
      selKMElem.className = 'kbvk-select';
      ELEMENTS.filter((e) => e.id !== 'all').forEach((el) => {
        const o = document.createElement('option');
        o.value = el.id; o.textContent = 'Màu ' + el.label;
        if (el.id === UI_STATE.kmTargetElem) o.selected = true;
        selKMElem.appendChild(o);
      });
      selKMElem.onchange = () => { UI_STATE.kmTargetElem = selKMElem.value; };

      const btnPaintKM = document.createElement('button');
      btnPaintKM.className = 'kbvk-qbtn'; btnPaintKM.textContent = '🎨 Phủ màu kinh mạch';
      btnPaintKM.onclick = () => {
        if (!nv.kinhMach || !Array.isArray(nv.kinhMach.mau)) return;
        saveUndoSnapshot(nv, meta, 'Phủ màu kinh mạch');
        for (let i = 0; i < nv.kinhMach.mau.length; i++) nv.kinhMach.mau[i] = UI_STATE.kmTargetElem;
        showToast(`🎨 Đã phủ toàn bộ kinh mạch sang hệ ${UI_STATE.kmTargetElem}!`);
      };

      rowQ1.append(btnOpenKM, btnMasterAll, selKMElem, btnPaintKM);
      body.appendChild(rowQ1);

      const rowQ2 = document.createElement('div');
      rowQ2.className = 'kbvk-row';

      const btnMaxCraft = document.createElement('button');
      btnMaxCraft.className = 'kbvk-qbtn'; btnMaxCraft.textContent = '🔨 Max 4 Nghề';
      btnMaxCraft.onclick = () => {
        if (!nv.nghe) nv.nghe = {};
        ['luyen_bao', 'tran_phap', 'luyen_dan', 'che_phu'].forEach((k) => {
          if (!nv.nghe[k]) nv.nghe[k] = { bac: 4, kinhNghiem: 0, insights: [] };
          else nv.nghe[k].bac = Math.max(4, Number(nv.nghe[k].bac) || 0);
        });
        showToast('🔨 Đã nâng cả 4 nghề lên bậc 4!');
      };

      const btnAllRecipes = document.createElement('button');
      btnAllRecipes.className = 'kbvk-qbtn'; btnAllRecipes.textContent = '📜 Học hết Bí phương';
      btnAllRecipes.onclick = () => {
        const dpMap = ctx && ctx.content && ctx.content.donPhuong;
        if (!dpMap) return;
        if (!Array.isArray(nv.donPhuong)) nv.donPhuong = [];
        const ex = new Set(nv.donPhuong);
        let added = 0;
        if (typeof dpMap.forEach === 'function') {
          dpMap.forEach((_, id) => { if (id && !ex.has(id)) { nv.donPhuong.push(id); ex.add(id); added++; } });
        }
        showToast(`📜 Đã học thêm ${added} bí phương!`);
      };

      const btnMaxFire = document.createElement('button');
      btnMaxFire.className = 'kbvk-qbtn'; btnMaxFire.textContent = '🔥 Max Dị Hỏa';
      btnMaxFire.onclick = () => {
        if (nv.fire && nv.fire.id) { nv.fire.refined = true; nv.fire.tier = Math.max(9, Number(nv.fire.tier) || 0); }
        nv.fireToxin = 0;
        showToast('🔥 Đã Max Dị Hỏa & xóa sạch hỏa độc!');
      };

      const btnPerfect = document.createElement('button');
      btnPerfect.className = 'kbvk-qbtn'; btnPerfect.textContent = '💎 Phẩm Chất Hoàn Mỹ';
      btnPerfect.onclick = () => {
        if (!nv.phamChat) nv.phamChat = {};
        const maxCG = Math.max(2, Number(nv.canhGioi) || 2);
        for (let r = 2; r <= maxCG; r++) nv.phamChat[String(r)] = 'hoan_my';
        if (maxCG >= 3) nv.kimDan = 1;
        showToast('💎 Đã đặt Hoàn Mỹ tới cảnh giới hiện tại!');
      };

      rowQ2.append(btnMaxCraft, btnAllRecipes, btnMaxFire, btnPerfect);
      body.appendChild(rowQ2);

      const secOpt = document.createElement('div');
      secOpt.className = 'kbvk-sec-title';
      secOpt.textContent = '🧠 Tự Xếp Kinh Mạch Tối Ưu (So Sánh Chỉ Số Thực Chiến)';
      body.appendChild(secOpt);

      const kmGrid = document.createElement('div');
      kmGrid.className = 'kbvk-km-grid';

      const tPath = document.createElement('div');
      tPath.className = 'kbvk-km-tile';
      tPath.innerHTML = '<div><div class="kbvk-item-meta">🎯 Đường tu</div></div>';
      const selPath = document.createElement('select');
      selPath.className = 'kbvk-select';
      ELEMENTS.filter((e) => e.id !== 'all' && e.id !== 'vo_sac').forEach((el) => {
        const o = document.createElement('option');
        o.value = el.id; o.textContent = el.label + ' tu';
        if (el.id === kmOpt.pathElem) o.selected = true;
        selPath.appendChild(o);
      });
      selPath.onchange = () => { kmOpt.pathElem = selPath.value; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };
      tPath.appendChild(selPath);

      const tEvil = document.createElement('div');
      tEvil.className = 'kbvk-km-tile';
      tEvil.innerHTML = `<div><div class="kbvk-item-meta">💀 Món tà (Tắt = Chính đạo)</div><b>${kmOpt.allowEvil ? 'Bật' : 'Tắt'}</b></div><span>${kmOpt.allowEvil ? '🟢' : '⚪'}</span>`;
      tEvil.onclick = () => { kmOpt.allowEvil = !kmOpt.allowEvil; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };

      const tClash = document.createElement('div');
      tClash.className = 'kbvk-km-tile';
      tClash.innerHTML = `<div><div class="kbvk-item-meta">⚠️ Món nghịch (Tương khắc)</div><b>${kmOpt.allowClash ? 'Bật' : 'Tắt'}</b></div><span>${kmOpt.allowClash ? '🟢' : '⚪'}</span>`;
      tClash.onclick = () => { kmOpt.allowClash = !kmOpt.allowClash; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };

      const tBag = document.createElement('div');
      tBag.className = 'kbvk-km-tile';
      tBag.innerHTML = `<div><div class="kbvk-item-meta">🎒 Đồ kho (Lấy thêm từ túi)</div><b>${kmOpt.useBag ? 'Bật' : 'Tắt'}</b></div><span>${kmOpt.useBag ? '🟢' : '⚪'}</span>`;
      tBag.onclick = () => { kmOpt.useBag = !kmOpt.useBag; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };

      const tKeep = document.createElement('div');
      tKeep.className = 'kbvk-km-tile';
      tKeep.innerHTML = `<div><div class="kbvk-item-meta">📍 Luôn giữ</div><b>${kmOpt.keep.length ? kmOpt.keep.length + ' món' : 'Chưa có'}</b></div><span>›</span>`;
      tKeep.onclick = () => { UI_STATE.kmPickerMode = UI_STATE.kmPickerMode === 'keep' ? null : 'keep'; renderModal(); };

      const tBan = document.createElement('div');
      tBan.className = 'kbvk-km-tile';
      tBan.innerHTML = `<div><div class="kbvk-item-meta">🚫 Luôn bỏ</div><b>${kmOpt.ban.length ? kmOpt.ban.length + ' món' : 'Chưa có'}</b></div><span>›</span>`;
      tBan.onclick = () => { UI_STATE.kmPickerMode = UI_STATE.kmPickerMode === 'ban' ? null : 'ban'; renderModal(); };

      kmGrid.append(tPath, tEvil, tClash, tBag, tKeep, tBan);
      body.appendChild(kmGrid);

      if (UI_STATE.kmPickerMode) {
        const mode = UI_STATE.kmPickerMode;
        const arr = mode === 'keep' ? kmOpt.keep : kmOpt.ban;
        const box = document.createElement('div');
        box.className = 'kbvk-card';
        const rowP = document.createElement('div');
        rowP.className = 'kbvk-row';
        const inpP = document.createElement('input');
        inpP.type = 'text'; inpP.className = 'kbvk-input'; inpP.style.flex = '1';
        inpP.placeholder = `Tìm món để ${mode === 'keep' ? 'LUÔN GIỮ' : 'LUÔN BỎ'}...`;
        inpP.value = UI_STATE.kmPickerSearch;
        const btnDone = document.createElement('button');
        btnDone.className = 'kbvk-qbtn'; btnDone.textContent = 'Đóng chọn';
        btnDone.onclick = () => { UI_STATE.kmPickerMode = null; renderModal(); };
        rowP.append(inpP, btnDone);
        box.appendChild(rowP);

        const pList = document.createElement('div');
        pList.className = 'kbvk-list'; pList.style.maxHeight = '140px';
        const itemsMap = ctx && ctx.content && ctx.content.items;
        const poolIds = new Set();
        (nv.kinhMach && nv.kinhMach.manh || []).forEach((m) => m && poolIds.add(String(m.item).split('~')[0]));
        Object.keys(nv.tuiDo || {}).forEach((k) => { if ((Number(nv.tuiDo[k]) || 0) > 0) poolIds.add(k.split('~')[0]); });

        function refreshPicker() {
          pList.innerHTML = '';
          const entries = [...poolIds].map((id) => {
            const it = itemsMap && itemsMap.get(id);
            return { id, it, ten: (it && it.ten) || id };
          }).filter((e) => isMeridianEquippable(e.id, e.it) && matchSearch(UI_STATE.kmPickerSearch, e.ten, e.id));
          entries.sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
          entries.forEach((e) => {
            const active = arr.includes(e.id);
            const r = document.createElement('div');
            r.className = 'kbvk-item';
            r.innerHTML = `<span>${e.ten}</span>`;
            const b = document.createElement('button');
            b.className = active ? 'kbvk-btn-del' : 'kbvk-add-one';
            b.textContent = active ? 'Bỏ chọn' : (mode === 'keep' ? '+ Giữ' : '+ Cấm');
            b.onclick = () => {
              const i = arr.indexOf(e.id);
              if (i >= 0) arr.splice(i, 1);
              else arr.push(e.id);
              saveKmOpt(kmOpt); KM_PREVIEW = null; refreshPicker();
            };
            r.appendChild(b);
            pList.appendChild(r);
          });
        }
        inpP.oninput = () => { UI_STATE.kmPickerSearch = inpP.value; refreshPicker(); };
        refreshPicker();
        box.appendChild(pList);
        body.appendChild(box);
      }

      const rowRunOpt = document.createElement('div');
      rowRunOpt.className = 'kbvk-row';
      const btnCalc = document.createElement('button');
      btnCalc.className = 'kbvk-btn-primary'; btnCalc.style.flex = '1';
      btnCalc.textContent = '⚔ Xếp bộ Chiến đấu (Xem so sánh chỉ số)';
      btnCalc.onclick = () => { KM_PREVIEW = runMeridianOptimizer(nv, ctx, kmOpt); renderModal(); };
      rowRunOpt.appendChild(btnCalc);

      if (KM_HISTORY.length > 0) {
        const last = KM_HISTORY[0];
        const btnKmUndo = document.createElement('button');
        btnKmUndo.className = 'kbvk-btn-undo';
        btnKmUndo.textContent = `↩ Hoàn tác (${KM_HISTORY.length}/3 · ${last.time})`;
        btnKmUndo.onclick = () => {
          const snap = KM_HISTORY.shift();
          if (snap && nv.kinhMach) {
            nv.kinhMach.manh = deepClone(snap.manh);
            KM_PREVIEW = null;
            showToast(`↩ Đã khôi phục cách xếp lúc ${snap.time}!`);
            renderModal();
          }
        };
        rowRunOpt.appendChild(btnKmUndo);
      }
      body.appendChild(rowRunOpt);

      // BẢNG SO SÁNH CHỈ SỐ THỰC CHIẾN CỦA BỘ (v3.4.1)
      if (KM_PREVIEW) {
        if (KM_PREVIEW.error) {
          const errB = document.createElement('div');
          errB.className = 'kbvk-banner warn';
          errB.textContent = '⚠ ' + KM_PREVIEW.error;
          body.appendChild(errB);
        } else {
          const { before, after, addedNames, removedNames } = KM_PREVIEW;

          const pills = document.createElement('div');
          pills.className = 'kbvk-km-pills';
          pills.innerHTML = `
            <div class="kbvk-km-pill"><span>Ô phủ kín</span><b>${before.totalCells} → ${after.totalCells}</b></div>
            <div class="kbvk-km-pill"><span>Số món</span><b>${before.pieceCount} → ${after.pieceCount}</b></div>
            <div class="kbvk-km-pill"><span>Tương sinh</span><b>${before.synergyCount} → ${after.synergyCount}</b></div>
            <div class="kbvk-km-pill"><span>Nghịch</span><b>${before.clashCount} → ${after.clashCount}</b></div>`;
          body.appendChild(pills);

          const statRows = [
            { key: 'linhLuc', label: 'Linh lực', pct: false, dec: true },
            { key: 'tocDo', label: 'Tốc độ', pct: false, dec: true },
            { key: 'khiHuyet', label: 'Khí huyết', pct: true, dec: true },
            { key: 'hoThe', label: 'Hộ thể', pct: true, dec: true },
            { key: 'dotPha', label: 'Đột phá', pct: true, dec: false },
            { key: 'khangTamMa', label: 'Kháng tâm ma', pct: true, dec: true },
            { key: 'uyLuc', label: 'Uy lực chiêu', pct: false, dec: true }
          ];

          const fmtStatVal = (v, pct, dec) => fmtNumVi(v, dec) + (pct ? '%' : '');
          const fmtStatDiff = (d, pct, dec) => {
            if (Math.abs(d) < 0.05) return '0';
            const cls = d > 0 ? 'kbvk-diff-pos' : 'kbvk-diff-neg';
            return `<span class="${cls}">${d > 0 ? '+' : ''}${fmtNumVi(d, dec)}${pct ? '%' : ''}</span>`;
          };

          const tbl = document.createElement('table');
          tbl.className = 'kbvk-tbl';
          tbl.innerHTML = `
            <thead><tr><th>Chỉ số của bộ này</th><th>Trước</th><th>Sau khi xếp</th><th>Chênh lệch</th></tr></thead>
            <tbody>
              ${statRows.map((r) => {
                const bv = before.stats[r.key] || 0;
                const av = after.stats[r.key] || 0;
                return `<tr><td>${r.label}</td><td>${fmtStatVal(bv, r.pct, r.dec)}</td><td><b>${fmtStatVal(av, r.pct, r.dec)}</b></td><td>${fmtStatDiff(av - bv, r.pct, r.dec)}</td></tr>`;
              }).join('')}
            </tbody>`;
          body.appendChild(tbl);

          if (addedNames.length || removedNames.length) {
            const chg = document.createElement('div');
            chg.className = 'kbvk-note';
            chg.innerHTML = (addedNames.length ? `<b>+ Lắp thêm:</b> ${addedNames.slice(0, 6).join(', ')}${addedNames.length > 6 ? '...' : ''}<br>` : '')
              + (removedNames.length ? `<b>- Gỡ ra:</b> ${removedNames.slice(0, 6).join(', ')}${removedNames.length > 6 ? '...' : ''}` : '');
            body.appendChild(chg);
          }

          const btnApply = document.createElement('button');
          btnApply.className = 'kbvk-btn-primary';
          btnApply.style.background = 'linear-gradient(135deg, #15803d, #166534)';
          btnApply.style.borderColor = '#4ade80';
          btnApply.textContent = '✅ Áp dụng bộ Kinh Mạch này (Lưu Undo 3 bước)';
          btnApply.onclick = () => {
            saveUndoSnapshot(nv, meta, 'Tự xếp kinh mạch');
            KM_HISTORY.unshift({ time: new Date().toLocaleTimeString('vi-VN'), manh: deepClone(nv.kinhMach.manh || []) });
            if (KM_HISTORY.length > 3) KM_HISTORY.pop();
            nv.kinhMach.manh = deepClone(KM_PREVIEW.placements);
            KM_PREVIEW = null;
            showToast('✅ Đã áp dụng cách xếp Kinh Mạch mới!');
            renderModal();
          };
          footer.appendChild(btnApply);
        }
      }

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Mod giữ ${KM_HISTORY.length}/3 cách xếp cũ gần nhất · Nhớ Lưu tiến trình game.`;
      footer.prepend(note);

    // ==================== TAB 5: RADAR & NPC ====================
    } else if (UI_STATE.tab === 'radar_npc') {
      const rowSub = document.createElement('div');
      rowSub.className = 'kbvk-row';
      [
        { id: 'events', label: '🗺 Sự Kiện & Đấu Giá' },
        { id: 'sects', label: '🏯 Vị Trí Tông Môn' },
        { id: 'npc', label: '🤝 Quản Lý NPC' }
      ].forEach((s) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.radarSub === s.id ? ' active' : '');
        b.textContent = s.label;
        b.onclick = () => { UI_STATE.radarSub = s.id; renderModal(); };
        rowSub.appendChild(b);
      });
      body.appendChild(rowSub);

      if (UI_STATE.radarSub === 'events') {
        const rowS = document.createElement('div');
        rowS.className = 'kbvk-row';
        rowS.innerHTML = '<div class="kbvk-label">Tìm sự kiện:</div>';
        const inpR = document.createElement('input');
        inpR.type = 'text'; inpR.className = 'kbvk-input'; inpR.style.flex = '1';
        inpR.placeholder = 'Tìm theo tên sự kiện, địa điểm, phần thưởng...';
        inpR.value = UI_STATE.radarSearch;
        rowS.appendChild(inpR);
        body.appendChild(rowS);

        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list'; listBox.style.maxHeight = '320px';
        const note = document.createElement('div');
        note.className = 'kbvk-note';

        function refreshEvents() {
          const allEvs = scanRadarEvents(run, ctx).filter((e) => matchSearch(UI_STATE.radarSearch, e.title, e.place, e.slot, e.reward));
          listBox.innerHTML = '';
          if (allEvs.length === 0) {
            listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có sự kiện hoặc đấu giá nào khớp.</div>';
          } else {
            allEvs.forEach((ev) => {
              const row = document.createElement('div');
              row.className = 'kbvk-item';
              const remTxt = ev.remainYears !== null ? ` · ⏳ Còn ~${ev.remainYears.toFixed(1)} năm` : '';
              const left = document.createElement('div');
              left.innerHTML = `<div><b>${ev.title}</b> <span class="kbvk-item-meta">· 📍 ${ev.place}${remTxt}</span></div>`
                + `<div class="kbvk-item-desc">🎁 Thưởng/Hàng: ${ev.reward}</div>`;
              const btnGo = document.createElement('button');
              btnGo.className = 'kbvk-add-one';
              btnGo.textContent = '📍 Đi tới';
              btnGo.onclick = () => focusSlotOnGameMap(ev.slot, ev.place);
              row.append(left, btnGo);
              listBox.appendChild(row);
            });
          }
          note.textContent = `Vị trí hiện tại: ${resolvePlaceName(run, ctx, run && run.viTri)} · Tìm thấy ${allEvs.length} điểm nóng.`;
        }
        inpR.oninput = () => { UI_STATE.radarSearch = inpR.value; refreshEvents(); };
        body.appendChild(listBox);
        footer.append(note);
        refreshEvents();
      } else if (UI_STATE.radarSub === 'sects') {
        const rowS = document.createElement('div');
        rowS.className = 'kbvk-row';
        rowS.innerHTML = '<div class="kbvk-label">Tìm tông:</div>';
        const inpR = document.createElement('input');
        inpR.type = 'text'; inpR.className = 'kbvk-input'; inpR.style.flex = '1';
        inpR.placeholder = 'Tìm theo tên tông môn, địa điểm hoặc chưởng môn...';
        inpR.value = UI_STATE.radarSearch;
        rowS.appendChild(inpR);
        body.appendChild(rowS);

        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list'; listBox.style.maxHeight = '320px';
        const note = document.createElement('div');
        note.className = 'kbvk-note';

        function refreshSects() {
          const allS = scanRadarSects(run, ctx).filter((s) => matchSearch(UI_STATE.radarSearch, s.place, s.slot, s.head, s.traits));
          listBox.innerHTML = '';
          if (allS.length === 0) {
            listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy tông môn nào.</div>';
          } else {
            allS.slice(0, 120).forEach((s) => {
              const row = document.createElement('div');
              row.className = 'kbvk-item';
              const mine = s.isMine ? ' <b style="color:#4ade80">[Tông mình]</b>' : '';
              const left = document.createElement('div');
              left.innerHTML = `<div><b>${s.place}</b>${mine} <span class="kbvk-item-meta">· Thực lực: ${s.power} · Đứng đầu: ${s.head}</span></div>`;
              const btnGo = document.createElement('button');
              btnGo.className = 'kbvk-add-one';
              btnGo.textContent = '📍 Đi tới';
              btnGo.onclick = () => focusSlotOnGameMap(s.slot, s.place);
              row.append(left, btnGo);
              listBox.appendChild(row);
            });
          }
          note.textContent = `Tổng ${allS.length} tông môn / thế lực · Bấm "Đi tới" để định vị ngay trên bản đồ game.`;
        }
        inpR.oninput = () => { UI_STATE.radarSearch = inpR.value; refreshSects(); };
        body.appendChild(listBox);
        footer.append(note);
        refreshSects();
      } else {
        const npcMap = (run && run.npc && typeof run.npc === 'object') ? run.npc : {};
        const rowSearch = document.createElement('div');
        rowSearch.className = 'kbvk-row';
        rowSearch.innerHTML = '<div class="kbvk-label">Tìm NPC:</div>';
        const inpNpc = document.createElement('input');
        inpNpc.type = 'text'; inpNpc.className = 'kbvk-input'; inpNpc.style.flex = '1';
        inpNpc.placeholder = 'Gõ tên NPC hoặc ID (có dấu / không dấu)...';
        inpNpc.value = UI_STATE.npcSearch;
        rowSearch.appendChild(inpNpc);
        body.appendChild(rowSearch);

        const listBox = document.createElement('div');
        listBox.className = 'kbvk-list'; listBox.style.maxHeight = '300px';
        const countNote = document.createElement('div');
        countNote.className = 'kbvk-note';
        const btnMaxAllNpc = document.createElement('button');
        btnMaxAllNpc.className = 'kbvk-btn-primary';

        function getFilteredNpcs() {
          const arr = [];
          Object.keys(npcMap).forEach((id) => {
            const n = npcMap[id];
            if (!n || typeof n !== 'object') return;
            const ten = String(n.ten || n.name || id);
            if (!matchSearch(UI_STATE.npcSearch, ten, id)) return;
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
              btnAdd20.className = 'kbvk-qbtn'; btnAdd20.textContent = '+20';
              btnAdd20.onclick = () => {
                entry.n.haoCam = Math.min(100, (Number(entry.n.haoCam) || 0) + 20);
                showToast(`💖 Hảo cảm ${entry.ten}: ${entry.n.haoCam}`);
                refreshNpcList();
              };

              const btnMax = document.createElement('button');
              btnMax.className = 'kbvk-add-one'; btnMax.textContent = '💖 Max 100';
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
          countNote.textContent = `Tìm thấy ${list.length} NPC trong kiếp hiện tại · Nhớ Lưu tiến trình.`;
          btnMaxAllNpc.textContent = `💖 Max 100 tất cả (${list.length} NPC)`;
          btnMaxAllNpc.disabled = list.length === 0;
          btnMaxAllNpc.onclick = () => {
            list.forEach((entry) => { entry.n.haoCam = 100; });
            showToast(`💖 Đã kéo hảo cảm lên 100 cho ${list.length} NPC!`);
            refreshNpcList();
          };
        }

        inpNpc.oninput = () => { UI_STATE.npcSearch = inpNpc.value; UI_STATE.npcLimit = 80; refreshNpcList(); };
        body.appendChild(listBox);
        footer.append(countNote, btnMaxAllNpc);
        refreshNpcList();
      }

    // ==================== TAB 6: HỆ THỐNG ====================
    } else {
      const cfg = loadSysCfg();
      const rep = apiRep || checkGameApi(TT_REF);

      const secApi = document.createElement('div');
      secApi.className = 'kbvk-sec-title';
      secApi.textContent = '🛡 Kiểm Tra Cấu Trúc API Game';
      body.appendChild(secApi);

      const apiBanner = document.createElement('div');
      apiBanner.className = 'kbvk-banner ' + (rep.status === 'error' ? 'err' : 'ok');
      apiBanner.innerHTML = `<div>${rep.status === 'error'
        ? `🔴 LỖI API: Phát hiện ${rep.errors.length} thành phần bị đổi cấu trúc!`
        : `🟢 TƯƠNG THÍCH TỐT: Game ${rep.gameVer} · apiVersion ${rep.apiVer ?? '?'} · Mọi API cốt lõi ổn định.`}</div>`;
      body.appendChild(apiBanner);

      const pre = document.createElement('div');
      pre.className = 'kbvk-pre';
      pre.textContent = buildDiagnosticText();
      body.appendChild(pre);

      const rowApiBtns = document.createElement('div');
      rowApiBtns.className = 'kbvk-row';

      const btnRescan = document.createElement('button');
      btnRescan.className = 'kbvk-qbtn'; btnRescan.textContent = '🔍 Quét lại API';
      btnRescan.onclick = () => { checkGameApi(TT_REF); showToast('🔍 Đã quét lại API.'); renderModal(); };

      const btnCopyDiag = document.createElement('button');
      btnCopyDiag.className = 'kbvk-add-one'; btnCopyDiag.textContent = '📋 Copy báo lỗi API';
      btnCopyDiag.onclick = async () => {
        const txt = buildDiagnosticText();
        try { await navigator.clipboard.writeText(txt); showToast('📋 Đã chép báo lỗi API!'); }
        catch (_) { prompt('Copy đoạn báo lỗi API:', txt); }
      };

      rowApiBtns.append(btnRescan, btnCopyDiag);
      body.appendChild(rowApiBtns);

      const secUpd = document.createElement('div');
      secUpd.className = 'kbvk-sec-title';
      secUpd.textContent = '🔄 Tự Động Cập Nhật & Phím Tắt';
      body.appendChild(secUpd);

      const rowUrl = document.createElement('div');
      rowUrl.className = 'kbvk-row';
      rowUrl.innerHTML = '<div class="kbvk-label">Link JSON:</div>';
      const inpUrl = document.createElement('input');
      inpUrl.type = 'text'; inpUrl.className = 'kbvk-input'; inpUrl.style.flex = '1';
      inpUrl.value = cfg.updateUrl;
      const btnSaveUrl = document.createElement('button');
      btnSaveUrl.className = 'kbvk-qbtn'; btnSaveUrl.textContent = 'Lưu link';
      btnSaveUrl.onclick = () => { cfg.updateUrl = inpUrl.value.trim(); saveSysCfg(cfg); showToast('✅ Đã lưu link cập nhật!'); };
      rowUrl.append(inpUrl, btnSaveUrl);
      body.appendChild(rowUrl);

      const rowAuto = document.createElement('div');
      rowAuto.className = 'kbvk-row';
      const chkAuto = document.createElement('input');
      chkAuto.type = 'checkbox'; chkAuto.id = 'kbvk-auto-chk'; chkAuto.checked = cfg.autoCheck;
      chkAuto.onchange = () => { cfg.autoCheck = chkAuto.checked; saveSysCfg(cfg); };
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
        showToast(`⌨ Đã đổi phím tắt sang: ${getHotkeyLabel(cfg.hotkey)}`);
      };
      rowHotkey.appendChild(selHk);
      body.appendChild(rowHotkey);

      const updStatus = document.createElement('div');
      updStatus.className = 'kbvk-banner ' + (UPDATE_INFO.status === 'available' || UPDATE_INFO.status === 'installed' ? 'ok' : (UPDATE_INFO.status === 'error' ? 'err' : 'warn'));
      updStatus.innerHTML = `<div><b>Trạng thái cập nhật:</b> ${UPDATE_INFO.msg}${UPDATE_INFO.remote && UPDATE_INFO.remote.changelog ? '<br>📝 ' + UPDATE_INFO.remote.changelog : ''}</div>`;
      body.appendChild(updStatus);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Phiên bản hiện tại: v${MOD_VER} · Tương thích mọi save & mod khác.`;

      const btnGroup = document.createElement('div');
      btnGroup.style.cssText = 'display:flex;gap:8px;';

      const btnCheckUpd = document.createElement('button');
      btnCheckUpd.className = 'kbvk-qbtn'; btnCheckUpd.textContent = '🔄 Kiểm tra bản mới';
      btnCheckUpd.onclick = async () => {
        cfg.updateUrl = inpUrl.value.trim(); saveSysCfg(cfg);
        await checkModUpdate(false); renderModal();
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
    injectStyles();
    const oldBtn = document.getElementById('btn-bang-tu-tien-pham');
    if (oldBtn) oldBtn.remove();
    const oldHud = document.getElementById('kbvk-pin-hud');
    if (oldHud) oldHud.remove();
    if (document.getElementById('btn-kho-bao-van-kiep')) return;

    const btn = document.createElement('button');
    btn.id = 'btn-kho-bao-van-kiep';
    btn.innerHTML = '<span class="kbvk-fab-ico">✦</span><span>Kho Bảo</span>';

    try {
      const savedPos = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
      if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
        btn.style.bottom = 'auto';
        btn.style.left = Math.max(8, Math.min(window.innerWidth - 110, savedPos.left)) + 'px';
        btn.style.top = Math.max(8, Math.min(window.innerHeight - 40, savedPos.top)) + 'px';
      }
    } catch (_) {}

    btn.title = `Kho Bảo Vạn Kiếp v${MOD_VER} (${getHotkeyLabel(loadSysCfg().hotkey)}) · Kéo để di chuyển`;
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
            showToast('🔴 Kho Bảo Vạn Kiếp: Phát hiện game đổi cấu trúc API! Bấm nút góc trái để xem.');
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
