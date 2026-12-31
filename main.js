(function () {
  'use strict';
  const MOD_ID = 'bang_tu_tien_pham';
  const MOD_NAME = 'Kho Bảo Vạn Kiếp · All-in-One';
  const MOD_VER = '3.4.5';
  const TARGET_GAME_VER = '0.3.6d';
  const TARGET_API_VER = 1;
  const CFG_KEY = 'mod:' + MOD_ID + ':sys_cfg';
  const FAV_KEY = 'mod:' + MOD_ID + ':favs';
  const POS_KEY = 'mod:' + MOD_ID + ':fab_pos';
  const KM_OPT_KEY = 'mod:' + MOD_ID + ':km_opt';
  const SAVE_KEY = 'mod:' + MOD_ID + ':quick_save';
  const DEFAULT_UPDATE_URL = 'https://raw.githubusercontent.com/SkyOcean-PTD/kho-bao-van-kiep-tu-tien/main/version.json';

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
    trung_thu: 'Trứng linh thú',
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
  const FAMILY_ROLES = new Set(['dao_lu', 'concubine', 'con', 'chau', 'father', 'mother', 'elder_sibling', 'younger_sibling', 'mentor', 'su_phu', 'de_tu', 'tri_ky', 'ket_nghia']);

  let TT_REF = null;
  const SYS_ERRORS = [];
  const TAB_BROKEN = {};
  let LAST_API_REPORT = null;
  let UPDATE_INFO = { status: 'idle', msg: 'Chưa kiểm tra', remote: null };
  let UNDO_SNAPSHOT = null;
  let KM_HISTORY = [];
  let KM_PREVIEW = null;

  // ===== 1. PROXY TỰ DÒ HÀM C(m) TRONG TT.core =====
  const FN_CACHE = {};
  const CORE_PROXY = {};
  function findInCore(k) {
    if (typeof k !== 'string' || !TT_REF || !TT_REF.core) return undefined;
    if (k in FN_CACHE) return FN_CACHE[k];
    let hit;
    const ix = TT_REF.core.index;
    if (ix && ix[k] !== undefined) hit = ix[k];
    else {
      for (const m of Object.keys(TT_REF.core)) {
        const o = TT_REF.core[m];
        if (o && o[k] !== undefined) { hit = o[k]; break; }
      }
    }
    FN_CACHE[k] = hit;
    return hit;
  }

  function C(m) {
    if (!TT_REF || !TT_REF.core) return {};
    if (CORE_PROXY[m]) return CORE_PROXY[m];
    const base = TT_REF.core[m] || {};
    CORE_PROXY[m] = new Proxy(base, {
      get(t, k) {
        const v = t[k];
        if (v !== undefined || typeof k !== 'string' || k === 'then' || k.startsWith('__')) return v;
        return findInCore(k);
      }
    });
    return CORE_PROXY[m];
  }

  function fn(m, k) {
    const f = C(m)[k];
    return typeof f === 'function' ? f : null;
  }

  function safe(f, fb) {
    try { return f(); } catch (_) { return fb; }
  }

  function idGoc(id) {
    if (typeof id !== 'string') return '';
    if (!id.includes('~')) return id;
    if (TT_REF && typeof TT_REF.itemBase === 'function') {
      return safe(() => TT_REF.itemBase(id), id.split('~')[0]);
    }
    return id.split('~')[0];
  }

  // ===== HỖ TRỢ CẦU TỰ 100% (CHUẨN BALANCE/FAMILY + FAMILYBALANCESETTERS) =====
  const FAMILY_PATCH = {
    active: false,
    mode: 'off', // off | patched | readonly
    savedBalance: [],
    lastStatus: 'Chưa bật'
  };

  function getFamilyModules() {
    const core = TT_REF && TT_REF.core;
    if (!core || typeof core !== 'object') return [];
    const priority = ['character/family', 'balance/family', 'family'];
    const out = [];
    const seen = new Set();
    for (const k of priority) {
      if (core[k] && typeof core[k] === 'object' && !seen.has(core[k])) {
        seen.add(core[k]);
        out.push({ name: k, mod: core[k] });
      }
    }
    return out;
  }

  function makeBoostedValue(orig, targetNum) {
    if (typeof orig === 'number') return targetNum;
    if (Array.isArray(orig)) return orig.map((v) => (typeof v === 'number' ? targetNum : v));
    if (orig && typeof orig === 'object') {
      const clone = {};
      Object.keys(orig).forEach((k) => {
        clone[k] = typeof orig[k] === 'number' ? targetNum : orig[k];
      });
      return clone;
    }
    return targetNum;
  }

  function applyBalanceKey(BF, key, targetNum) {
    if (!BF || !(key in BF)) return false;
    const orig = BF[key];
    const nextVal = makeBoostedValue(orig, targetNum);
    const setters = BF.familyBalanceSetters;

    // 1. Ưu tiên dùng familyBalanceSetters gốc của game
    if (setters && typeof setters === 'object' && typeof setters[key] === 'function') {
      try {
        const snap = deepClone(orig);
        setters[key](nextVal);
        FAMILY_PATCH.savedBalance.push({ BF, key, orig: snap !== null ? snap : orig, via: 'setter' });
        return true;
      } catch (_) {}
    }

    // 2. Nếu là Array hoặc Object, sửa trực tiếp phần tử bên trong (vượt qua ES Module read-only)
    if (Array.isArray(orig)) {
      try {
        const snap = orig.slice();
        for (let i = 0; i < orig.length; i++) {
          if (typeof orig[i] === 'number') orig[i] = targetNum;
        }
        FAMILY_PATCH.savedBalance.push({ BF, key, orig: snap, via: 'array' });
        return true;
      } catch (_) {}
    } else if (orig && typeof orig === 'object') {
      try {
        const snap = deepClone(orig);
        Object.keys(orig).forEach((k) => {
          if (typeof orig[k] === 'number') orig[k] = targetNum;
        });
        FAMILY_PATCH.savedBalance.push({ BF, key, orig: snap, via: 'object' });
        return true;
      } catch (_) {}
    }

    // 3. Thử gán trực tiếp nếu module cho ghi
    try {
      BF[key] = nextVal;
      if (BF[key] === nextVal) {
        FAMILY_PATCH.savedBalance.push({ BF, key, orig, via: 'assign' });
        return true;
      }
    } catch (_) {}
    return false;
  }

  function applyConceiveBoost(enable) {
    const BF = TT_REF && TT_REF.core && TT_REF.core['balance/family'];
    try {
      if (enable) {
        if (FAMILY_PATCH.active) return true;
        FAMILY_PATCH.savedBalance = [];
        let okCount = 0;
        if (BF) {
          const targets = [
            ['CONCEIVE_CHANCE', 1],
            ['CONCUBINE_CONCEIVE', 1],
            ['CONCEIVE_FAIL_BONUS', 1],
            ['CROSS_RACE_CONCEIVE_MULT', 1],
            ['CONCEIVE_COOLDOWN', 0],
            ['CONCUBINE_COOLDOWN', 0]
          ];
          for (const [k, val] of targets) {
            if (applyBalanceKey(BF, k, val)) okCount++;
          }
        }
        const { run, nv } = getContext();
        const cleared = clearConceiveCooldowns(run, nv);
        FAMILY_PATCH.active = true;
        if (okCount > 0) {
          FAMILY_PATCH.mode = 'patched';
          FAMILY_PATCH.lastStatus = `Đã đẩy ${okCount} thông số balance/family (100% tỉ lệ · 0 hồi chiêu) + xóa ${cleared} cờ`;
        } else {
          FAMILY_PATCH.mode = 'readonly';
          FAMILY_PATCH.lastStatus = `Không ghi được balance/family · Đã xóa ${cleared} cờ hồi chiêu`;
        }
        return okCount > 0;
      } else {
        for (let i = FAMILY_PATCH.savedBalance.length - 1; i >= 0; i--) {
          const item = FAMILY_PATCH.savedBalance[i];
          try {
            if (item.via === 'setter' && item.BF.familyBalanceSetters && typeof item.BF.familyBalanceSetters[item.key] === 'function') {
              item.BF.familyBalanceSetters[item.key](item.orig);
            } else if (item.via === 'array' && Array.isArray(item.BF[item.key])) {
              for (let j = 0; j < item.orig.length; j++) item.BF[item.key][j] = item.orig[j];
            } else if (item.via === 'object' && item.BF[item.key] && typeof item.BF[item.key] === 'object') {
              Object.keys(item.orig).forEach((k) => { item.BF[item.key][k] = item.orig[k]; });
            } else {
              item.BF[item.key] = item.orig;
            }
          } catch (_) {}
        }
        FAMILY_PATCH.savedBalance = [];
        FAMILY_PATCH.active = false;
        FAMILY_PATCH.mode = 'off';
        FAMILY_PATCH.lastStatus = 'Đã tắt';
        return true;
      }
    } catch (e) {
      logSysError('applyConceiveBoost', e);
      FAMILY_PATCH.mode = 'readonly';
      FAMILY_PATCH.lastStatus = 'Lỗi patch: ' + (e && e.message ? e.message : e);
      return false;
    }
  }

  function clearCooldownFieldsOnObj(obj, depth) {
    if (!obj || typeof obj !== 'object' || (depth || 0) > 2) return 0;
    let cleared = 0;
    const keyRe = /conceive|cauTu|cau_tu|birth|sinhCon|sinh_con|pregnant|thai|mangThai|lastConceive|namCauTu|namSinhCon/i;
    Object.keys(obj).forEach((k) => {
      if (!keyRe.test(k)) return;
      const v = obj[k];
      if (typeof v === 'number' && v !== 0) { obj[k] = 0; cleared++; }
      else if (typeof v === 'boolean' && v) { obj[k] = false; cleared++; }
      else if (v && typeof v === 'object' && !Array.isArray(v)) {
        cleared += clearCooldownFieldsOnObj(v, (depth || 0) + 1);
      }
    });
    return cleared;
  }

  function clearConceiveCooldowns(run, nv, onlyNpc) {
    let cleared = 0;
    const targets = onlyNpc ? [onlyNpc] : (run && run.npc ? Object.values(run.npc) : []);
    targets.forEach((n) => {
      if (!n || typeof n !== 'object') return;
      if (!onlyNpc && n.danhPhan !== 'dao_lu' && n.danhPhan !== 'concubine') return;
      cleared += clearCooldownFieldsOnObj(n, 0);
      if (typeof n.haoCam === 'number' && n.haoCam < 100) { n.haoCam = 100; cleared++; }
      if (n.chuaGap) { n.chuaGap = false; cleared++; }
    });
    if (run && run.flags && typeof run.flags === 'object') {
      Object.keys(run.flags).forEach((k) => {
        if (/conceive|cau_?tu|birth|sinh_?con|thai/i.test(k) && /cd|cooldown|block|lock|wait|fail|delay|nam|year/i.test(k)) {
          delete run.flags[k];
          cleared++;
        }
      });
    }
    if (run && run.cooldowns && typeof run.cooldowns === 'object') {
      cleared += clearCooldownFieldsOnObj(run.cooldowns, 0);
    }
    if (nv && typeof nv === 'object') {
      cleared += clearCooldownFieldsOnObj(nv, 0);
    }
    return cleared;
  }

  function getNpcAge(run, n) {
    if (!n || typeof n !== 'object') return null;
    if (typeof n.namSinh === 'number' && run && typeof run.nam === 'number') {
      return Math.max(0, Math.floor(run.nam - n.namSinh));
    }
    if (typeof n.tuoi === 'number') return Math.floor(n.tuoi);
    return null;
  }

  function rejuvenateNpc(run, n, targetAge) {
    if (!n || typeof n !== 'object') return false;
    const age = Math.max(18, Math.floor(Number(targetAge) || 20));
    if (run && typeof run.nam === 'number') {
      n.namSinh = Math.floor(run.nam - age);
    }
    if (typeof n.tuoi === 'number') n.tuoi = age;
    return true;
  }

  function getConceiveBlockReason(ctx, run, npcId, npcObj) {
    const FA = C('character/family');
    if (!FA || typeof FA.conceiveBlock !== 'function') return null;
    const r1 = safe(() => FA.conceiveBlock(ctx, npcId), null);
    if (r1 === null || r1 === '') return null;
    if (typeof r1 === 'string' && r1.trim()) return r1;
    const r2 = safe(() => FA.conceiveBlock(ctx, npcObj), null);
    if (typeof r2 === 'string' && r2.trim()) return r2;
    return null;
  }

  function triggerDirectConceive(ctx, run, nv, npcId, npcObj) {
    if (!run || !nv || !npcObj) return { ok: false, msg: 'Thiếu dữ liệu Đạo lữ.' };
    if (!FAMILY_PATCH.active) applyConceiveBoost(true);
    const cleared = clearConceiveCooldowns(run, nv, npcObj);
    const cfg = loadSysCfg();
    if (!cfg.conceiveBoost) { cfg.conceiveBoost = true; saveSysCfg(cfg); }

    let rejuvNote = '';
    let blk = getConceiveBlockReason(ctx, run, npcId, npcObj);
    if (blk && /tuổi|già|cao|age/i.test(blk)) {
      rejuvenateNpc(run, npcObj, 20);
      rejuvNote = ' · đã trẻ hóa Đạo lữ về 20 tuổi';
      blk = getConceiveBlockReason(ctx, run, npcId, npcObj);
      if (blk && /tuổi|già|cao|age/i.test(blk)) {
        nv.tuoi = 20;
        if (typeof nv.namSinh === 'number' && typeof run.nam === 'number') {
          nv.namSinh = Math.floor(run.nam - 20);
        }
        rejuvNote = ' · đã trẻ hóa Đạo lữ & nhân vật chính về 20 tuổi';
        blk = getConceiveBlockReason(ctx, run, npcId, npcObj);
      }
    }

    const FA = C('character/family');
    const ch = (FA && typeof FA.conceiveChance === 'function') ? safe(() => FA.conceiveChance(ctx, npcObj), null) : null;
    const pct = typeof ch === 'number' ? Math.round(ch * 100) + '%' : '100%';
    if (blk) {
      return {
        ok: true,
        msg: `👶 Đã bật Cầu tự ${pct}${rejuvNote} (xóa ${cleared} cờ) · Lưu ý còn chặn: ${blk}`
      };
    }
    return {
      ok: true,
      msg: `👶 Sẵn sàng Cầu tự ${pct}${rejuvNote} cho ${npcObj.ten || npcId}! Đứng cùng ô rồi bấm Cầu tự trong bảng Nhân mạch game.`
    };
  }

  function buildConceiveDiag(ctx, run) {
    const BF = TT_REF && TT_REF.core && TT_REF.core['balance/family'];
    const FA = C('character/family');
    const nv = run && run.nhanVat;
    const lines = [
      `=== SOI API CẦU TỰ · v${MOD_VER} ===`,
      `Trạng thái patch: ${FAMILY_PATCH.mode} (${FAMILY_PATCH.lastStatus})`,
      `Nhân vật chính: tuổi=${nv ? Math.floor(Number(nv.tuoi) || 0) : '?'} | năm hiện tại=${run ? Math.floor(Number(run.nam) || 0) : '?'}`
    ];
    if (BF) {
      lines.push(`balance/family: CONCEIVE_CHANCE=${JSON.stringify(BF.CONCEIVE_CHANCE)} | CONCEIVE_COOLDOWN=${JSON.stringify(BF.CONCEIVE_COOLDOWN)} | CONCUBINE_CONCEIVE=${JSON.stringify(BF.CONCUBINE_CONCEIVE)}`);
      lines.push(`familyBalanceSetters type: ${typeof BF.familyBalanceSetters} | keys: ${BF.familyBalanceSetters && typeof BF.familyBalanceSetters === 'object' ? Object.keys(BF.familyBalanceSetters).slice(0, 12).join(', ') : 'N/A'}`);
    }
    if (run && run.npc) {
      const partner = Object.entries(run.npc).find(([, n]) => n && (n.danhPhan === 'dao_lu' || n.danhPhan === 'concubine'));
      if (partner) {
        const [pid, pn] = partner;
        const age = getNpcAge(run, pn);
        const ch = FA && typeof FA.conceiveChance === 'function' ? safe(() => FA.conceiveChance(ctx, pn), 'err') : 'N/A';
        const blkId = FA && typeof FA.conceiveBlock === 'function' ? safe(() => FA.conceiveBlock(ctx, pid), 'err') : 'N/A';
        const blkObj = FA && typeof FA.conceiveBlock === 'function' ? safe(() => FA.conceiveBlock(ctx, pn), 'err') : 'N/A';
        lines.push(`Đạo lữ mẫu (${pid} · danhPhan=${pn.danhPhan} · tuổi=${age ?? '?'} · namSinh=${pn.namSinh}): conceiveChance=${ch} | block(id)=${JSON.stringify(blkId)} | block(obj)=${JSON.stringify(blkObj)}`);
      }
    }
    return lines.join('\n');
  }

  // ===== CHUẨN HÓA & ĐỊNH DẠNG =====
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
    return v.toLocaleString('vi-VN', { minimumFractionDigits: dec ? 1 : 0, maximumFractionDigits: dec ? 1 : 0 });
  }

  function fmtYears(y) {
    if (typeof y !== 'number' || !isFinite(y)) return '';
    if (y <= 0) return 'Tại đây';
    if (y < 1 / 12) return '< 1 tháng';
    if (y < 1) return Math.max(1, Math.round(y * 12)) + ' tháng';
    return (Math.round(y * 10) / 10).toLocaleString('vi-VN') + ' năm';
  }

  // ===== LƯU CỤC BỘ =====
  function loadFavs() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) { return new Set(); }
  }
  const FAV_SET = loadFavs();
  function saveFavs() { try { localStorage.setItem(FAV_KEY, JSON.stringify([...FAV_SET])); } catch (_) {} }
  function toggleFav(id) {
    if (FAV_SET.has(id)) FAV_SET.delete(id);
    else FAV_SET.add(id);
    saveFavs();
  }

  function loadKmOpt() {
    try {
      const raw = JSON.parse(localStorage.getItem(KM_OPT_KEY) || '{}');
      return {
        goal: ['chien', 'bequan', 'dotpha'].includes(raw.goal) ? raw.goal : 'chien',
        pathElem: typeof raw.pathElem === 'string' ? raw.pathElem : 'bang',
        loadout: Number.isInteger(raw.loadout) ? raw.loadout : 0,
        allowEvil: !!raw.allowEvil,
        allowClash: !!raw.allowClash,
        useBag: !!raw.useBag,
        useStorage: !!raw.useStorage,
        pin: Array.isArray(raw.pin) ? raw.pin : [],
        keep: Array.isArray(raw.keep) ? raw.keep : [],
        ban: Array.isArray(raw.ban) ? raw.ban : []
      };
    } catch (_) {
      return { goal: 'chien', pathElem: 'bang', loadout: 0, allowEvil: false, allowClash: false, useBag: false, useStorage: false, pin: [], keep: [], ban: [] };
    }
  }
  function saveKmOpt(opt) { try { localStorage.setItem(KM_OPT_KEY, JSON.stringify(opt)); } catch (_) {} }

  function deepClone(obj) { try { return JSON.parse(JSON.stringify(obj)); } catch (_) { return null; } }

  function saveUndoSnapshot(nv, meta, label) {
    if (!nv) return;
    UNDO_SNAPSHOT = {
      label: label || 'thao tác trước',
      time: new Date().toLocaleTimeString('vi-VN'),
      diemLuanHoi: meta ? meta.diemLuanHoi : undefined,
      nvData: deepClone({
        tuiDo: nv.tuiDo, familiars: nv.familiars, chiSo: nv.chiSo, kinhMach: nv.kinhMach,
        linhThach: nv.linhThach, congHien: nv.congHien, tuVi: nv.tuVi, binhCanh: nv.binhCanh,
        lichLuyen: nv.lichLuyen, thoNguyenThem: nv.thoNguyenThem, lifespanBonusPct: nv.lifespanBonusPct,
        breakthroughBonus: nv.breakthroughBonus, tucTue: nv.tucTue, oTuiThem: nv.oTuiThem,
        thuongThe: nv.thuongThe, fireToxin: nv.fireToxin, karmaDemon: nv.karmaDemon,
        intentPoints: nv.intentPoints, mainIntent: nv.mainIntent, chosenIntent: nv.chosenIntent,
        nghe: nv.nghe, donPhuong: nv.donPhuong, fire: nv.fire, natal: nv.natal, natalRunes: nv.natalRunes,
        drugUses: nv.drugUses, phamChat: nv.phamChat, kimDan: nv.kimDan, canhGioi: nv.canhGioi,
        tieuCanhGioi: nv.tieuCanhGioi, tuoi: nv.tuoi, lifespanLost: nv.lifespanLost, linhCan: nv.linhCan, theChat: nv.theChat
      })
    };
  }

  function performUndo(nv, meta) {
    if (!UNDO_SNAPSHOT || !UNDO_SNAPSHOT.nvData || !nv) { showToast('Không có thao tác nào để hoàn tác.'); return false; }
    const d = deepClone(UNDO_SNAPSHOT.nvData);
    if (!d) return false;
    Object.keys(d).forEach((k) => { if (d[k] !== undefined) nv[k] = d[k]; });
    if (meta && UNDO_SNAPSHOT.diemLuanHoi !== undefined) meta.diemLuanHoi = UNDO_SNAPSHOT.diemLuanHoi;
    const lbl = UNDO_SNAPSHOT.label;
    UNDO_SNAPSHOT = null;
    showToast(`↩ Đã hoàn tác: ${lbl}!`);
    return true;
  }

  function getOwnedQty(nv, id) {
    if (!nv || !nv.tuiDo) return 0;
    const base = idGoc(id);
    let total = 0;
    for (const k of Object.keys(nv.tuiDo)) {
      if (k === id || idGoc(k) === base) total += Number(nv.tuiDo[k]) || 0;
    }
    return total;
  }

  function removeSingleItem(nv, id, qty) {
    if (!nv || !nv.tuiDo) return false;
    const base = idGoc(id);
    const keys = Object.keys(nv.tuiDo).filter((k) => k === id || idGoc(k) === base);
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
    return String(it.moTa || it.mo_ta || it.mota || it.desc || it.description || '').replace(/\s+/g, ' ').trim();
  }

  function loadSysCfg() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CFG_KEY) || '{}');
      return {
        updateUrl: typeof parsed.updateUrl === 'string' ? parsed.updateUrl : DEFAULT_UPDATE_URL,
        autoCheck: parsed.autoCheck !== false,
        lastCheck: Number(parsed.lastCheck) || 0,
        hotkey: typeof parsed.hotkey === 'string' ? parsed.hotkey : 'F8',
        conceiveBoost: !!parsed.conceiveBoost
      };
    } catch (_) {
      return { updateUrl: DEFAULT_UPDATE_URL, autoCheck: true, lastCheck: 0, hotkey: 'F8', conceiveBoost: false };
    }
  }
  function saveSysCfg(cfg) { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (_) {} }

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
    if (hk === 'Alt+K') return e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'k' || e.key === 'K');
    if (e.ctrlKey || e.altKey || e.metaKey) return false;
    if (hk === 'Backquote') return e.code === 'Backquote' || e.key === '`' || e.key === '~';
    return e.key === hk;
  }

  function logSysError(where, err) {
    const msg = (err && (err.stack || err.message)) ? String(err.message || err) : String(err);
    SYS_ERRORS.unshift({ time: new Date().toLocaleTimeString('vi-VN'), where, msg });
    if (SYS_ERRORS.length > 25) SYS_ERRORS.pop();
    updateFabBadge();
  }

  function cmpVer(a, b) {
    const pa = String(a || '0').split('.').map((x) => parseInt(x, 10) || 0);
    const pb = String(b || '0').split('.').map((x) => parseInt(x, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const da = pa[i] || 0, db = pb[i] || 0;
      if (da !== db) return da > db ? 1 : -1;
    }
    return 0;
  }

  // ===== KIỂM TRA API GAME =====
  function checkGameApi(tt) {
    const t = tt || TT_REF;
    const gameVer = String((t && (t.gameVersion || t.version)) || '?');
    const apiVer = t && t.apiVersion != null ? Number(t.apiVersion) : null;
    const checks = [], errors = [], warnings = [];
    function addCheck(name, ok, detail, critical) {
      checks.push({ name, ok, detail, critical });
      if (!ok) { if (critical) errors.push(`${name}: ${detail}`); else warnings.push(`${name}: ${detail}`); }
    }
    addCheck('Đối tượng tt', !!t, t ? 'OK' : 'Không nhận được API game (tt)', true);
    addCheck('Phiên bản game', true, `Hiện tại: ${gameVer} (Mốc: ${TARGET_GAME_VER})`, false);
    if (apiVer !== null) addCheck('apiVersion', apiVer === TARGET_API_VER, `Hiện tại: ${apiVer}`, apiVer !== TARGET_API_VER);
    addCheck('tt.state()', !!(t && typeof t.state === 'function'), 'OK', true);
    addCheck('tt.game.readCtx()', !!(t && t.game && typeof t.game.readCtx === 'function'), 'OK', true);
    addCheck('TT.core Proxy', !!(t && t.core), t && t.core ? `OK (${Object.keys(t.core).length} module)` : 'Không có TT.core', false);
    addCheck('tinhKinhMach', !!fn('character/kinh_mach', 'tinhKinhMach'), fn('character/kinh_mach', 'tinhKinhMach') ? 'OK' : 'Thiếu hàm gốc', false);
    addCheck('character/family', getFamilyModules().length > 0, getFamilyModules().length > 0 ? `OK (${getFamilyModules().length} module · ${FAMILY_PATCH.mode})` : 'Thiếu module gia đình', false);
    const status = errors.length > 0 ? 'error' : 'ok';
    LAST_API_REPORT = { status, gameVer, apiVer, checkedAt: new Date().toLocaleTimeString('vi-VN'), checks, errors, warnings };
    updateFabBadge();
    return LAST_API_REPORT;
  }

  function buildDiagnosticText() {
    const rep = LAST_API_REPORT || checkGameApi(TT_REF);
    const lines = [
      `=== BÁO LỖI API · ${MOD_NAME} v${MOD_VER} ===`,
      `Game: ${rep.gameVer} (Mốc ${TARGET_GAME_VER}) · apiVersion: ${rep.apiVer}`,
      `Trạng thái: ${rep.status.toUpperCase()} · Lúc: ${rep.checkedAt}`,
      `Cầu tự: ${FAMILY_PATCH.mode} (${FAMILY_PATCH.lastStatus})`,
      `--- Kết quả kiểm tra ---`,
      ...rep.checks.map((c) => `${c.ok ? '[OK]' : (c.critical ? '[LỖI]' : '[CẢNH BÁO]')} ${c.name}: ${c.detail}`)
    ];
    if (SYS_ERRORS.length) {
      lines.push('--- Lỗi chạy thực tế ---');
      SYS_ERRORS.slice(0, 10).forEach((e) => lines.push(`[${e.time}] (${e.where}) ${e.msg}`));
    }
    return lines.join('\n');
  }

  // ===== TỰ ĐỘNG CẬP NHẬT MOD =====
  function openIdb(name) {
    return new Promise((resolve, reject) => {
      const rq = indexedDB.open(name);
      let created = false;
      rq.onupgradeneeded = () => { created = true; try { rq.transaction.abort(); } catch (_) {} };
      rq.onsuccess = () => { if (created) { rq.result.close(); reject(new Error('Không tìm thấy kho mod (tu-tien-mods).')); } else resolve(rq.result); };
      rq.onerror = () => reject(rq.error || new Error('Lỗi mở IndexedDB'));
    });
  }

  function idbTx(db, storeName, mode, fnOp) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const req = fnOp(tx.objectStore(storeName));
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
      if (!silent) showToast('⚙ Hãy nhập Link file version.json ở tab Hệ Thống.');
      updateFabBadge();
      return UPDATE_INFO;
    }
    UPDATE_INFO = { status: 'checking', msg: 'Đang kiểm tra bản mới...', remote: null };
    try {
      const sep = url.includes('?') ? '&' : '?';
      const resp = await fetch(url + sep + '_t=' + Date.now(), { cache: 'no-store' });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      if (!data || !data.version || !data.jsUrl) throw new Error('version.json thiếu version/jsUrl');
      cfg.lastCheck = Date.now();
      saveSysCfg(cfg);
      if (cmpVer(data.version, MOD_VER) > 0) {
        UPDATE_INFO = { status: 'available', msg: `Có bản mới v${data.version} (hiện tại v${MOD_VER})`, remote: data };
        if (!silent) showToast(`⬆ Có bản mới v${data.version}! Vào tab ⚙ Hệ Thống để cài.`);
      } else {
        UPDATE_INFO = { status: 'latest', msg: `Đang ở bản mới nhất (v${MOD_VER}).`, remote: data };
        if (!silent) showToast(`✓ Bạn đang dùng bản mới nhất (v${MOD_VER}).`);
      }
    } catch (e) {
      UPDATE_INFO = { status: 'error', msg: 'Lỗi kiểm tra: ' + (e.message || e), remote: null };
      logSysError('checkModUpdate', e);
      if (!silent) showToast('❌ Không kiểm tra được bản mới.');
    }
    updateFabBadge();
    return UPDATE_INFO;
  }

  async function installModUpdate() {
    if (!UPDATE_INFO.remote || !UPDATE_INFO.remote.jsUrl) return false;
    const remote = UPDATE_INFO.remote;
    try {
      showToast(`⏳ Đang tải bản v${remote.version}...`);
      const sep = remote.jsUrl.includes('?') ? '&' : '?';
      const jsResp = await fetch(remote.jsUrl + sep + '_t=' + Date.now(), { cache: 'no-store' });
      if (!jsResp.ok) throw new Error('HTTP ' + jsResp.status);
      const newJsText = await jsResp.text();
      try { new Function(newJsText); } catch (syntaxErr) { throw new Error('Lỗi cú pháp JS: ' + syntaxErr.message); }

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
        const cur = await idbTx(db, 'mods', 'readonly', (s) => s.get(MOD_ID));
        if (!cur) throw new Error('Mod chưa nằm trong kho IndexedDB.');
        const enc = new TextEncoder();
        const rec = Object.assign({}, cur, { id: MOD_ID, version: remote.version, updatedAt: Date.now() });
        if (cur.files && typeof cur.files === 'object') {
          const nextFiles = Object.assign({}, cur.files);
          nextFiles['main.js'] = enc.encode(newJsText).buffer;
          if (newYamlText) nextFiles['mod.yaml'] = enc.encode(newYamlText).buffer;
          rec.files = nextFiles;
        } else rec.code = newJsText;
        await idbTx(db, 'mods', 'readwrite', (s) => s.put(rec));
      } finally { db.close(); }
      try { navigator.serviceWorker && navigator.serviceWorker.controller && navigator.serviceWorker.controller.postMessage({ type: 'mod-changed', id: MOD_ID }); } catch (_) {}
      UPDATE_INFO = { status: 'installed', msg: `Đã cài v${remote.version}! Tải lại game để áp dụng.`, remote };
      updateFabBadge();
      if (confirm(`✅ Đã cài v${remote.version}!\nBấm OK để tải lại game ngay.`)) location.reload();
      return true;
    } catch (e) {
      logSysError('installModUpdate', e);
      alert('❌ Không thể tự cập nhật: ' + (e.message || e));
      return false;
    }
  }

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
    sectRecruitOnly: false,
    sectFitRootOnly: false,
    sectAlign: 'all', // all | chinh | ta
    npcFilter: 'all', // all | family | dao_lu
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
    for (const e of elems) if (selectedSet.has(e)) return true;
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
      const ia = order.indexOf(a), ib = order.indexOf(b);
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
      const p = Number(it.pham_cap ?? it.pham) || 1;
      if (UI_STATE.allGrade === '6+') { if (p < 6) return; }
      else if (UI_STATE.allGrade !== 'all') { if (p !== Number(UI_STATE.allGrade)) return; }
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
      const p = Number(it.pham_cap ?? it.pham) || 1;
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

  // ===== BẢO VỆ TÚI ĐỒ (GỒM BỘ KINH MẠCH KHÁC + BỘ ĐỒ ĐANG GOM + VẬT THEO KIẾP) =====
  function getProtectedItemIds(nv, ctx, meta) {
    const locked = new Set();
    if (!nv) return locked;
    if (Array.isArray(nv.lockedItems)) nv.lockedItems.forEach((id) => locked.add(idGoc(id)));
    FAV_SET.forEach((id) => locked.add(idGoc(id)));
    if (meta && Array.isArray(meta.vatTheoKiep)) meta.vatTheoKiep.forEach((id) => locked.add(idGoc(id)));
    if (nv.trangBi && typeof nv.trangBi === 'object') Object.values(nv.trangBi).forEach((id) => { if (id) locked.add(idGoc(id)); });
    if (nv.kinhMach && Array.isArray(nv.kinhMach.manh)) nv.kinhMach.manh.forEach((m) => { if (m && m.item) locked.add(idGoc(m.item)); });

    const loadouts = safe(() => C('character/meridianLoadout').loadoutsOf(nv), null) || (nv.kinhMach && nv.kinhMach.loadouts) || [];
    for (const lo of loadouts) {
      for (const p of (lo && lo.pieces) || []) if (p && p.item) locked.add(idGoc(p.item));
    }
    if (nv.fire && nv.fire.id) locked.add(idGoc(nv.fire.id));
    if (nv.natal && nv.natal.item) locked.add(idGoc(nv.natal.item));

    // Bảo vệ đồ thuộc bộ đồ (itemSets) đang gom (>= 2 món)
    const ct = ctx && ctx.content;
    if (ct && ct.itemSets && typeof ct.itemSets.values === 'function') {
      const ownedBase = new Set(Object.keys(nv.tuiDo || {}).filter((k) => (Number(nv.tuiDo[k]) || 0) > 0).map(idGoc));
      locked.forEach((id) => ownedBase.add(id));
      for (const B of ct.itemSets.values()) {
        if (!B || !Array.isArray(B.mon) || B.mon.length < 2) continue;
        const cnt = B.mon.filter((m) => ownedBase.has(m)).length;
        if (cnt >= 2) B.mon.forEach((m) => locked.add(m));
      }
    }

    const itemsMap = ct && ct.items;
    if (itemsMap && nv.tuiDo) {
      Object.keys(nv.tuiDo).forEach((rawKey) => {
        const base = idGoc(rawKey);
        const it = itemsMap.get(base);
        if (it && (it.loai === 'nhiem_vu' || it.quest || it.khongBan || it.theo_kiep)) locked.add(base);
      });
    }
    return locked;
  }

  function getCleanableItems(ctx, nv, meta) {
    if (!nv || !nv.tuiDo) return [];
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const locked = getProtectedItemIds(nv, ctx, meta);
    const list = [];
    Object.keys(nv.tuiDo).forEach((rawKey) => {
      const qty = Number(nv.tuiDo[rawKey]) || 0;
      if (qty <= 0) return;
      const base = idGoc(rawKey);
      if (locked.has(base)) return;
      const it = itemsMap && typeof itemsMap.get === 'function' ? itemsMap.get(base) : null;
      const pham = it ? (Number(it.pham_cap ?? it.pham) || 1) : 1;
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

  function getDeployedFamiliarIds(nv, ctx) {
    const set = new Set();
    if (!nv) return set;
    const res = safe(() => C('familiar/slots').fieldFamiliars(nv, ctx && ctx.content), null);
    if (res && Array.isArray(res.field)) {
      res.field.forEach((f) => { if (f && f.id) set.add(f.id); });
      return set;
    }
    if (nv.petSlot) set.add(nv.petSlot);
    if (Array.isArray(nv.familiarSlots)) nv.familiarSlots.forEach((id) => { if (id) set.add(id); });
    return set;
  }

  function maxFamiliarFull(fam) {
    if (!fam) return;
    fam.realm = 5; fam.stage = 3; fam.aptitude = 4; fam.bond = 100; fam.temper = 'hien';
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
      const cg = Number(en.canh_gioi ?? en.canhGioi ?? en.realm ?? en.bac ?? 0);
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
    }
    nv.tuiDo[finalId] = cur + n;
    return true;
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
        kind: item.kind, template: item.id, realm: UI_STATE.famTargetRealm, stage: UI_STATE.famTargetStage,
        exp: 0, aptitude: UI_STATE.famAptitude, element: elem, skills: skills.slice(),
        traits: ['nguyen_to', 'ho_chu'], skillSlots: Math.max(3, skills.length), traitSlots: 3,
        bond: 100, temper: 'hien', passives: [{ id: 'might', tier: 4 }, { id: 'agile', tier: 4 }, { id: 'resolve', tier: 4 }]
      };
      if (item.kind === 'trung') fam.swarm = 100;
      nv.familiars.push(fam);
    }
    return n;
  }

  // ===== TỰ XẾP KINH MẠCH CHUẨN GAME (3 MỤC TIÊU · BỘ 1-3 · ĐỒ KHO · LỆNH GỐC) =====
  function isEvilItem(id, it) {
    if (!it) return false;
    const es = fn('character/evilSchool', 'evilSchoolOf');
    if (es) return !!safe(() => es(it), false);
    const tg = it.tag || it.tags || [];
    if (Array.isArray(tg) && tg.some((t) => ['ma', 'nghich', 'thi', 'quy', 'doc', 'hop_hoan'].includes(t))) return true;
    return !!(it.ta || it.isEvil || it.phe === 'ta');
  }

  function isMeridianEquippable(id, it) {
    if (!it) return false;
    const lm = fn('character/kinh_mach', 'laManh');
    if (lm) return !!safe(() => lm(it), false);
    return /cong_phap|phap_khi|tran_ban/.test(String(it.loai || ''));
  }

  function getLoadoutPieces(nv, ctx, boIdx) {
    const L = C('character/meridianLoadout');
    const act = safe(() => L.activeLoadout(nv), 0) || 0;
    if (boIdx === act) return (nv.kinhMach && nv.kinhMach.manh || []).map((p) => ({ ...p }));
    const prev = safe(() => L.previewLoadout(nv, ctx.content, boIdx).pieces, null);
    if (Array.isArray(prev)) return prev.map((p) => ({ ...p }));
    const slots = safe(() => L.loadoutsOf(nv), []) || [];
    return ((slots[boIdx] && slots[boIdx].pieces) || []).map((p) => ({ ...p }));
  }

  function collectStoragePieces(ctx, run) {
    const map = new Map();
    if (!ctx || !run) return map;
    const ct = ctx.content;
    if (run.noiChon) {
      Object.entries(run.noiChon).forEach(([slot, v]) => {
        if (!v || v.chuNhan !== 'nguoi_choi' || !v.dongPhu || !v.dongPhu.kho) return;
        const pName = resolvePlaceName(run, ctx, slot);
        Object.entries(v.dongPhu.kho).forEach(([id, n]) => {
          if (Number(n) > 0 && !map.has(id) && isMeridianEquippable(id, ct.items.get(idGoc(id)))) {
            map.set(id, { noi: 'Động phủ ' + pName, slot });
          }
        });
      });
    }
    if (run.tongMon && run.tongMon.storage) {
      Object.entries(run.tongMon.storage).forEach(([id, n]) => {
        if (Number(n) > 0 && !map.has(id) && isMeridianEquippable(id, ct.items.get(idGoc(id)))) {
          map.set(id, { noi: 'Kho tông môn', slot: run.tongMon.slot });
        }
      });
    }
    return map;
  }

  function extractKmStatsFromGame(kmObj) {
    const b = (kmObj && kmObj.biDong) || {};
    const uy = ((kmObj && kmObj.chieu) || []).reduce((s, c) => s + (Number(c && c.uyLuc) || 0), 0);
    const totalCells = ((kmObj && kmObj.manh) || []).reduce((s, m) => s + (m && m.thong && Array.isArray(m.o) ? m.o.length : 0), 0);
    return {
      totalCells,
      pieceCount: ((kmObj && kmObj.manh) || []).length,
      clashCount: Number(kmObj && kmObj.diemNghich) || 0,
      stats: {
        linhLuc: Number(kmObj && kmObj.linhLuc) || 0,
        tocDo: Number(b.toc_do) || 0,
        khiHuyet: (Number(b.khi_huyet) || 0) * 100,
        hoThe: (Number(b.ho_the) || 0) * 100,
        dotPha: (Number(b.dot_pha) || 0) * 100,
        khangTamMa: (Number(b.khang_tam_ma) || 0) * 100,
        uyLuc: uy
      }
    };
  }

  function runMeridianOptimizerV2(nv, ctx, run, opt) {
    const K = C('character/kinh_mach');
    const L = C('character/meridianLoadout');
    const ct = ctx && ctx.content;
    if (!nv || !nv.kinhMach || !ct || !K.tinhKinhMach || !K.validPlacements) {
      return { error: 'Không tìm thấy API kinh mạch gốc (tinhKinhMach / validPlacements).' };
    }

    const slots = safe(() => L.loadoutsOf(nv), []) || [];
    const nBo = Math.max(1, slots.length);
    const act0 = safe(() => L.activeLoadout(nv), 0) || 0;
    const bo = Number.isInteger(opt.loadout) && opt.loadout >= 0 && opt.loadout < nBo ? opt.loadout : act0;

    const curPieces = getLoadoutPieces(nv, ctx, bo);
    const simBase = deepClone(nv);
    if (!simBase) return { error: 'Không thể sao chép dữ liệu nhân vật.' };
    if (bo !== act0) {
      for (const p of simBase.kinhMach.manh || []) simBase.tuiDo[p.item] = (Number(simBase.tuiDo[p.item]) || 0) + 1;
      for (const p of curPieces) simBase.tuiDo[p.item] = Math.max(0, (Number(simBase.tuiDo[p.item]) || 0) - 1);
      simBase.kinhMach.manh = deepClone(curPieces);
      simBase.kinhMach.activeLoadout = bo;
    }

    const beforeKm = safe(() => K.tinhKinhMach(simBase, ct), null);
    const before = extractKmStatsFromGame(beforeKm);

    const pinSet = new Set(opt.pin || []);
    const keepSet = new Set((opt.keep || []).filter((id) => !pinSet.has(id)));
    const banSet = new Set(opt.ban || []);
    const storageMap = opt.useStorage ? collectStoragePieces(ctx, run) : new Map();

    const sim = deepClone(simBase);
    for (const p of sim.kinhMach.manh || []) sim.tuiDo[p.item] = Math.max(1, Number(sim.tuiDo[p.item]) || 0);
    for (const id of storageMap.keys()) sim.tuiDo[id] = Math.max(1, Number(sim.tuiDo[id]) || 0);

    const pinnedPieces = (simBase.kinhMach.manh || []).filter((p) => pinSet.has(idGoc(p.item)) || pinSet.has(p.item));
    sim.kinhMach.manh = pinnedPieces.map((p) => ({ ...p }));

    const poolIds = new Set();
    for (const p of curPieces) poolIds.add(p.item);
    if (opt.useBag && simBase.tuiDo) {
      for (const id of Object.keys(simBase.tuiDo)) if ((Number(simBase.tuiDo[id]) || 0) > 0) poolIds.add(id);
    }
    if (opt.useStorage) {
      for (const id of storageMap.keys()) poolIds.add(id);
    }

    const natalItem = nv.natal && nv.natal.item;
    const candidates = [...poolIds].filter((id) => {
      const base = idGoc(id);
      if (id === natalItem || base === idGoc(natalItem)) return false;
      if (pinSet.has(id) || pinSet.has(base)) return false;
      if (banSet.has(id) || banSet.has(base)) return false;
      const it = ct.items.get(base);
      if (!isMeridianEquippable(base, it)) return false;
      if (!opt.allowEvil && isEvilItem(base, it) && !keepSet.has(id) && !keepSet.has(base)) return false;
      return true;
    });

    candidates.sort((a, b) => {
      const ka = (keepSet.has(a) || keepSet.has(idGoc(a))) ? 1 : 0;
      const kb = (keepSet.has(b) || keepSet.has(idGoc(b))) ? 1 : 0;
      if (ka !== kb) return kb - ka;
      const ia = ct.items.get(idGoc(a)) || {};
      const ib = ct.items.get(idGoc(b)) || {};
      const ea = getObjElements(ia).includes(opt.pathElem) ? 1 : 0;
      const eb = getObjElements(ib).includes(opt.pathElem) ? 1 : 0;
      if (ea !== eb) return eb - ea;
      return (Number(ib.pham_cap ?? ib.pham) || 0) - (Number(ia.pham_cap ?? ia.pham) || 0);
    });

    const scoreKm = (km) => {
      if (!km || !(km.manh || []).every((m) => m && m.thong)) return -1e9;
      if (!opt.allowClash && (km.diemNghich || 0) > 0) return -1e8;
      const st = extractKmStatsFromGame(km);
      const s = st.stats;
      if (opt.goal === 'bequan') {
        return s.tocDo * 500 + s.linhLuc * 1 + st.totalCells * 5 - st.clashCount * 50;
      }
      if (opt.goal === 'dotpha') {
        return s.dotPha * 300 + s.khangTamMa * 80 + s.linhLuc * 0.5 + st.totalCells * 5 - st.clashCount * 100;
      }
      return s.linhLuc * 2 + s.uyLuc * 0.25 + s.khiHuyet * 1.5 + s.hoThe * 1.5 + s.tocDo * 4 + st.totalCells * 12 - st.clashCount * 80;
    };

    const ROT = [0, 1, 2, 3];
    for (const id of candidates.slice(0, 45)) {
      const placements = safe(() => K.validPlacements(sim, ct, id, ROT), []) || [];
      let bestP = null;
      let bestS = scoreKm(safe(() => K.tinhKinhMach(sim, ct), null));
      const isKeep = keepSet.has(id) || keepSet.has(idGoc(id));
      for (const p of placements) {
        sim.kinhMach.manh.push(p);
        const km = safe(() => K.tinhKinhMach(sim, ct), null);
        sim.kinhMach.manh.pop();
        if (!km || !(km.manh || []).every((m) => m && m.thong)) continue;
        if (!opt.allowClash && !isKeep && (km.diemNghich || 0) > 0) continue;
        const sc = scoreKm(km);
        if (isKeep ? (!bestP || sc > bestS) : (sc > bestS + 0.01)) { bestS = sc; bestP = p; }
      }
      if (bestP) sim.kinhMach.manh.push(bestP);
    }

    const afterKm = safe(() => K.tinhKinhMach(sim, ct), null);
    const after = extractKmStatsFromGame(afterKm);
    const plan = sim.kinhMach.manh.map((p) => ({ ...p }));

    const oldIds = new Set(curPieces.map((m) => idGoc(m.item)));
    const newIds = new Set(plan.map((m) => idGoc(m.item)));
    const addedNames = [...newIds].filter((id) => !oldIds.has(id)).map((id) => (ct.items.get(id) && ct.items.get(id).ten) || id);
    const removedIds = [...oldIds].filter((id) => !newIds.has(id));
    const removedNames = removedIds.map((id) => (ct.items.get(id) && ct.items.get(id).ten) || id);

    // Kiểm tra đồ cần lấy ra từ kho trước
    const needFromStorage = [];
    for (const p of plan) {
      const inHand = (Number(simBase.tuiDo[p.item]) || 0) > 0 || curPieces.some((x) => x.item === p.item);
      if (!inHand && storageMap.has(p.item)) {
        const info = storageMap.get(p.item);
        needFromStorage.push(`${(ct.items.get(idGoc(p.item))?.ten || p.item)} (${info.noi})`);
      }
    }

    // Kiểm tra ô trống túi đồ
    const TD = C('character/tui_do');
    let bagShort = 0;
    if (TD && typeof TD.sucChua === 'function' && typeof TD.oTui === 'function') {
      const needSlots = removedIds.filter((id) => safe(() => TD.soTrongTui(simBase, id) <= 0, true)).length;
      const freeSlots = safe(() => TD.sucChua(simBase, ct) - TD.oTui(simBase, ct).length, 99);
      bagShort = Math.max(0, needSlots - freeSlots);
    }

    return { bo, placements: plan, before, after, addedNames, removedNames, bagShort, needFromStorage };
  }

  function applyMeridianPlan(nv, ctx, plan, bo, isUndo) {
    const g = TT_REF && TT_REF.game;
    const L = C('character/meridianLoadout');
    const K = C('character/kinh_mach');
    const ct = ctx && ctx.content;
    if (!g || !nv) return false;

    const act0 = safe(() => L.activeLoadout(nv), 0) || 0;
    const curPieces = getLoadoutPieces(nv, ctx, bo);
    if (!isUndo) {
      KM_HISTORY.unshift({ bo, time: new Date().toLocaleTimeString('vi-VN'), manh: deepClone(curPieces) });
      if (KM_HISTORY.length > 3) KM_HISTORY.pop();
    }

    if (typeof g.goManh === 'function' && typeof g.datManh === 'function') {
      if (bo !== act0 && typeof g.switchLoadout === 'function') {
        const err = safe(() => g.switchLoadout(bo), 'err');
        if (typeof err === 'string') { showToast(`❌ Không đổi được sang Bộ ${bo + 1}: ${err}`); return false; }
      }
      const nvLive = () => TT_REF.state().run.nhanVat;
      const targetMap = new Map(plan.map((p) => [p.item, p]));
      const toRemove = (nvLive().kinhMach.manh || []).filter((p) => !targetMap.has(p.item)).map((p) => p.item);
      for (const id of toRemove) {
        const idx = nvLive().kinhMach.manh.findIndex((p) => p.item === id);
        if (idx >= 0) safe(() => g.goManh(idx));
      }
      for (const p of plan) {
        const idx = nvLive().kinhMach.manh.findIndex((x) => x.item === p.item);
        if (idx >= 0) {
          if (typeof g.doiManh === 'function') safe(() => g.doiManh(idx, p));
        } else {
          if (!K.kiemTraDat || !safe(() => K.kiemTraDat(nvLive(), ct, p), 'x')) safe(() => g.datManh(p));
        }
      }
      if (bo !== act0 && typeof g.switchLoadout === 'function') safe(() => g.switchLoadout(act0));
      return true;
    }

    nv.kinhMach.manh = deepClone(plan);
    return true;
  }

  // ===== RADAR CHUẨN GỐC: ctx.world.info + sectInfo + bayToi + guide =====
  function resolvePlaceName(run, ctx, slotId) {
    if (!slotId) return '?';
    const wName = safe(() => ctx && ctx.world && ctx.world.info(slotId)?.ten, null);
    if (wName && wName !== slotId) return wName;
    if (run && run.tongMon && run.tongMon.slot === slotId && (run.tongMon.ten || run.tongMon.name)) {
      return run.tongMon.ten || run.tongMon.name;
    }
    return slotId;
  }

  function resolveNpcName(run, ctx, rawId) {
    if (!rawId) return 'Chưa rõ';
    const npc = run && run.npc && run.npc[rawId];
    if (npc && (npc.ten || npc.name)) return npc.ten || npc.name;
    const def = safe(() => ctx && ctx.content && ctx.content.npc && ctx.content.npc.get(rawId), null);
    if (def && (def.ten || def.name)) return def.ten || def.name;
    return String(rawId).split(':').pop();
  }

  function getTravelYears(ctx, slotId) {
    if (!ctx || !slotId) return null;
    if (ctx.run && ctx.run.viTri === slotId) return 0;
    const tf = fn('world/travel', 'travelYears');
    return tf ? safe(() => tf(ctx, slotId), null) : null;
  }

  function focusSlotOnGameMap(slotId, placeName) {
    closeModal();
    if (TT_REF && TT_REF.hud && typeof TT_REF.hud.setState === 'function') {
      try {
        TT_REF.hud.setState((st) => ({
          bayToi: { slot: slotId, n: ((st && st.bayToi && st.bayToi.n) || 0) + 1 },
          guide: { slot: slotId, label: placeName || slotId }
        }));
        showToast(`🧭 Đã bay camera & ghim ${placeName} trên bản đồ!`);
        return;
      } catch (e) { logSysError('focusSlotOnGameMap', e); }
    }
    showToast(`🧭 Mục tiêu: ${placeName} (${slotId})`);
  }

  function scanRadarEvents(run, ctx) {
    const out = [];
    if (!run) return out;
    const now = Number(run.nam) || 0;
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const evMap = ctx && ctx.content && (ctx.content.encounters || ctx.content.events);

    if (run.nodes && typeof run.nodes === 'object') {
      Object.keys(run.nodes).forEach((slot) => {
        const node = run.nodes[slot];
        if (!node || !node.encounter) return;
        const evObj = evMap && typeof evMap.get === 'function' ? evMap.get(node.encounter) : null;
        const evName = String((evObj && (evObj.ten || evObj.title || evObj.name)) || node.encounter).replace(/\{[^}]*\}/g, '…');
        const rem = node.hetHanNam ? Math.max(0, Number(node.hetHanNam) - now) : null;
        const rewards = [];
        if (node.vars && typeof node.vars === 'object') {
          ['bao', 'dan', 'vat', 'item', 'reward'].forEach((k) => {
            const v = node.vars[k];
            if (typeof v === 'string' && v.startsWith('item.')) {
              const it = itemsMap && itemsMap.get(idGoc(v));
              rewards.push((it && it.ten) || v);
            }
          });
        }
        out.push({
          kind: 'event', slot, place: resolvePlaceName(run, ctx, slot),
          ty: getTravelYears(ctx, slot), title: evName,
          reward: rewards.join(', ') || 'Ngẫu nhiên / Cơ duyên', remainYears: rem
        });
      });
    }

    if (run.noiChon && typeof run.noiChon === 'object') {
      Object.keys(run.noiChon).forEach((slot) => {
        const nc = run.noiChon[slot];
        if (!nc) return;
        const lots = (nc.dauGia && nc.dauGia.lots) || (nc.auctionHouse && nc.auctionHouse.lots);
        if (Array.isArray(lots) && lots.length > 0) {
          const openLots = lots.filter((l) => l && !l.result);
          if (openLots.length > 0) {
            const topItems = openLots.slice(-3).map((l) => (itemsMap && itemsMap.get(idGoc(l.itemId))?.ten) || l.itemId);
            out.push({
              kind: 'auction', slot, place: resolvePlaceName(run, ctx, slot),
              ty: getTravelYears(ctx, slot), title: `🏛 Đấu Giá Hội (${openLots.length} lô mở)`,
              reward: topItems.join(', '), remainYears: null
            });
          }
        }
      });
    }

    out.sort((a, b) => {
      if (a.remainYears !== null && b.remainYears !== null) return a.remainYears - b.remainYears;
      if (a.remainYears !== null) return -1;
      if (b.remainYears !== null) return 1;
      return (a.ty ?? 1e9) - (b.ty ?? 1e9);
    });
    return out;
  }

  function scanRadarSects(run, ctx, nv) {
    const out = [];
    if (!run || !ctx) return out;
    const mySlot = run.tongMon && run.tongMon.slot;
    const now = Number(run.nam) || 0;
    const sectInfoFn = fn('world/faction', 'sectInfo');
    const recruitingSet = new Set();
    for (const e of (run.theGioi && run.theGioi.dangDien) || []) {
      if (e && e.id === 'world.tong_mon_tuyen_do' && e.slot && e.denNam > now) recruitingSet.add(e.slot);
    }
    const myRoots = (nv && nv.linhCan && Array.isArray(nv.linhCan.he)) ? nv.linhCan.he : [];
    const slots = Object.keys(run.factionLive || {});

    slots.forEach((slot) => {
      const f = run.factionLive[slot];
      if (!f || typeof f !== 'object') return;
      const si = sectInfoFn ? safe(() => sectInfoFn(ctx, slot), null) : null;
      const placeObj = si && si.place;
      const heList = (placeObj && Array.isArray(placeObj.he)) ? placeObj.he : [];
      const isEvil = !!(si && (si.evil || (placeObj && placeObj.chinh_ma === 'ma')));
      const fitRoot = myRoots.length > 0 && heList.some((h) => myRoots.includes(h));
      out.push({
        slot,
        place: (placeObj && placeObj.ten) || resolvePlaceName(run, ctx, slot),
        ty: getTravelYears(ctx, slot),
        head: resolveNpcName(run, ctx, f.head),
        power: Math.round(Number(f.p) || 0),
        he: heList,
        isEvil,
        recruiting: recruitingSet.has(slot),
        fitRoot,
        isMine: slot === mySlot
      });
    });
    out.sort((a, b) => (b.isMine - a.isMine) || (b.recruiting - a.recruiting) || (b.power - a.power));
    return out;
  }

  function showToast(msg) {
    let t = document.getElementById('kbvk-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'kbvk-toast';
      Object.assign(t.style, {
        position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)',
        zIndex: '100002', background: '#0f172a', color: '#e0f2fe',
        border: '1px solid #38bdf8', borderRadius: '10px', padding: '10px 18px',
        fontSize: '13px', fontWeight: '600', boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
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
      #btn-kho-bao-van-kiep:hover { transform: translateY(-1px); border-color: #7dd3fc; box-shadow: 0 6px 18px rgba(56, 189, 248, 0.28); }
      .kbvk-fab-ico { color: #38bdf8; font-size: 13px; line-height: 1; }
      .kbvk-fab-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
      .kbvk-fab-dot.upd { background: #4ade80; box-shadow: 0 0 8px #4ade80; }
      .kbvk-fab-dot.err { background: #f87171; box-shadow: 0 0 8px #f87171; }
      #kbvk-overlay { position: fixed; inset: 0; z-index: 100000; background: rgba(2, 6, 23, 0.74); display: flex; align-items: center; justify-content: center; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
      #kbvk-modal { width: min(780px, 96vw); max-height: 92vh; background: #0f172a; color: #e2e8f0; border: 1px solid #334155; border-radius: 14px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.68); }
      .kbvk-header { display: flex; align-items: center; justify-content: space-between; padding: 11px 16px; background: #1e293b; border-bottom: 1px solid #334155; }
      .kbvk-title { font-weight: 700; font-size: 15px; color: #7dd3fc; }
      .kbvk-close { background: transparent; border: none; color: #94a3b8; font-size: 18px; cursor: pointer; padding: 2px 8px; border-radius: 6px; }
      .kbvk-close:hover { background: #334155; color: #fff; }
      .kbvk-tabs { display: flex; gap: 5px; padding: 9px 14px 0; background: #0f172a; flex-wrap: wrap; }
      .kbvk-tab { flex: 1; min-width: 96px; padding: 8px 6px; border: 1px solid #334155; border-bottom: none; border-radius: 8px 8px 0 0; background: #1e293b; color: #94a3b8; cursor: pointer; font-weight: 600; font-size: 12.5px; text-align: center; }
      .kbvk-tab.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
      .kbvk-body { padding: 12px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
      .kbvk-row { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
      .kbvk-label { font-size: 12px; color: #94a3b8; min-width: 68px; font-weight: 600; }
      .kbvk-chips { display: flex; flex-wrap: wrap; gap: 5px; flex: 1; max-height: 88px; overflow-y: auto; }
      .kbvk-chip { padding: 4px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600; border: 1px solid #334155; background: #1e293b; color: #cbd5e1; cursor: pointer; }
      .kbvk-chip.active { background: #0369a1; border-color: #7dd3fc; color: #fff; }
      .kbvk-select, .kbvk-input { background: #1e293b; color: #f1f5f9; border: 1px solid #334155; border-radius: 7px; padding: 5px 9px; font-size: 12.5px; }
      .kbvk-input[type="number"] { width: 78px; text-align: center; }
      .kbvk-qbtn { background: #1e293b; color: #7dd3fc; border: 1px solid #334155; border-radius: 6px; padding: 4px 8px; font-size: 12px; cursor: pointer; font-weight: 600; }
      .kbvk-qbtn:hover { background: #334155; }
      .kbvk-list { border: 1px solid #334155; border-radius: 8px; background: #020617; max-height: 255px; overflow-y: auto; padding: 4px; }
      .kbvk-item { display: flex; align-items: center; justify-content: space-between; padding: 6px 8px; border-bottom: 1px solid #1e293b; font-size: 12.5px; gap: 8px; }
      .kbvk-item:last-child { border-bottom: none; }
      .kbvk-item-meta { font-size: 11px; color: #94a3b8; }
      .kbvk-add-one { background: #0369a1; color: #fff; border: none; border-radius: 6px; padding: 4px 10px; font-size: 11.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
      .kbvk-add-one:hover { background: #0284c7; }
      .kbvk-more-btn { width: 100%; margin-top: 4px; padding: 6px; border: 1px dashed #334155; background: #0f172a; color: #7dd3fc; border-radius: 6px; cursor: pointer; font-size: 12px; }
      .kbvk-more-btn:hover { background: #1e293b; }
      .kbvk-footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 16px; background: #1e293b; border-top: 1px solid #334155; }
      .kbvk-btn-primary { background: linear-gradient(135deg, #0284c7, #0369a1); color: #fff; border: 1px solid #7dd3fc; border-radius: 8px; padding: 8px 15px; font-size: 13px; font-weight: 700; cursor: pointer; }
      .kbvk-btn-primary:hover { filter: brightness(1.12); }
      .kbvk-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
      .kbvk-note { font-size: 11.5px; color: #94a3b8; }
      .kbvk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap: 8px; }
      .kbvk-card { background: #020617; border: 1px solid #334155; border-radius: 8px; padding: 8px 10px; display: flex; flex-direction: column; gap: 5px; }
      .kbvk-card-title { font-size: 12px; color: #94a3b8; font-weight: 600; display: flex; justify-content: space-between; }
      .kbvk-card-row { display: flex; gap: 5px; align-items: center; }
      .kbvk-card-row input { flex: 1; min-width: 0; }
      .kbvk-sec-title { font-size: 12.5px; font-weight: 700; color: #7dd3fc; margin-top: 4px; }
      .kbvk-banner { padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.45; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
      .kbvk-banner.err { background: #450a0a; border: 1px solid #ef4444; color: #fecaca; }
      .kbvk-banner.warn { background: #422006; border: 1px solid #eab308; color: #fef08a; }
      .kbvk-banner.ok { background: #052e16; border: 1px solid #22c55e; color: #bbf7d0; }
      .kbvk-pre { background: #020617; border: 1px solid #334155; border-radius: 8px; padding: 8px 10px; font-size: 11.5px; font-family: ui-monospace, Consolas, monospace; white-space: pre-wrap; color: #cbd5e1; max-height: 160px; overflow-y: auto; }
      .kbvk-item-desc { font-size: 11px; color: #64748b; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 470px; }
      .kbvk-item-actions { display: flex; gap: 4px; align-items: center; flex-shrink: 0; }
      .kbvk-star { background: transparent; border: none; cursor: pointer; font-size: 14px; padding: 0 4px; color: #64748b; line-height: 1; }
      .kbvk-star.on { color: #facc15; }
      .kbvk-btn-del { background: #7f1d1d; color: #fecaca; border: none; border-radius: 6px; padding: 4px 7px; font-size: 11.5px; font-weight: 600; cursor: pointer; }
      .kbvk-btn-del:hover { background: #991b1b; }
      .kbvk-btn-undo { background: #78350f; color: #fef3c7; border: 1px solid #f59e0b; border-radius: 7px; padding: 4px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }
      .kbvk-btn-undo:hover { background: #92400e; }
      .kbvk-km-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .kbvk-km-tile { background: #1e293b; border: 1px solid #334155; border-radius: 9px; padding: 8px 11px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
      .kbvk-km-tile:hover { border-color: #38bdf8; }
      .kbvk-tbl { width: 100%; border-collapse: collapse; font-size: 12px; background: #020617; border-radius: 8px; overflow: hidden; }
      .kbvk-tbl th, .kbvk-tbl td { padding: 6px 8px; border-bottom: 1px solid #1e293b; text-align: center; }
      .kbvk-tbl td:first-child { text-align: left; padding-left: 12px; color: #cbd5e1; }
      .kbvk-tbl th { background: #1e293b; color: #7dd3fc; font-weight: 700; }
      .kbvk-diff-pos { color: #4ade80; font-weight: 700; }
      .kbvk-diff-neg { color: #f87171; font-weight: 700; }
      .kbvk-km-pills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
      .kbvk-km-pill { background: #020617; border: 1px solid #334155; border-radius: 8px; padding: 6px 8px; text-align: center; font-size: 11.5px; }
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
      if (apiRep.status === 'error') UI_STATE.tab = 'system';
      else { alert('Hãy vào kiếp chơi trước rồi mở Kho Bảo Vạn Kiếp nhé!'); return; }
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
      b.textContent = (TAB_BROKEN[t.id] ? '🔒 ' : '') + t.label;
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
      bView.className = 'kbvk-add-one'; bView.textContent = 'Xem chi tiết';
      bView.onclick = () => { UI_STATE.tab = 'system'; renderModal(); };
      ban.appendChild(bView);
      body.appendChild(ban);
    } else if (UPDATE_INFO && UPDATE_INFO.status === 'available' && UI_STATE.tab !== 'system') {
      const ban = document.createElement('div');
      ban.className = 'kbvk-banner ok';
      ban.innerHTML = `<div><b>⬆ Có bản mới v${UPDATE_INFO.remote.version}!</b> ${UPDATE_INFO.remote.changelog || ''}</div>`;
      const bUpd = document.createElement('button');
      bUpd.className = 'kbvk-add-one'; bUpd.textContent = 'Cập nhật ngay';
      bUpd.onclick = () => { UI_STATE.tab = 'system'; renderModal(); };
      ban.appendChild(bUpd);
      body.appendChild(ban);
    }

    const footer = document.createElement('div');
    footer.className = 'kbvk-footer';

    // ===== CẦU DAO CÔ LẬP LỖI THEO TỪNG TAB =====
    if (TAB_BROKEN[UI_STATE.tab]) {
      const ban = document.createElement('div');
      ban.className = 'kbvk-banner err';
      ban.innerHTML = `<div><b>🔒 Tab này đang tạm khóa do gặp lỗi:</b> ${TAB_BROKEN[UI_STATE.tab]}<br>5 tab còn lại vẫn hoạt động bình thường.</div>`;
      const bRetry = document.createElement('button');
      bRetry.className = 'kbvk-add-one'; bRetry.textContent = 'Thử mở lại';
      bRetry.onclick = () => { delete TAB_BROKEN[UI_STATE.tab]; renderModal(); };
      ban.appendChild(bRetry);
      body.appendChild(ban);
    } else {
      try {
        if (UI_STATE.tab === 'kho_do') renderTabKhoDo(body, footer, ctx, nv, meta);
        else if (UI_STATE.tab === 'familiars') renderTabFamiliars(body, footer, ctx, nv, meta);
        else if (UI_STATE.tab === 'stats') renderTabStats(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'kinh_mach') renderTabKinhMach(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'radar_npc') renderTabRadarNpc(body, footer, ctx, run, nv);
        else renderTabSystem(body, footer, apiRep, run);
      } catch (tabErr) {
        logSysError('tab:' + UI_STATE.tab, tabErr);
        TAB_BROKEN[UI_STATE.tab] = String((tabErr && tabErr.message) || tabErr);
        body.innerHTML = '';
        const errBox = document.createElement('div');
        errBox.className = 'kbvk-banner err';
        errBox.innerHTML = `<div><b>🔒 Cầu dao cô lập lỗi:</b> Tab gặp lỗi (${TAB_BROKEN[UI_STATE.tab]}). Các tab khác vẫn chạy bình thường.</div>`;
        const bRetry = document.createElement('button');
        bRetry.className = 'kbvk-add-one'; bRetry.textContent = 'Thử lại';
        bRetry.onclick = () => { delete TAB_BROKEN[UI_STATE.tab]; renderModal(); };
        errBox.appendChild(bRetry);
        body.appendChild(errBox);
      }
    }

    modal.appendChild(body);
    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  }

  // ==================== TAB 1: KHO ĐỒ ====================
  function renderTabKhoDo(body, footer, ctx, nv, meta) {
    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'all', label: '📦 Tất Cả Đồ' },
      { id: 'elem', label: '❄️ Lọc Hệ (Chặt)' },
      { id: 'clean', label: '🗑 Dọn Túi Nhanh' }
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
      inpSearch.placeholder = 'Gõ tên hoặc ID (có dấu / không dấu)...';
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
      btnReset.className = 'kbvk-qbtn'; btnReset.textContent = '↺ Reset';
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
                showToast(`🗑 Đã xóa ${entry.ten}!`);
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
          showToast(`✅ Đã thêm ${added} loại vật phẩm (×${qn})!`);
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
      GRADES.forEach((g) => { const o = document.createElement('option'); o.value = g.val; o.textContent = 'Từ ' + g.label; if (g.val === UI_STATE.minGrade) o.selected = true; selMin.appendChild(o); });
      selMin.onchange = () => { UI_STATE.minGrade = Number(selMin.value); if (UI_STATE.maxGrade < UI_STATE.minGrade) UI_STATE.maxGrade = UI_STATE.minGrade; renderModal(); };

      const selMax = document.createElement('select');
      selMax.className = 'kbvk-select';
      GRADES.forEach((g) => { const o = document.createElement('option'); o.value = g.val; o.textContent = 'Đến ' + g.label; if (g.val === UI_STATE.maxGrade) o.selected = true; selMax.appendChild(o); });
      selMax.onchange = () => { UI_STATE.maxGrade = Number(selMax.value); if (UI_STATE.minGrade > UI_STATE.maxGrade) UI_STATE.minGrade = UI_STATE.maxGrade; renderModal(); };

      const selType = document.createElement('select');
      selType.className = 'kbvk-select';
      ITEM_TYPES.forEach((t) => { const o = document.createElement('option'); o.value = t.id; o.textContent = t.label; if (t.id === UI_STATE.itemType) o.selected = true; selType.appendChild(o); });
      selType.onchange = () => { UI_STATE.itemType = selType.value; renderModal(); };

      const btnReset = document.createElement('button');
      btnReset.className = 'kbvk-qbtn'; btnReset.textContent = '↺ Reset';
      btnReset.onclick = () => { UI_STATE.itemElems = new Set(['all']); UI_STATE.minGrade = 1; UI_STATE.maxGrade = 8; UI_STATE.itemType = 'all'; UI_STATE.itemSearch = ''; UI_STATE.itemOwnedOnly = false; UI_STATE.itemFavOnly = false; renderModal(); };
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
      [1, 10, 50, 99].forEach((n) => { const qb = document.createElement('button'); qb.className = 'kbvk-qbtn'; qb.textContent = '×' + n; qb.onclick = () => { UI_STATE.itemQty = n; inpQty.value = n; }; rowQty.appendChild(qb); });

      const selMode = document.createElement('select');
      selMode.className = 'kbvk-select';
      [{ v: 'add', t: 'Cộng thêm' }, { v: 'min', t: 'Đặt tối thiểu' }].forEach((m) => { const o = document.createElement('option'); o.value = m.v; o.textContent = m.t; if (m.v === UI_STATE.itemMode) o.selected = true; selMode.appendChild(o); });
      selMode.onchange = () => { UI_STATE.itemMode = selMode.value; };

      const selQual = document.createElement('select');
      selQual.className = 'kbvk-select';
      [{ v: '', t: 'Hạng gốc' }, { v: '~top', t: 'Thượng (~top)' }].forEach((q) => { const o = document.createElement('option'); o.value = q.v; o.textContent = q.t; if (q.v === UI_STATE.itemQuality) o.selected = true; selQual.appendChild(o); });
      selQual.onchange = () => { UI_STATE.itemQuality = selQual.value; };
      rowQty.append(selMode, selQual);
      body.appendChild(rowQty);

      const rowSearch = document.createElement('div');
      rowSearch.className = 'kbvk-row';
      rowSearch.innerHTML = '<div class="kbvk-label">Tìm tên:</div>';
      const inpSearch = document.createElement('input');
      inpSearch.type = 'text'; inpSearch.className = 'kbvk-input'; inpSearch.style.flex = '1';
      inpSearch.placeholder = 'Chỉ lọc món có gắn thẻ hệ chuẩn...';
      inpSearch.value = UI_STATE.itemSearch;
      const btnIOwned = document.createElement('button');
      btnIOwned.className = 'kbvk-chip' + (UI_STATE.itemOwnedOnly ? ' active' : ''); btnIOwned.textContent = '🎒 Đang có';
      btnIOwned.onclick = () => { UI_STATE.itemOwnedOnly = !UI_STATE.itemOwnedOnly; renderModal(); };
      const btnIFav = document.createElement('button');
      btnIFav.className = 'kbvk-chip' + (UI_STATE.itemFavOnly ? ' active' : ''); btnIFav.textContent = '⭐ Yêu thích';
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
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có món nào khớp.</div>';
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
              btnSub.onclick = () => { removeSingleItem(nv, entry.id, Math.max(1, Number(inpQty.value) || 1)); refreshItemList(); };
              const btnDel = document.createElement('button');
              btnDel.className = 'kbvk-btn-del'; btnDel.textContent = '🗑';
              btnDel.onclick = () => { removeSingleItem(nv, entry.id, Infinity); refreshItemList(); };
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
        countNote.textContent = `Tìm thấy ${items.length} vật phẩm · Nhớ bấm Lưu tiến trình.`;
        btnAddAll.textContent = `🎁 Thêm tất cả (${items.length} món)`;
        btnAddAll.disabled = items.length === 0;
        btnAddAll.onclick = () => {
          saveUndoSnapshot(nv, meta, `Thêm ${items.length} món theo hệ`);
          const qn = Math.max(1, Number(inpQty.value) || 1);
          let added = 0;
          items.forEach((entry) => { if (addSingleItem(nv, entry.id, qn, UI_STATE.itemMode, UI_STATE.itemQuality)) added++; });
          showToast(`✅ Đã thêm ${added} loại vật phẩm!`);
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
      info.innerHTML = '<div><b>🛡 Tự động bảo vệ:</b> Đồ đang lắp ở <b>mọi Bộ Kinh Mạch (1–3)</b>, đồ thuộc <b>Bộ đồ đang gom</b>, Trang bị, Bản mệnh, Dị Hỏa, Vật theo kiếp, Nhiệm vụ, Món ★ và Đồ đã khóa sẽ <b>không bao giờ bị xóa</b>.</div>';
      body.appendChild(info);

      const rowClean = document.createElement('div');
      rowClean.className = 'kbvk-row';
      rowClean.innerHTML = '<div class="kbvk-label">Khung dọn:</div>';
      const selCMin = document.createElement('select');
      selCMin.className = 'kbvk-select';
      GRADES.forEach((g) => { const o = document.createElement('option'); o.value = g.val; o.textContent = 'Từ ' + g.label; if (g.val === UI_STATE.cleanMinGrade) o.selected = true; selCMin.appendChild(o); });
      selCMin.onchange = () => { UI_STATE.cleanMinGrade = Number(selCMin.value); if (UI_STATE.cleanMaxGrade < UI_STATE.cleanMinGrade) UI_STATE.cleanMaxGrade = UI_STATE.cleanMinGrade; renderModal(); };

      const selCMax = document.createElement('select');
      selCMax.className = 'kbvk-select';
      GRADES.forEach((g) => { const o = document.createElement('option'); o.value = g.val; o.textContent = 'Đến ' + g.label; if (g.val === UI_STATE.cleanMaxGrade) o.selected = true; selCMax.appendChild(o); });
      selCMax.onchange = () => { UI_STATE.cleanMaxGrade = Number(selCMax.value); if (UI_STATE.cleanMinGrade > UI_STATE.cleanMaxGrade) UI_STATE.cleanMinGrade = UI_STATE.cleanMaxGrade; renderModal(); };

      const selCType = document.createElement('select');
      selCType.className = 'kbvk-select';
      ITEM_TYPES.forEach((t) => { const o = document.createElement('option'); o.value = t.id; o.textContent = t.label; if (t.id === UI_STATE.cleanType) o.selected = true; selCType.appendChild(o); });
      selCType.onchange = () => { UI_STATE.cleanType = selCType.value; renderModal(); };
      rowClean.append(selCMin, selCMax, selCType);
      body.appendChild(rowClean);

      const cleanList = getCleanableItems(ctx, nv, meta);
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
          btnDelOne.onclick = () => { saveUndoSnapshot(nv, meta, `Dọn ${entry.ten}`); delete nv.tuiDo[entry.rawKey]; showToast(`🗑 Đã dọn ${entry.ten}!`); renderModal(); };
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
        showToast(`🗑 Đã dọn sạch ${cleanList.length} loại đồ thừa!`);
        renderModal();
      };
      footer.append(note, btnCleanAll);
    }
  }

  // ==================== TAB 2: LINH THÚ ====================
  function renderTabFamiliars(body, footer, ctx, nv, meta) {
    const ownedFams = Array.isArray(nv.familiars) ? nv.familiars : [];
    const deployedSet = getDeployedFamiliarIds(nv, ctx);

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
          if (k.id === 'ngu_thu') return deployedSet.has(f.id);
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
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '290px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';
      const btnMaxAll = document.createElement('button');
      btnMaxAll.className = 'kbvk-btn-primary';

      function refreshOwnedFams() {
        const filtered = [];
        ownedFams.forEach((fam, idx) => {
          if (!fam) return;
          if (UI_STATE.famOwnedKind === 'ngu_thu' && !deployedSet.has(fam.id)) return;
          if (UI_STATE.famOwnedKind !== 'all' && UI_STATE.famOwnedKind !== 'ngu_thu' && fam.kind !== UI_STATE.famOwnedKind) return;
          const en = enemiesMap && typeof enemiesMap.get === 'function' ? enemiesMap.get(fam.template) : null;
          const ten = (fam.ten || fam.name || (en && en.ten) || fam.template || 'Linh thú');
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
            const deployedTag = deployedSet.has(fam.id) ? ' · <b style="color:#4ade80">⚔ Xuất chiến</b>' : '';
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${ten}</b> <span class="kbvk-item-meta">· ${fam.kind || '?'} · ${rName} · TC ${fam.aptitude || 1} · TM ${fam.bond || 0}${deployedTag}</span></div>`;
            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            const btnMax = document.createElement('button');
            btnMax.className = 'kbvk-add-one'; btnMax.textContent = '⬆ Max Đồng Bộ';
            btnMax.onclick = () => { saveUndoSnapshot(nv, meta, `Max linh thú ${ten}`); maxFamiliarFull(fam); showToast(`⬆ Đã nâng Max toàn diện cho ${ten}!`); renderModal(); };
            const btnDel = document.createElement('button');
            btnDel.className = 'kbvk-btn-del'; btnDel.textContent = '🗑';
            btnDel.onclick = () => { saveUndoSnapshot(nv, meta, `Xóa linh thú ${ten}`); nv.familiars.splice(idx, 1); showToast(`🗑 Đã xóa ${ten}!`); renderModal(); };
            acts.append(btnMax, btnDel);
            row.append(left, acts);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Hiển thị ${filtered.length}/${ownedFams.length} con · Nhận diện xuất chiến chuẩn qua fieldFamiliars.`;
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
      FAM_KINDS.filter((k) => k.id !== 'ngu_thu').forEach((k) => { const o = document.createElement('option'); o.value = k.id; o.textContent = k.label; if (k.id === UI_STATE.famKind) o.selected = true; selKind.appendChild(o); });
      selKind.onchange = () => { UI_STATE.famKind = selKind.value; renderModal(); };

      const selMinCG = document.createElement('select');
      selMinCG.className = 'kbvk-select';
      REALM_LABELS.forEach((name, idx) => { const o = document.createElement('option'); o.value = idx; o.textContent = 'Gốc từ ' + name; if (idx === UI_STATE.famMinRealm) o.selected = true; selMinCG.appendChild(o); });
      selMinCG.onchange = () => { UI_STATE.famMinRealm = Number(selMinCG.value); renderModal(); };

      const selTargetCG = document.createElement('select');
      selTargetCG.className = 'kbvk-select';
      REALM_LABELS.forEach((name, idx) => { const o = document.createElement('option'); o.value = idx; o.textContent = 'Tạo ở ' + name; if (idx === UI_STATE.famTargetRealm) o.selected = true; selTargetCG.appendChild(o); });
      selTargetCG.onchange = () => { UI_STATE.famTargetRealm = Number(selTargetCG.value); };

      const selApt = document.createElement('select');
      selApt.className = 'kbvk-select';
      [1, 2, 3, 4].forEach((a) => { const o = document.createElement('option'); o.value = a; o.textContent = 'Tư chất ' + a; if (a === UI_STATE.famAptitude) o.selected = true; selApt.appendChild(o); });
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
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có linh thú nào khớp.</div>';
        } else {
          fams.slice(0, 100).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            const rName = REALM_LABELS[entry.cg] || ('CG ' + entry.cg);
            left.innerHTML = `<div><b>${entry.ten}</b> <span class="kbvk-item-meta">· ${entry.kind} · ${rName} · hệ ${entry.elems.join('/')}</span></div>`;
            const btnOne = document.createElement('button');
            btnOne.className = 'kbvk-add-one'; btnOne.textContent = '+ Thêm';
            btnOne.onclick = () => { addSingleFamiliar(nv, entry, Math.max(1, Math.min(10, Number(inpFQty.value) || 1))); showToast(`🐾 Đã thêm ${entry.ten}!`); };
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
          showToast(`🐾 Đã thêm ${total} linh thú!`);
          renderModal();
        };
      }
      inpSearch.oninput = () => { UI_STATE.famSearch = inpSearch.value; refreshFamList(); };
      body.appendChild(listBox);
      footer.append(countNote, btnAddAll);
      refreshFamList();
    }
  }

  // ==================== TAB 3: NHÂN VẬT ====================
  function renderTabStats(body, footer, ctx, run, nv, meta) {
    if (!nv.chiSo) nv.chiSo = {};

    const secRealm = document.createElement('div');
    secRealm.className = 'kbvk-sec-title';
    secRealm.textContent = '🌟 Cảnh Giới & Tuổi Thọ';
    body.appendChild(secRealm);

    const rowRealm = document.createElement('div');
    rowRealm.className = 'kbvk-row';
    const selCG = document.createElement('select');
    selCG.className = 'kbvk-select';
    REALM_LABELS.forEach((name, idx) => { const o = document.createElement('option'); o.value = idx; o.textContent = name; if (idx === (Number(nv.canhGioi) || 0)) o.selected = true; selCG.appendChild(o); });

    const selStage = document.createElement('select');
    selStage.className = 'kbvk-select';
    STAGE_LABELS.forEach((name, idx) => { const o = document.createElement('option'); o.value = idx; o.textContent = name; if (idx === (Number(nv.tieuCanhGioi) || 0)) o.selected = true; selStage.appendChild(o); });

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
    btnSetAge.onclick = () => { saveUndoSnapshot(nv, meta, 'Đổi tuổi'); nv.tuoi = Math.max(12, Number(inpAge.value) || 18); showToast(`⏳ Tuổi = ${nv.tuoi}`); renderModal(); };

    const btnClearLost = document.createElement('button');
    btnClearLost.className = 'kbvk-qbtn'; btnClearLost.textContent = `🌿 Xóa thọ mất (${Math.round(Number(nv.lifespanLost) || 0)})`;
    btnClearLost.onclick = () => { saveUndoSnapshot(nv, meta, 'Xóa thọ nguyên mất'); nv.lifespanLost = 0; showToast('🌿 Đã khôi phục thọ nguyên đã mất!'); renderModal(); };
    rowRealm.append(selCG, selStage, btnSetRealm, inpAge, btnSetAge, btnClearLost);
    body.appendChild(rowRealm);

    // ===== XÓA DƯỢC KHÁNG, SẸO ĐẠO CƠ & LINH ĐIỀN =====
    const secClean = document.createElement('div');
    secClean.className = 'kbvk-sec-title';
    secClean.textContent = '💊 Dược Kháng, Sẹo Đạo Cơ & Linh Điền Động Phủ';
    body.appendChild(secClean);

    const rowClean = document.createElement('div');
    rowClean.className = 'kbvk-row';

    const btnClearDrug = document.createElement('button');
    btnClearDrug.className = 'kbvk-qbtn';
    btnClearDrug.textContent = `💊 Xóa Dược kháng (${Object.keys(nv.drugUses || {}).length})`;
    btnClearDrug.onclick = () => { saveUndoSnapshot(nv, meta, 'Xóa dược kháng'); nv.drugUses = {}; showToast('💊 Đã xóa sạch dược kháng!'); renderModal(); };

    const btnClearScars = document.createElement('button');
    btnClearScars.className = 'kbvk-qbtn';
    btnClearScars.textContent = '🩹 Xóa sẹo đột phá & chữa ô tổn';
    btnClearScars.onclick = () => {
      saveUndoSnapshot(nv, meta, 'Xóa sẹo đột phá');
      let sc = 0, healed = 0;
      if (run && run.flags) {
        Object.keys(run.flags).forEach((k) => { if (k.startsWith('dot_pha_that_bai.')) { delete run.flags[k]; sc++; } });
      }
      if (nv.kinhMach && Array.isArray(nv.kinhMach.trangThai)) {
        for (let i = 0; i < nv.kinhMach.trangThai.length; i++) {
          if (nv.kinhMach.trangThai[i] === 'ton') { nv.kinhMach.trangThai[i] = 'thong'; healed++; }
        }
      }
      showToast(`🩹 Đã xóa ${sc} sẹo đột phá & chữa ${healed} ô kinh mạch bị tổn!`);
    };

    const btnRipen = document.createElement('button');
    btnRipen.className = 'kbvk-qbtn';
    btnRipen.textContent = '🌾 Thúc chín 100% Linh điền';
    btnRipen.onclick = () => {
      if (!run || !run.noiChon) return;
      let c = 0;
      Object.values(run.noiChon).forEach((v) => {
        if (v && v.chuNhan === 'nguoi_choi' && v.dongPhu && Array.isArray(v.dongPhu.linhDien)) {
          v.dongPhu.linhDien.forEach((cr) => { if (cr && cr.chinNam > run.nam) { cr.chinNam = run.nam; c++; } });
        }
      });
      showToast(c > 0 ? `🌾 Đã thúc chín ${c} ô linh dược!` : '🌾 Không có cây nào đang chờ chín.');
    };

    const btnHarvest = document.createElement('button');
    btnHarvest.className = 'kbvk-add-one';
    btnHarvest.textContent = '🧺 Thu hoạch tại chỗ';
    btnHarvest.onclick = () => {
      const curPlace = run && run.noiChon && run.noiChon[run.viTri];
      if (!curPlace || curPlace.chuNhan !== 'nguoi_choi' || !curPlace.dongPhu) {
        showToast('⚠ Bạn cần đứng tại Động phủ của mình mới gọi được lệnh thu hoạch!');
        return;
      }
      if (TT_REF && TT_REF.game && typeof TT_REF.game.harvestHerbs === 'function') {
        try { TT_REF.game.harvestHerbs(); showToast('🧺 Đã thu hoạch linh điền!'); }
        catch (e) { showToast('❌ Lỗi thu hoạch: ' + e.message); }
      } else showToast('❌ Game không có hàm harvestHerbs().');
    };

    rowClean.append(btnClearDrug, btnClearScars, btnRipen, btnHarvest);
    body.appendChild(rowClean);

    const secRes = document.createElement('div');
    secRes.className = 'kbvk-sec-title';
    secRes.textContent = '⚡ Chỉ Số Sức Mạnh, Tu Luyện & Tài Nguyên';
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
      btnSet.onclick = () => { const val = Number(inp.value); if (!Number.isNaN(val)) { f.set(val); showToast(`✅ ${f.label} = ${val}`); } };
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
    ROOT_GRADES.forEach((rg) => { const o = document.createElement('option'); o.value = rg.id; o.textContent = rg.label; if (rg.id === curRootPham) o.selected = true; selRootPham.appendChild(o); });
    const selRootHe = document.createElement('select');
    selRootHe.className = 'kbvk-select';
    ELEMENTS.filter((e) => e.id !== 'all' && e.id !== 'vo_sac').forEach((el) => { const o = document.createElement('option'); o.value = el.id; o.textContent = 'Hệ ' + el.label; if (el.id === curRootHe) o.selected = true; selRootHe.appendChild(o); });
    const btnSetRoot = document.createElement('button');
    btnSetRoot.className = 'kbvk-add-one'; btnSetRoot.textContent = 'Đổi Linh Căn';
    btnSetRoot.onclick = () => { saveUndoSnapshot(nv, meta, 'Đổi linh căn'); nv.linhCan = { pham: selRootPham.value, he: [selRootHe.value] }; showToast('🧬 Đã đổi Linh Căn!'); renderModal(); };

    const physList = [], physSeen = new Set();
    const physMap = ctx && ctx.content && (ctx.content.theChat || ctx.content.constitutions);
    if (physMap && typeof physMap.forEach === 'function') {
      physMap.forEach((p, id) => { if (!id || physSeen.has(id)) return; physSeen.add(id); physList.push({ id, label: (p && (p.ten || p.name)) || id }); });
    }
    DEFAULT_PHYSIQUES.forEach((p) => { if (!physSeen.has(p.id)) { physSeen.add(p.id); physList.push(p); } });
    if (nv.theChat && !physSeen.has(nv.theChat)) physList.unshift({ id: nv.theChat, label: nv.theChat });
    const selPhys = document.createElement('select');
    selPhys.className = 'kbvk-select';
    physList.forEach((p) => { const o = document.createElement('option'); o.value = p.id; o.textContent = p.label; if (p.id === nv.theChat) o.selected = true; selPhys.appendChild(o); });
    const btnSetPhys = document.createElement('button');
    btnSetPhys.className = 'kbvk-qbtn'; btnSetPhys.textContent = 'Đổi Thể Chất';
    btnSetPhys.onclick = () => { saveUndoSnapshot(nv, meta, 'Đổi thể chất'); nv.theChat = selPhys.value; showToast('🧬 Đã đổi thể chất!'); renderModal(); };
    rowRoot.append(selRootPham, selRootHe, btnSetRoot, selPhys, btnSetPhys);
    body.appendChild(rowRoot);

    const rowSect = document.createElement('div');
    rowSect.className = 'kbvk-row';
    const btnMaxSect = document.createElement('button');
    btnMaxSect.className = 'kbvk-qbtn'; btnMaxSect.textContent = '👑 Max Tông Môn';
    btnMaxSect.onclick = () => { if (!run || !run.tongMon) { showToast('❌ Chưa vào tông môn.'); return; } run.tongMon.capBac = Math.max(4, Number(run.tongMon.capBac) || 0); run.tongMon.congTich = (Number(run.tongMon.congTich) || 0) + 100000; nv.congHien = (Number(nv.congHien) || 0) + 100000; showToast('👑 Đã nâng cấp tông môn bậc 4 & +100k công tích!'); };
    const btnClearGrudge = document.createElement('button');
    btnClearGrudge.className = 'kbvk-qbtn'; btnClearGrudge.textContent = '🕊 Xóa Thù Oán & Truy Sát';
    btnClearGrudge.onclick = () => { if (!run) return; run.thuOan = {}; if (run.fame && typeof run.fame === 'object') run.fame.avengers = {}; run.stains = {}; run.factionHunters = {}; showToast('🕊 Đã xóa sạch thù oán & truy sát!'); };
    const btnMaxRep = document.createElement('button');
    btnMaxRep.className = 'kbvk-qbtn'; btnMaxRep.textContent = '🏆 Max Danh Vọng';
    btnMaxRep.onclick = () => { if (!run) return; if (!run.danhVong || typeof run.danhVong !== 'object') run.danhVong = {}; const keys = Object.keys(run.danhVong); if (keys.length === 0) ['thanh_van', 'dan_ha', 'van_bao', 'kim_cuong', 'huyen_vu'].forEach((k) => { run.danhVong[k] = 100; }); else keys.forEach((k) => { run.danhVong[k] = Math.max(100, Number(run.danhVong[k]) || 0); }); showToast('🏆 Đã nâng Danh Vọng lên 100!'); };
    const btnMaxIntent = document.createElement('button');
    btnMaxIntent.className = 'kbvk-qbtn'; btnMaxIntent.textContent = '🌀 Max Ý Cảnh Tất Cả Hệ';
    btnMaxIntent.onclick = () => { saveUndoSnapshot(nv, meta, 'Max Ý cảnh'); if (!nv.intentPoints || typeof nv.intentPoints !== 'object') nv.intentPoints = {}; ['kim', 'moc', 'thuy', 'hoa', 'tho', 'loi', 'bang', 'phong', 'am_khi', 'kiem', 'dao', 'the', 'sat', 'tu_bi'].forEach((k) => { nv.intentPoints[k] = Math.max(9999, Number(nv.intentPoints[k]) || 0); }); showToast('🌀 Đã nâng Ý cảnh toàn bộ các hệ lên 9999!'); };
    rowSect.append(btnMaxSect, btnClearGrudge, btnMaxRep, btnMaxIntent);
    body.appendChild(rowSect);

    const note = document.createElement('div');
    note.className = 'kbvk-note';
    note.textContent = 'Bấm Ghi từng ô hoặc Áp dụng tất cả · Nhớ Lưu tiến trình game.';
    const btnSaveAll = document.createElement('button');
    btnSaveAll.className = 'kbvk-btn-primary';
    btnSaveAll.textContent = '⚡ Áp dụng tất cả chỉ số';
    btnSaveAll.onclick = () => {
      saveUndoSnapshot(nv, meta, 'Chỉnh chỉ số nhân vật');
      inputsList.forEach(({ f, inp }) => { if (f.disabled) return; const val = Number(inp.value); if (!Number.isNaN(val)) f.set(val); });
      showToast('⚡ Đã ghi đè toàn bộ chỉ số & tài nguyên!');
    };
    footer.append(note, btnSaveAll);
  }

  // ==================== TAB 4: KINH MẠCH & PHÁP BẢO BẢN MỆNH ====================
  function renderTabKinhMach(body, footer, ctx, run, nv, meta) {
    const kmOpt = loadKmOpt();
    const L = C('character/meridianLoadout');
    const slots = safe(() => L.loadoutsOf(nv), []) || [];
    const nBo = Math.max(1, slots.length);
    const act0 = safe(() => L.activeLoadout(nv), 0) || 0;
    if (kmOpt.loadout >= nBo) kmOpt.loadout = act0;

    const secQuick = document.createElement('div');
    secQuick.className = 'kbvk-sec-title';
    secQuick.textContent = '✨ Công Cụ Nhanh Kinh Mạch, Nghề, Dị Hỏa & Pháp Bảo Bản Mệnh';
    body.appendChild(secQuick);

    const rowQ1 = document.createElement('div');
    rowQ1.className = 'kbvk-row';
    const btnOpenKM = document.createElement('button');
    btnOpenKM.className = 'kbvk-add-one'; btnOpenKM.textContent = '✨ Đả thông 100% ô';
    btnOpenKM.onclick = () => {
      if (!nv.kinhMach || !Array.isArray(nv.kinhMach.trangThai)) return;
      saveUndoSnapshot(nv, meta, 'Đả thông kinh mạch');
      let c = 0;
      for (let i = 0; i < nv.kinhMach.trangThai.length; i++) if (nv.kinhMach.trangThai[i] !== 'thong') { nv.kinhMach.trangThai[i] = 'thong'; c++; }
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
        const base = idGoc(m.item);
        if (!nv.kinhMach.daLinhNgo.includes(base)) nv.kinhMach.daLinhNgo.push(base);
        if ((Number(nv.kinhMach.wornYears[base]) || 0) < 200) nv.kinhMach.wornYears[base] = 200;
        c++;
      });
      showToast(`📖 Đã lĩnh ngộ 100% cho ${c} món đang lắp!`);
    };

    const selKMElem = document.createElement('select');
    selKMElem.className = 'kbvk-select';
    ELEMENTS.filter((e) => e.id !== 'all').forEach((el) => { const o = document.createElement('option'); o.value = el.id; o.textContent = 'Màu ' + el.label; if (el.id === UI_STATE.kmTargetElem) o.selected = true; selKMElem.appendChild(o); });
    selKMElem.onchange = () => { UI_STATE.kmTargetElem = selKMElem.value; };

    const btnPaintKM = document.createElement('button');
    btnPaintKM.className = 'kbvk-qbtn'; btnPaintKM.textContent = '🎨 Phủ màu kinh mạch';
    btnPaintKM.onclick = () => { if (!nv.kinhMach || !Array.isArray(nv.kinhMach.mau)) return; saveUndoSnapshot(nv, meta, 'Phủ màu kinh mạch'); nv.kinhMach.mau.fill(UI_STATE.kmTargetElem); showToast(`🎨 Đã phủ sang hệ ${UI_STATE.kmTargetElem}!`); };
    rowQ1.append(btnOpenKM, btnMasterAll, selKMElem, btnPaintKM);
    body.appendChild(rowQ1);

    // 3 nút Pháp Bảo Bản Mệnh + Nghề + Dị Hỏa
    const rowQ2 = document.createElement('div');
    rowQ2.className = 'kbvk-row';

    const btnNatalHeal = document.createElement('button');
    btnNatalHeal.className = 'kbvk-qbtn'; btnNatalHeal.textContent = '🛠 Chữa chấn tổn bản mệnh';
    btnNatalHeal.onclick = () => {
      if (!nv.natal) { showToast('❌ Chưa có Pháp bảo bản mệnh.'); return; }
      saveUndoSnapshot(nv, meta, 'Chữa chấn tổn bản mệnh');
      nv.natal.damaged = false; nv.natal.damagedUntil = 0;
      showToast('🛠 Đã chữa lành chấn tổn Pháp bảo bản mệnh!');
    };

    const btnNatalExp = document.createElement('button');
    btnNatalExp.className = 'kbvk-qbtn'; btnNatalExp.textContent = '⬆ Max Tâm huyết';
    btnNatalExp.onclick = () => {
      if (!nv.natal) { showToast('❌ Chưa có Pháp bảo bản mệnh.'); return; }
      saveUndoSnapshot(nv, meta, 'Max Tâm huyết bản mệnh');
      nv.natal.exp = Math.max(250, Number(nv.natal.exp) || 0);
      showToast('⬆ Đã đẩy Tâm huyết Bản Mệnh lên mốc Viên mãn!');
    };

    const btnNatalRunes = document.createElement('button');
    btnNatalRunes.className = 'kbvk-qbtn'; btnNatalRunes.textContent = '✒ Max bậc Dị văn';
    btnNatalRunes.onclick = () => {
      if (!nv.natalRunes || typeof nv.natalRunes !== 'object') { showToast('❌ Chưa ngộ Dị văn nào.'); return; }
      saveUndoSnapshot(nv, meta, 'Max bậc Dị văn');
      let c = 0;
      Object.keys(nv.natalRunes).forEach((k) => { if (nv.natalRunes[k] && typeof nv.natalRunes[k] === 'object') { nv.natalRunes[k].level = 4; c++; } });
      showToast(`✒ Đã nâng Max bậc cho ${c} Dị văn đã ngộ!`);
    };

    const btnMaxFire = document.createElement('button');
    btnMaxFire.className = 'kbvk-qbtn'; btnMaxFire.textContent = '🔥 Max Dị Hỏa';
    btnMaxFire.onclick = () => { if (nv.fire && nv.fire.id) { nv.fire.refined = true; nv.fire.tier = Math.max(9, Number(nv.fire.tier) || 0); } nv.fireToxin = 0; showToast('🔥 Đã Max Dị Hỏa & xóa hỏa độc!'); };

    const btnMaxCraft = document.createElement('button');
    btnMaxCraft.className = 'kbvk-qbtn'; btnMaxCraft.textContent = '🔨 Max 4 Nghề';
    btnMaxCraft.onclick = () => { if (!nv.nghe) nv.nghe = {}; ['luyen_bao', 'tran_phap', 'luyen_dan', 'che_phu'].forEach((k) => { if (!nv.nghe[k]) nv.nghe[k] = { bac: 4, kinhNghiem: 0, insights: [] }; else nv.nghe[k].bac = Math.max(4, Number(nv.nghe[k].bac) || 0); }); showToast('🔨 Đã nâng cả 4 nghề lên bậc 4!'); };

    const btnAllRecipes = document.createElement('button');
    btnAllRecipes.className = 'kbvk-qbtn'; btnAllRecipes.textContent = '📜 Học hết Bí phương';
    btnAllRecipes.onclick = () => {
      const dpMap = ctx && ctx.content && ctx.content.donPhuong;
      if (!dpMap) return;
      if (!Array.isArray(nv.donPhuong)) nv.donPhuong = [];
      const ex = new Set(nv.donPhuong);
      let added = 0;
      if (typeof dpMap.forEach === 'function') dpMap.forEach((_, id) => { if (id && !ex.has(id)) { nv.donPhuong.push(id); ex.add(id); added++; } });
      showToast(`📜 Đã học thêm ${added} bí phương!`);
    };

    const btnPerfect = document.createElement('button');
    btnPerfect.className = 'kbvk-qbtn'; btnPerfect.textContent = '💎 Phẩm Chất Hoàn Mỹ';
    btnPerfect.onclick = () => { if (!nv.phamChat) nv.phamChat = {}; const maxCG = Math.max(2, Number(nv.canhGioi) || 2); for (let r = 2; r <= maxCG; r++) nv.phamChat[String(r)] = 'hoan_my'; if (maxCG >= 3) nv.kimDan = 1; showToast('💎 Đã đặt Hoàn Mỹ tới cảnh giới hiện tại!'); };

    rowQ2.append(btnNatalHeal, btnNatalExp, btnNatalRunes, btnMaxFire, btnMaxCraft, btnAllRecipes, btnPerfect);
    body.appendChild(rowQ2);

    const secOpt = document.createElement('div');
    secOpt.className = 'kbvk-sec-title';
    secOpt.textContent = '🧠 Tự Xếp Kinh Mạch Chuẩn Game (tinhKinhMach · Bộ 1–3 · 3 Mục Tiêu)';
    body.appendChild(secOpt);

    // 3 mục tiêu xếp + Bộ 1/2/3
    const rowGoal = document.createElement('div');
    rowGoal.className = 'kbvk-row';
    rowGoal.innerHTML = '<div class="kbvk-label">Mục tiêu:</div>';
    [
      { id: 'chien', label: '⚔ Chiến đấu' },
      { id: 'bequan', label: '🧘 Bế quan' },
      { id: 'dotpha', label: '⚡ Đột phá' }
    ].forEach((g) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (kmOpt.goal === g.id ? ' active' : '');
      b.textContent = g.label;
      b.onclick = () => { kmOpt.goal = g.id; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };
      rowGoal.appendChild(b);
    });
    for (let i = 0; i < nBo; i++) {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (kmOpt.loadout === i ? ' active' : '');
      b.textContent = `Bộ ${i + 1}${i === act0 ? ' ★' : ''}`;
      b.onclick = () => { kmOpt.loadout = i; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };
      rowGoal.appendChild(b);
    }
    body.appendChild(rowGoal);

    const kmGrid = document.createElement('div');
    kmGrid.className = 'kbvk-km-grid';

    const tPath = document.createElement('div');
    tPath.className = 'kbvk-km-tile';
    tPath.innerHTML = '<div><div class="kbvk-item-meta">🎯 Đường tu ưu tiên</div></div>';
    const selPath = document.createElement('select');
    selPath.className = 'kbvk-select';
    ELEMENTS.filter((e) => e.id !== 'all' && e.id !== 'vo_sac').forEach((el) => { const o = document.createElement('option'); o.value = el.id; o.textContent = el.label + ' tu'; if (el.id === kmOpt.pathElem) o.selected = true; selPath.appendChild(o); });
    selPath.onchange = () => { kmOpt.pathElem = selPath.value; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };
    tPath.appendChild(selPath);

    const tEvil = document.createElement('div');
    tEvil.className = 'kbvk-km-tile';
    tEvil.innerHTML = `<div><div class="kbvk-item-meta">💀 Món tà (Tắt = Chính đạo)</div><b>${kmOpt.allowEvil ? 'Bật' : 'Tắt'}</b></div><span>${kmOpt.allowEvil ? '🟢' : '⚪'}</span>`;
    tEvil.onclick = () => { kmOpt.allowEvil = !kmOpt.allowEvil; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };

    const tClash = document.createElement('div');
    tClash.className = 'kbvk-km-tile';
    tClash.innerHTML = `<div><div class="kbvk-item-meta">⚠️ Điểm nghịch</div><b>${kmOpt.allowClash ? 'Cho phép' : 'Luôn tránh'}</b></div><span>${kmOpt.allowClash ? '🟢' : '⚪'}</span>`;
    tClash.onclick = () => { kmOpt.allowClash = !kmOpt.allowClash; saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal(); };

    const tBag = document.createElement('div');
    tBag.className = 'kbvk-km-tile';
    tBag.innerHTML = `<div><div class="kbvk-item-meta">🎒 Đồ túi / 📦 Đồ kho</div><b>${kmOpt.useBag ? 'Túi ✓' : 'Túi ✗'} · ${kmOpt.useStorage ? 'Kho ✓' : 'Kho ✗'}</b></div><span>↻</span>`;
    tBag.onclick = () => {
      if (!kmOpt.useBag && !kmOpt.useStorage) { kmOpt.useBag = true; }
      else if (kmOpt.useBag && !kmOpt.useStorage) { kmOpt.useStorage = true; }
      else { kmOpt.useBag = false; kmOpt.useStorage = false; }
      saveKmOpt(kmOpt); KM_PREVIEW = null; renderModal();
    };

    const tPin = document.createElement('div');
    tPin.className = 'kbvk-km-tile';
    tPin.innerHTML = `<div><div class="kbvk-item-meta">📌 Ghim nguyên vị trí</div><b>${kmOpt.pin.length ? kmOpt.pin.length + ' món' : 'Chưa có'}</b></div><span>›</span>`;
    tPin.onclick = () => { UI_STATE.kmPickerMode = UI_STATE.kmPickerMode === 'pin' ? null : 'pin'; renderModal(); };

    const tKeep = document.createElement('div');
    tKeep.className = 'kbvk-km-tile';
    tKeep.innerHTML = `<div><div class="kbvk-item-meta">🔄 Luôn giữ / 🚫 Luôn bỏ</div><b>${kmOpt.keep.length} giữ · ${kmOpt.ban.length} bỏ</b></div><span>›</span>`;
    tKeep.onclick = () => { UI_STATE.kmPickerMode = UI_STATE.kmPickerMode === 'keep' ? 'ban' : (UI_STATE.kmPickerMode === 'ban' ? null : 'keep'); renderModal(); };

    kmGrid.append(tPath, tEvil, tClash, tBag, tPin, tKeep);
    body.appendChild(kmGrid);

    if (UI_STATE.kmPickerMode) {
      const mode = UI_STATE.kmPickerMode;
      const arr = mode === 'pin' ? kmOpt.pin : (mode === 'keep' ? kmOpt.keep : kmOpt.ban);
      const modeLbl = mode === 'pin' ? 'GHIM NGUYÊN VỊ TRÍ (📌)' : (mode === 'keep' ? 'LUÔN GIỮ (🔄)' : 'LUÔN BỎ (🚫)');
      const box = document.createElement('div');
      box.className = 'kbvk-card';
      const rowP = document.createElement('div');
      rowP.className = 'kbvk-row';
      const inpP = document.createElement('input');
      inpP.type = 'text'; inpP.className = 'kbvk-input'; inpP.style.flex = '1';
      inpP.placeholder = `Tìm món để ${modeLbl}...`;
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
      getLoadoutPieces(nv, ctx, kmOpt.loadout).forEach((m) => m && poolIds.add(idGoc(m.item)));
      if (mode !== 'pin') Object.keys(nv.tuiDo || {}).forEach((k) => { if ((Number(nv.tuiDo[k]) || 0) > 0) poolIds.add(idGoc(k)); });

      function refreshPicker() {
        pList.innerHTML = '';
        const entries = [...poolIds].map((id) => ({ id, it: itemsMap && itemsMap.get(id), ten: (itemsMap && itemsMap.get(id)?.ten) || id }))
          .filter((e) => isMeridianEquippable(e.id, e.it) && matchSearch(UI_STATE.kmPickerSearch, e.ten, e.id));
        entries.sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
        entries.forEach((e) => {
          const active = arr.includes(e.id);
          const r = document.createElement('div');
          r.className = 'kbvk-item';
          r.innerHTML = `<span>${e.ten}</span>`;
          const b = document.createElement('button');
          b.className = active ? 'kbvk-btn-del' : 'kbvk-add-one';
          b.textContent = active ? 'Bỏ chọn' : '+ Chọn';
          b.onclick = () => { const i = arr.indexOf(e.id); if (i >= 0) arr.splice(i, 1); else arr.push(e.id); saveKmOpt(kmOpt); KM_PREVIEW = null; refreshPicker(); };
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
    const goalNames = { chien: 'Chiến đấu', bequan: 'Bế quan', dotpha: 'Đột phá' };
    btnCalc.textContent = `⚔ Xếp Bộ ${kmOpt.loadout + 1} (${goalNames[kmOpt.goal]})`;
    btnCalc.onclick = () => { KM_PREVIEW = runMeridianOptimizerV2(nv, ctx, run, kmOpt); renderModal(); };
    rowRunOpt.appendChild(btnCalc);

    if (KM_HISTORY.length > 0) {
      const last = KM_HISTORY[0];
      const btnKmUndo = document.createElement('button');
      btnKmUndo.className = 'kbvk-btn-undo';
      btnKmUndo.textContent = `↩ Hoàn tác Bộ ${last.bo + 1} (${KM_HISTORY.length}/3 · ${last.time})`;
      btnKmUndo.onclick = () => {
        const snap = KM_HISTORY.shift();
        if (snap && applyMeridianPlan(nv, ctx, snap.manh, snap.bo, true)) {
          KM_PREVIEW = null;
          showToast(`↩ Đã khôi phục Bộ ${snap.bo + 1}!`);
          renderModal();
        }
      };
      rowRunOpt.appendChild(btnKmUndo);
    }
    body.appendChild(rowRunOpt);

    if (KM_PREVIEW) {
      if (KM_PREVIEW.error) {
        const errB = document.createElement('div');
        errB.className = 'kbvk-banner warn';
        errB.textContent = '⚠ ' + KM_PREVIEW.error;
        body.appendChild(errB);
      } else {
        const { bo, before, after, addedNames, removedNames, bagShort, needFromStorage } = KM_PREVIEW;
        const pills = document.createElement('div');
        pills.className = 'kbvk-km-pills';
        pills.innerHTML = `
          <div class="kbvk-km-pill"><span>Ô thông mạch</span><b>${before.totalCells} → ${after.totalCells}</b></div>
          <div class="kbvk-km-pill"><span>Số mảnh</span><b>${before.pieceCount} → ${after.pieceCount}</b></div>
          <div class="kbvk-km-pill"><span>Điểm nghịch</span><b>${before.clashCount} → ${after.clashCount}</b></div>`;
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
          return `<span class="${d > 0 ? 'kbvk-diff-pos' : 'kbvk-diff-neg'}">${d > 0 ? '+' : ''}${fmtNumVi(d, dec)}${pct ? '%' : ''}</span>`;
        };

        const tbl = document.createElement('table');
        tbl.className = 'kbvk-tbl';
        tbl.innerHTML = `
          <thead><tr><th>7 Chỉ số gốc (tinhKinhMach)</th><th>Trước</th><th>Sau khi xếp</th><th>Chênh lệch</th></tr></thead>
          <tbody>
            ${statRows.map((r) => `<tr><td>${r.label}</td><td>${fmtStatVal(before.stats[r.key] || 0, r.pct, r.dec)}</td><td><b>${fmtStatVal(after.stats[r.key] || 0, r.pct, r.dec)}</b></td><td>${fmtStatDiff((after.stats[r.key] || 0) - (before.stats[r.key] || 0), r.pct, r.dec)}</td></tr>`).join('')}
          </tbody>`;
        body.appendChild(tbl);

        if (needFromStorage && needFromStorage.length > 0) {
          const warnSt = document.createElement('div');
          warnSt.className = 'kbvk-banner warn';
          warnSt.textContent = `📦 Cần lấy ra túi trước khi Áp dụng: ${needFromStorage.join(', ')}`;
          body.appendChild(warnSt);
        }
        if (bagShort > 0) {
          const warnBag = document.createElement('div');
          warnBag.className = 'kbvk-banner err';
          warnBag.textContent = `⚠ Túi đồ thiếu ${bagShort} ô trống để tháo mảnh cũ! Hãy dọn túi trước.`;
          body.appendChild(warnBag);
        }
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
        btnApply.disabled = bagShort > 0 || (needFromStorage && needFromStorage.length > 0);
        btnApply.textContent = `✅ Áp dụng Bộ ${bo + 1} (Lệnh gốc · Undo 3 bước)`;
        btnApply.onclick = () => {
          saveUndoSnapshot(nv, meta, `Tự xếp kinh mạch Bộ ${bo + 1}`);
          if (applyMeridianPlan(nv, ctx, KM_PREVIEW.placements, bo, false)) {
            KM_PREVIEW = null;
            showToast(`✅ Đã áp dụng cách xếp mới cho Bộ ${bo + 1}!`);
            renderModal();
          }
        };
        footer.appendChild(btnApply);
      }
    }

    const note = document.createElement('div');
    note.className = 'kbvk-note';
    note.textContent = `Mod giữ ${KM_HISTORY.length}/3 bản Undo · Áp dụng bằng lệnh gốc game.`;
    footer.prepend(note);
  }

  // ==================== TAB 5: RADAR, ĐẠO LỮ & NPC ====================
  function renderTabRadarNpc(body, footer, ctx, run, nv) {
    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'events', label: '🗺 Sự Kiện & Đấu Giá' },
      { id: 'sects', label: '🏯 Tông Môn' },
      { id: 'npc', label: '💞 Đạo Lữ & NPC' }
    ].forEach((s) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (UI_STATE.radarSub === s.id ? ' active' : '');
      b.textContent = s.label;
      b.onclick = () => { UI_STATE.radarSub = s.id; renderModal(); };
      rowSub.appendChild(b);
    });

    const btnClearFog = document.createElement('button');
    btnClearFog.className = 'kbvk-qbtn';
    btnClearFog.style.marginLeft = 'auto';
    btnClearFog.textContent = '☁ Mở toàn bộ Sương mù';
    btnClearFog.onclick = () => {
      if (!run || !ctx || !ctx.world || !Array.isArray(ctx.world.slots)) { showToast('❌ Không đọc được bản đồ.'); return; }
      if (!Array.isArray(run.daKhamPha)) run.daKhamPha = [];
      const set = new Set(run.daKhamPha);
      let added = 0;
      ctx.world.slots.forEach((s) => { if (s && s.id && !set.has(s.id)) { run.daKhamPha.push(s.id); set.add(s.id); added++; } });
      safe(() => TT_REF.map && TT_REF.map.requestRender && TT_REF.map.requestRender());
      showToast(`☁ Đã mở sương mù thêm ${added} ô bản đồ!`);
    };
    rowSub.appendChild(btnClearFog);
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
            const tyTxt = ev.ty !== null ? ` · 🚶 ${fmtYears(ev.ty)}` : '';
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${ev.title}</b> <span class="kbvk-item-meta">· 📍 ${ev.place}${tyTxt}${remTxt}</span></div>`
              + `<div class="kbvk-item-desc">🎁 Thưởng/Hàng: ${ev.reward}</div>`;
            const btnGo = document.createElement('button');
            btnGo.className = 'kbvk-add-one'; btnGo.textContent = '📍 Đi tới';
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
      const rowF = document.createElement('div');
      rowF.className = 'kbvk-row';
      const bRec = document.createElement('button');
      bRec.className = 'kbvk-chip' + (UI_STATE.sectRecruitOnly ? ' active' : '');
      bRec.textContent = '🟢 Đang tuyển đồ';
      bRec.onclick = () => { UI_STATE.sectRecruitOnly = !UI_STATE.sectRecruitOnly; renderModal(); };

      const bFit = document.createElement('button');
      bFit.className = 'kbvk-chip' + (UI_STATE.sectFitRootOnly ? ' active' : '');
      bFit.textContent = '✦ Hợp linh căn';
      bFit.onclick = () => { UI_STATE.sectFitRootOnly = !UI_STATE.sectFitRootOnly; renderModal(); };

      const selAlign = document.createElement('select');
      selAlign.className = 'kbvk-select';
      [{ v: 'all', t: 'Chính & Tà' }, { v: 'chinh', t: '☯ Chính đạo' }, { v: 'ta', t: '💀 Tà đạo' }].forEach((a) => {
        const o = document.createElement('option'); o.value = a.v; o.textContent = a.t;
        if (a.v === UI_STATE.sectAlign) o.selected = true;
        selAlign.appendChild(o);
      });
      selAlign.onchange = () => { UI_STATE.sectAlign = selAlign.value; refreshSects(); };

      const inpR = document.createElement('input');
      inpR.type = 'text'; inpR.className = 'kbvk-input'; inpR.style.flex = '1';
      inpR.placeholder = 'Tìm tên tông môn hoặc chưởng môn...';
      inpR.value = UI_STATE.radarSearch;
      rowF.append(bRec, bFit, selAlign, inpR);
      body.appendChild(rowF);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '310px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';

      function refreshSects() {
        const allS = scanRadarSects(run, ctx, nv).filter((s) => {
          if (UI_STATE.sectRecruitOnly && !s.recruiting) return false;
          if (UI_STATE.sectFitRootOnly && !s.fitRoot) return false;
          if (UI_STATE.sectAlign === 'chinh' && s.isEvil) return false;
          if (UI_STATE.sectAlign === 'ta' && !s.isEvil) return false;
          return matchSearch(UI_STATE.radarSearch, s.place, s.slot, s.head, s.he.join(' '));
        });
        listBox.innerHTML = '';
        if (allS.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy tông môn nào khớp bộ lọc.</div>';
        } else {
          allS.slice(0, 120).forEach((s) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const mine = s.isMine ? ' <b style="color:#4ade80">[Tông mình]</b>' : '';
            const rec = s.recruiting ? ' <b style="color:#38bdf8">[Tuyển đồ]</b>' : '';
            const tyTxt = s.ty !== null ? ` · 🚶 ${fmtYears(s.ty)}` : '';
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${s.place}</b>${mine}${rec} <span class="kbvk-item-meta">· ${s.isEvil ? 'Tà' : 'Chính'} · Lực ${s.power} · Đứng đầu: ${s.head}${tyTxt}</span></div>`;
            const btnGo = document.createElement('button');
            btnGo.className = 'kbvk-add-one'; btnGo.textContent = '📍 Đi tới';
            btnGo.onclick = () => focusSlotOnGameMap(s.slot, s.place);
            row.append(left, btnGo);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Tổng ${allS.length} tông môn · Bấm "Đi tới" để bay camera & ghim trực tiếp bằng bayToi + guide.`;
      }
      inpR.oninput = () => { UI_STATE.radarSearch = inpR.value; refreshSects(); };
      body.appendChild(listBox);
      footer.append(note);
      refreshSects();
    } else {
      // ===== ĐẠO LỮ, CẦU TỰ & QUẢN LÝ NPC =====
      const cfg = loadSysCfg();
      const FA = C('character/family');
      const locFn = fn('character/npc_place', 'npcLocation');
      const npcMap = (run && run.npc && typeof run.npc === 'object') ? run.npc : {};

      const boostBan = document.createElement('div');
      const isPatchedOk = cfg.conceiveBoost && FAMILY_PATCH.mode === 'patched';
      boostBan.className = 'kbvk-banner ' + (isPatchedOk ? 'ok' : 'warn');
      const boostDesc = !cfg.conceiveBoost
        ? 'ĐANG TẮT — Bật để mở khóa & xóa hồi chiêu, hoặc bấm <b>👶 Cầu tự ngay</b> ở từng Đạo lữ bên dưới.'
        : (isPatchedOk
          ? `ĐANG BẬT 100% (${FAMILY_PATCH.lastStatus}) — Đứng cùng ô rồi bấm Cầu tự trong game hoặc bấm <b>👶 Cầu tự ngay</b> bên dưới.`
          : `ĐÃ XÓA HỒI CHIÊU · ${FAMILY_PATCH.lastStatus}`);
      boostBan.innerHTML = `<div><b>🏷️ Hỗ trợ Cầu tự:</b> ${boostDesc}</div>`;
      const boostActs = document.createElement('div');
      boostActs.style.cssText = 'display:flex;gap:6px;flex-shrink:0;flex-wrap:wrap;';

      const btnClrCd = document.createElement('button');
      btnClrCd.className = 'kbvk-qbtn'; btnClrCd.textContent = '♻ Xóa hồi chiêu';
      btnClrCd.onclick = () => {
        const c = clearConceiveCooldowns(run, nv);
        showToast(c > 0 ? `♻ Đã xóa ${c} cờ hồi chiêu cầu tự!` : '♻ Đã quét (không có cờ hồi chiêu nào đang khóa).');
        renderModal();
      };

      const btnDiagCt = document.createElement('button');
      btnDiagCt.className = 'kbvk-qbtn'; btnDiagCt.textContent = '🔍 Soi API';
      btnDiagCt.title = 'Copy thông tin API Cầu tự của game để chẩn đoán nếu gặp lỗi';
      btnDiagCt.onclick = async () => {
        const txt = buildConceiveDiag(ctx, run);
        try { await navigator.clipboard.writeText(txt); showToast('📋 Đã copy thông tin API Cầu tự!'); }
        catch (_) { prompt('Copy thông tin API Cầu tự:', txt); }
      };

      const btnBoost = document.createElement('button');
      btnBoost.className = 'kbvk-add-one';
      btnBoost.textContent = cfg.conceiveBoost ? 'Tắt 100%' : 'Bật Cầu tự 100%';
      btnBoost.onclick = () => {
        cfg.conceiveBoost = !cfg.conceiveBoost;
        saveSysCfg(cfg);
        const patched = applyConceiveBoost(cfg.conceiveBoost);
        if (cfg.conceiveBoost) {
          showToast(patched ? '👶 Đã bật hỗ trợ Cầu tự 100%!' : '⚠ Module game read-only — Hãy dùng nút "👶 Cầu tự ngay" ở từng Đạo lữ!');
        } else {
          showToast('Đã tắt hỗ trợ Cầu tự.');
        }
        renderModal();
      };
      boostActs.append(btnClrCd, btnDiagCt, btnBoost);
      boostBan.appendChild(boostActs);
      body.appendChild(boostBan);

      const rowFilter = document.createElement('div');
      rowFilter.className = 'kbvk-row';
      [
        { id: 'all', label: 'Tất cả NPC' },
        { id: 'family', label: '💞 Đạo lữ & Thân nhân' },
        { id: 'dao_lu', label: '💍 Chỉ Đạo lữ' }
      ].forEach((f) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.npcFilter === f.id ? ' active' : '');
        b.textContent = f.label;
        b.onclick = () => { UI_STATE.npcFilter = f.id; UI_STATE.npcLimit = 80; renderModal(); };
        rowFilter.appendChild(b);
      });

      const inpNpc = document.createElement('input');
      inpNpc.type = 'text'; inpNpc.className = 'kbvk-input'; inpNpc.style.flex = '1';
      inpNpc.placeholder = 'Tìm tên NPC hoặc ID...';
      inpNpc.value = UI_STATE.npcSearch;
      rowFilter.appendChild(inpNpc);
      body.appendChild(rowFilter);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '270px';
      const countNote = document.createElement('div');
      countNote.className = 'kbvk-note';
      const btnMaxAllNpc = document.createElement('button');
      btnMaxAllNpc.className = 'kbvk-btn-primary';

      function getFilteredNpcs() {
        const arr = [];
        Object.keys(npcMap).forEach((id) => {
          const n = npcMap[id];
          if (!n || typeof n !== 'object') return;
          if (UI_STATE.npcFilter === 'dao_lu' && n.danhPhan !== 'dao_lu' && n.danhPhan !== 'concubine') return;
          if (UI_STATE.npcFilter === 'family' && !FAMILY_ROLES.has(n.danhPhan)) return;
          const ten = String(n.ten || n.name || id);
          if (!matchSearch(UI_STATE.npcSearch, ten, id, n.danhPhan)) return;
          arr.push({ id, n, ten, hc: Number(n.haoCam) || 0, cg: Number(n.canhGioi) || 0, alive: n.song !== false });
        });
        arr.sort((a, b) => (b.alive - a.alive) || ((b.n.danhPhan === 'dao_lu') - (a.n.danhPhan === 'dao_lu')) || (b.hc - a.hc) || a.ten.localeCompare(b.ten, 'vi'));
        return arr;
      }

      function refreshNpcList() {
        const list = getFilteredNpcs();
        listBox.innerHTML = '';
        if (list.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy NPC nào.</div>';
        } else {
          list.slice(0, UI_STATE.npcLimit).forEach((entry) => {
            const { id, n, ten, alive } = entry;
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const rName = REALM_LABELS[entry.cg] || ('CG ' + entry.cg);
            const slot = alive ? ((locFn ? safe(() => locFn(ctx, n), null) : null) || safe(() => TT_REF.game.relationInfo(id)?.place?.slot, null)) : null;
            const placeTxt = slot ? ` · 📍 ${resolvePlaceName(run, ctx, slot)}` : '';
            const isPartner = n.danhPhan === 'dao_lu' || n.danhPhan === 'concubine';
            let ctTxt = '';
            let blkTxt = '';
            if (isPartner && alive && FA) {
              if (typeof FA.conceiveChance === 'function') {
                const ch = safe(() => FA.conceiveChance(ctx, n), null);
                if (typeof ch === 'number') ctTxt = ` · 👶 ${Math.round(ch * 100)}%`;
              }
              const blk = getConceiveBlockReason(ctx, run, id, n);
              if (blk) blkTxt = `<div class="kbvk-item-desc" style="color:#fbbf24">⚠ Chặn cầu tự: ${blk}</div>`;
            }

            const npcAge = getNpcAge(run, n);
            const ageTxt = npcAge !== null ? ` · ${npcAge}t` : '';
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${ten}</b>${!alive ? ' <span style="color:#f87171">[Đã mất]</span>' : ''}${isPartner ? ' <span style="color:#f472b6">[Đạo lữ]</span>' : ''} <span class="kbvk-item-meta">· ${rName}${ageTxt} · HC <b style="color:#f472b6">${entry.hc}</b>${ctTxt}${placeTxt}</span></div>` + blkTxt;

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';

            if (!alive) {
              const btnRev = document.createElement('button');
              btnRev.className = 'kbvk-add-one'; btnRev.textContent = '✨ Hồi sinh';
              btnRev.onclick = () => { n.song = true; delete n.namMat; showToast(`✨ Đã hồi sinh ${ten}!`); refreshNpcList(); };
              acts.appendChild(btnRev);
            } else {
              if (isPartner) {
                const btnRejuv = document.createElement('button');
                btnRejuv.className = 'kbvk-qbtn';
                btnRejuv.textContent = '🌿 Trẻ hóa';
                btnRejuv.title = 'Đưa Đạo lữ về 20 tuổi (gỡ chặn tuổi đã cao khi cầu tự)';
                btnRejuv.onclick = () => {
                  rejuvenateNpc(run, n, 20);
                  showToast(`🌿 Đã trẻ hóa ${ten} về 20 tuổi!`);
                  refreshNpcList();
                };
                acts.appendChild(btnRejuv);

                const btnConceive = document.createElement('button');
                btnConceive.className = 'kbvk-add-one';
                btnConceive.style.background = '#be185d';
                btnConceive.textContent = '👶 Cầu tự ngay';
                btnConceive.title = 'Bật Cầu tự 100%, xóa hồi chiêu và tự trẻ hóa về 20 tuổi nếu bị chặn tuổi cao';
                btnConceive.onclick = () => {
                  const res = triggerDirectConceive(ctx, run, nv, id, n);
                  showToast(res.msg);
                  renderModal();
                };
                acts.appendChild(btnConceive);
              } else {
                const btnMarry = document.createElement('button');
                btnMarry.className = 'kbvk-qbtn'; btnMarry.textContent = '💍 Kết Đạo lữ';
                btnMarry.onclick = () => { n.danhPhan = 'dao_lu'; n.haoCam = 100; n.chuaGap = false; showToast(`💍 ${ten} đã trở thành Đạo lữ (HC 100)!`); refreshNpcList(); };
                acts.appendChild(btnMarry);
              }
              if (slot) {
                const btnGo = document.createElement('button');
                btnGo.className = 'kbvk-qbtn'; btnGo.textContent = '📍 Tới chỗ';
                btnGo.onclick = () => focusSlotOnGameMap(slot, resolvePlaceName(run, ctx, slot));
                acts.appendChild(btnGo);
              }
              const btnMax = document.createElement('button');
              btnMax.className = 'kbvk-add-one'; btnMax.textContent = '💖 100';
              btnMax.onclick = () => { n.haoCam = 100; showToast(`💖 Hảo cảm ${ten} = 100!`); refreshNpcList(); };
              acts.appendChild(btnMax);
            }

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
        countNote.textContent = `Tìm thấy ${list.length} NPC · Đứng cùng ô với Đạo lữ để bấm Cầu tự trong game.`;
        btnMaxAllNpc.textContent = `💖 Max 100 nhóm này (${list.length} NPC)`;
        btnMaxAllNpc.disabled = list.length === 0;
        btnMaxAllNpc.onclick = () => { list.forEach((e) => { e.n.haoCam = 100; }); showToast(`💖 Đã kéo hảo cảm 100 cho ${list.length} NPC!`); refreshNpcList(); };
      }

      inpNpc.oninput = () => { UI_STATE.npcSearch = inpNpc.value; UI_STATE.npcLimit = 80; refreshNpcList(); };
      body.appendChild(listBox);
      footer.append(countNote, btnMaxAllNpc);
      refreshNpcList();
    }
  }

  // ==================== TAB 6: HỆ THỐNG & ĐIỂM LƯU CỨU HỘ 1 CHẠM ====================
  function renderTabSystem(body, footer, apiRep, run) {
    const cfg = loadSysCfg();
    const rep = apiRep || checkGameApi(TT_REF);

    // Điểm lưu cứu hộ 1 chạm
    const secSave = document.createElement('div');
    secSave.className = 'kbvk-sec-title';
    secSave.textContent = '💾 Điểm Lưu Cứu Hộ 1 Chạm (exportSave / importSave)';
    body.appendChild(secSave);

    const savedRec = safe(() => JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'), null);
    const saveBan = document.createElement('div');
    saveBan.className = 'kbvk-banner ' + (savedRec ? 'ok' : 'warn');
    saveBan.innerHTML = `<div>${savedRec
      ? `<b>Điểm lưu gần nhất:</b> Năm ${savedRec.nam} · Lúc ${savedRec.time}`
      : 'Chưa có điểm lưu cứu hộ nào. Hãy bấm Lưu trước khi đột phá lớn hoặc thử chỉnh sửa sâu.'}</div>`;
    const saveActs = document.createElement('div');
    saveActs.style.cssText = 'display:flex;gap:6px;flex-shrink:0;';

    const btnSave = document.createElement('button');
    btnSave.className = 'kbvk-add-one'; btnSave.textContent = '💾 Lưu ngay';
    btnSave.onclick = () => {
      if (!TT_REF || !TT_REF.game || typeof TT_REF.game.exportSave !== 'function') { showToast('❌ Game không hỗ trợ exportSave.'); return; }
      try {
        const data = TT_REF.game.exportSave();
        localStorage.setItem(SAVE_KEY, JSON.stringify({ time: new Date().toLocaleTimeString('vi-VN'), nam: Math.floor((run && run.nam) || 0), data }));
        showToast('💾 Đã tạo điểm lưu cứu hộ 1 chạm!');
        renderModal();
      } catch (e) { showToast('❌ Lỗi lưu: ' + e.message); }
    };

    const btnLoad = document.createElement('button');
    btnLoad.className = 'kbvk-qbtn'; btnLoad.textContent = '↺ Khôi phục';
    btnLoad.disabled = !savedRec;
    btnLoad.onclick = () => {
      if (!savedRec || !savedRec.data) return;
      if (!confirm(`Quay xe về điểm lưu lúc ${savedRec.time} (Năm ${savedRec.nam})?`)) return;
      try {
        const err = TT_REF.game.importSave(savedRec.data);
        if (typeof err === 'string' && err) throw new Error(err);
        showToast('↺ Đã khôi phục điểm lưu cứu hộ!');
        closeModal();
      } catch (e) { showToast('❌ Lỗi khôi phục: ' + e.message); }
    };
    saveActs.append(btnSave, btnLoad);
    saveBan.appendChild(saveActs);
    body.appendChild(saveBan);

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
    HOTKEY_OPTIONS.forEach((opt) => { const o = document.createElement('option'); o.value = opt.id; o.textContent = opt.label; if (opt.id === cfg.hotkey) o.selected = true; selHk.appendChild(o); });
    selHk.onchange = () => {
      cfg.hotkey = selHk.value; saveSysCfg(cfg);
      const fab = document.getElementById('btn-kho-bao-van-kiep');
      if (fab) fab.title = `Kho Bảo Vạn Kiếp v${MOD_VER} (${getHotkeyLabel(cfg.hotkey)}) · Kéo để di chuyển`;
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
    note.textContent = `Phiên bản: v${MOD_VER} · Kiến trúc siêu bền (TT.core Proxy + Cầu dao từng tab).`;

    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex;gap:8px;';
    const btnCheckUpd = document.createElement('button');
    btnCheckUpd.className = 'kbvk-qbtn'; btnCheckUpd.textContent = '🔄 Kiểm tra bản mới';
    btnCheckUpd.onclick = async () => { cfg.updateUrl = inpUrl.value.trim(); saveSysCfg(cfg); await checkModUpdate(false); renderModal(); };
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

  function mountButton(tt) {
    TT_REF = tt;
    injectStyles();
    const oldBtn = document.getElementById('btn-bang-tu-tien-pham');
    if (oldBtn) oldBtn.remove();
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
    let dragStart = null, dragged = false;
    btn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const rect = btn.getBoundingClientRect();
      dragStart = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top };
      dragged = false;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    });
    btn.addEventListener('pointermove', (e) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
      if (!dragged && Math.hypot(dx, dy) > 5) dragged = true;
      if (dragged) {
        btn.style.bottom = 'auto';
        btn.style.left = Math.max(4, Math.min(window.innerWidth - btn.offsetWidth - 4, dragStart.left + dx)) + 'px';
        btn.style.top = Math.max(4, Math.min(window.innerHeight - btn.offsetHeight - 4, dragStart.top + dy)) + 'px';
      }
    });
    btn.addEventListener('pointerup', (e) => {
      if (!dragStart) return;
      if (dragged) {
        const rect = btn.getBoundingClientRect();
        try { localStorage.setItem(POS_KEY, JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) })); } catch (_) {}
      } else renderModal();
      dragStart = null;
      try { btn.releasePointerCapture(e.pointerId); } catch (_) {}
    });
    document.body.appendChild(btn);

    if (!window.__KBVK_HOTKEY_BOUND) {
      window.__KBVK_HOTKEY_BOUND = true;
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { const ov = document.getElementById('kbvk-overlay'); if (ov) { closeModal(); return; } }
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
        if (matchHotkey(e, loadSysCfg().hotkey)) {
          e.preventDefault();
          const ov = document.getElementById('kbvk-overlay');
          if (ov) closeModal(); else renderModal();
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
          const cfg = loadSysCfg();
          if (cfg.conceiveBoost) applyConceiveBoost(true);
          const rep = checkGameApi(tt);
          if (rep.status === 'error') showToast('🔴 Kho Bảo Vạn Kiếp: Phát hiện game đổi API! Bấm nút góc trái để xem.');
          if (cfg.autoCheck && cfg.updateUrl) setTimeout(() => checkModUpdate(true), 2500);
        } catch (e) {
          logSysError('ready', e);
        }
      }, 1200);
    }
  });
})();

