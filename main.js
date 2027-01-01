(function () {
  'use strict';
  const MOD_ID = 'bang_tu_tien_pham';
  const MOD_NAME = 'Kho Bảo Vạn Kiếp · All-in-One';
  const MOD_VER = '3.5.1';
  const TARGET_GAME_VER = '0.3.7b';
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
    { val: 1, label: 'P1 · Phàm' },
    { val: 2, label: 'P2 · Hoàng' },
    { val: 3, label: 'P3 · Huyền' },
    { val: 4, label: 'P4 · Địa' },
    { val: 5, label: 'P5 · Thiên' },
    { val: 6, label: 'P6 · Tiên' },
    { val: 7, label: 'P7 · Thần' },
    { val: 8, label: 'P8 · Nghịch Thiên' }
  ];
  const GRADE_COLORS = ['', '#cbd5e1', '#fde047', '#60a5fa', '#c084fc', '#fb923c', '#4ade80', '#f472b6', '#f87171'];
  const ELEM_COLOR_MAP = {};
  ELEMENTS.forEach((e) => { ELEM_COLOR_MAP[e.id] = e.color; });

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
    puppet_part: 'Bộ phận Khôi lỗi',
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

  const GRANDCHILD_PATCH = {
    mult: 1,
    origVal: null,
    saved: false,
    lastStatus: 'Mặc định (×1)'
  };

  function applyGrandchildFactor(mult) {
    const m = Math.max(1, Number(mult) || 1);
    const BF = TT_REF && TT_REF.core && TT_REF.core['balance/family'];
    if (!BF || !('GRANDCHILD_FACTOR' in BF)) {
      GRANDCHILD_PATCH.mult = m;
      GRANDCHILD_PATCH.lastStatus = 'Không tìm thấy GRANDCHILD_FACTOR';
      return false;
    }
    try {
      if (!GRANDCHILD_PATCH.saved) {
        GRANDCHILD_PATCH.origVal = deepClone(BF.GRANDCHILD_FACTOR);
        if (GRANDCHILD_PATCH.origVal === null) GRANDCHILD_PATCH.origVal = BF.GRANDCHILD_FACTOR;
        GRANDCHILD_PATCH.saved = true;
      }
      const orig = GRANDCHILD_PATCH.origVal;
      const scaleVal = (v) => {
        if (typeof v === 'number') return m === 1 ? v : Math.min(5, Math.round(v * m * 1000) / 1000);
        if (Array.isArray(v)) return v.map((x) => (typeof x === 'number' ? (m === 1 ? x : Math.min(5, Math.round(x * m * 1000) / 1000)) : x));
        if (v && typeof v === 'object') {
          const o = {};
          Object.keys(v).forEach((k) => { o[k] = typeof v[k] === 'number' ? (m === 1 ? v[k] : Math.min(5, Math.round(v[k] * m * 1000) / 1000)) : v[k]; });
          return o;
        }
        return v;
      };
      const nextVal = m === 1 ? deepClone(orig) : scaleVal(orig);
      const setters = BF.familyBalanceSetters;
      let ok = false;
      if (setters && typeof setters.GRANDCHILD_FACTOR === 'function') {
        setters.GRANDCHILD_FACTOR(nextVal);
        ok = true;
      } else if (Array.isArray(BF.GRANDCHILD_FACTOR) && Array.isArray(nextVal)) {
        for (let i = 0; i < nextVal.length; i++) BF.GRANDCHILD_FACTOR[i] = nextVal[i];
        ok = true;
      } else {
        try { BF.GRANDCHILD_FACTOR = nextVal; ok = true; } catch (_) {}
      }
      GRANDCHILD_PATCH.mult = m;
      GRANDCHILD_PATCH.lastStatus = ok ? (m === 1 ? 'Mặc định (×1)' : `Đang nhân ×${m} (Gốc: ${JSON.stringify(orig)} → ${JSON.stringify(BF.GRANDCHILD_FACTOR)})`) : 'Không ghi được GRANDCHILD_FACTOR';
      return ok;
    } catch (e) {
      logSysError('applyGrandchildFactor', e);
      GRANDCHILD_PATCH.lastStatus = 'Lỗi: ' + (e.message || e);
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
    let calledOk = false;
    let r1 = null;
    try { r1 = FA.conceiveBlock(ctx, npcId); calledOk = true; } catch (_) {}
    if (calledOk) {
      if (r1 == null || r1 === '' || r1 === false) return null;
      if (typeof r1 === 'string' && r1.trim()) return r1;
      return null;
    }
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
    if (BF && 'GRANDCHILD_FACTOR' in BF) {
      lines.push(`GRANDCHILD_FACTOR: ${JSON.stringify(BF.GRANDCHILD_FACTOR)} (${GRANDCHILD_PATCH.lastStatus})`);
    }
    lines.push('\n=== SOI API TÔNG MÔN (CHUẨN BỊ v3.4.9) ===');
    if (run && run.tongMon) {
      lines.push('run.tongMon keys: ' + Object.keys(run.tongMon).join(', '));
      const tmSample = Object.assign({}, run.tongMon);
      if (tmSample.storage) tmSample.storage = `{${Object.keys(tmSample.storage).length} items}`;
      lines.push('run.tongMon sample: ' + JSON.stringify(tmSample).slice(0, 600));
    } else {
      lines.push('run.tongMon: chưa vào tông môn');
    }
    if (run && run.factionLive) {
      const fKeys = Object.keys(run.factionLive);
      lines.push(`run.factionLive (${fKeys.length} tông) mẫu: ` + JSON.stringify(run.factionLive[fKeys[0]] || {}).slice(0, 400));
    }
    if (TT_REF && TT_REF.core) {
      Object.keys(TT_REF.core).forEach((k) => {
        if (/sect|faction|tong|mon|leader|attendant|war|estate|haven|hall|treasury/i.test(k)) {
          lines.push(`core['${k}']: ${Object.keys(TT_REF.core[k] || {}).join(', ')}`);
        }
      });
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

  function saveUndoSnapshot(nv, meta, label, run) {
    if (!nv) return;
    const liveRun = run || (TT_REF && typeof TT_REF.state === 'function' && safe(() => TT_REF.state().run, null));
    UNDO_SNAPSHOT = {
      label: label || 'thao tác trước',
      time: new Date().toLocaleTimeString('vi-VN'),
      diemLuanHoi: meta ? meta.diemLuanHoi : undefined,
      runFlags: liveRun && liveRun.flags ? deepClone(liveRun.flags) : undefined,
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
    if (UNDO_SNAPSHOT.runFlags !== undefined) {
      const liveRun = TT_REF && typeof TT_REF.state === 'function' && safe(() => TT_REF.state().run, null);
      if (liveRun) liveRun.flags = deepClone(UNDO_SNAPSHOT.runFlags) || {};
    }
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
        conceiveBoost: !!parsed.conceiveBoost,
        grandchildMult: Number(parsed.grandchildMult) || 1
      };
    } catch (_) {
      return { updateUrl: DEFAULT_UPDATE_URL, autoCheck: true, lastCheck: 0, hotkey: 'F8', conceiveBoost: false, grandchildMult: 1 };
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
    const hasKmFn = !!(fn('character/meridians', 'computeMeridianEffects') || fn('character/meridians', 'computeMeridians') || fn('character/kinh_mach', 'tinhKinhMach'));
    addCheck('computeMeridianEffects', hasKmFn, hasKmFn ? 'OK' : 'Thiếu hàm kinh mạch gốc', false);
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
    allSubType: 'all',
    allSort: 'grade_desc',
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
    itemLimit: 120,
    itemOwnedOnly: false,
    itemFavOnly: false,
    famLimit: 100,
    kinSub: 'nurture',
    kinFilter: 'all',
    kinSearch: '',
    kinLimit: 80,
    matchTargetId: null,
    matchCandidate: null,
    matchSearch: '',
    chatMessages: [],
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
    npcLimit: 80,
    sectSub: 'overview',
    sectMemberMode: 'in',
    sectMemberSearch: '',
    sectMemberLimit: 80,
    sectRecruitSearch: '',
    sectStorageSearch: '',
    sectDipSearch: '',
    sectDipFilter: 'all',
    matchFilterRoot: false,
    matchFilterPhys: false,
    matchFilterSameElem: false,
    matchMinRealm: 0,
    weddingCard: null,
    giftTargetId: null,
    giftMode: 'bag',
    giftCat: 'all',
    giftSearch: '',
    treeSelectedId: null,
    adoptSearch: '',
    adoptMode: 'con_nuoi',
    spotMode: 'enemy',
    spotSearch: '',
    havenSub: 'overview',
    havenSelectedSlot: 'all',
    havenStorageSearch: '',
    havenAdminKey: null,
    havenInviteSearch: '',
    havenGuestSearch: '',
    natalSub: 'overview',
    natalPickSearch: '',
    natalPickSource: 'bag',
    natalPickElem: 'all',
    natalPickMinGrade: 1,
    natalKeepProgress: true,
    natalAutoTop: false,
    natalRuneSearch: '',
    natalRuneFilter: 'all',
    natalFireSearch: ''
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

  // ===== BỘ LỌC CON 2 TẦNG, SẮP XẾP PHÙ HỢP BẢN THÂN & TOOLTIP VẬT PHẨM (v3.4.6) =====
  const SUB_CAT_RULES = {
    dan_duoc: [
      { id: 'tu_vi', label: 'Tu vi / Đột phá', test: (it, txt) => hasDungKey(it, /tu_vi|dot_pha|binh_canh|kinh_nghiem/i) || /tu vi|dot pha|binh canh|ket dan|truc co|nguyen anh|hoa than/.test(txt) },
      { id: 'hoi_phuc', label: 'Hồi phục / Trị thương', test: (it, txt) => hasDungKey(it, /thuong|khi_huyet|phap_luc|hoi/i) || /tri thuong|hoi phuc|thuong the|chua|cam mau|linh luc/.test(txt) },
      { id: 'chi_so', label: 'Chỉ số / Thọ nguyên', test: (it, txt) => hasDungKey(it, /tho|can_cot|ngo_tinh|than_thuc|than_phap|khi_van|dao_tam/i) || /tho nguyen|tuoi tho|can cot|ngo tinh|than thuc|khi van|dao tam|tay tuy/.test(txt) },
      { id: 'tam_ma', label: 'Tâm ma / Giải độc', test: (it, txt) => hasDungKey(it, /tam_ma|doc|hoa_doc/i) || /tam ma|giai doc|hoa doc|tinh tam|tap niem|thanh tam/.test(txt) },
      { id: 'linh_thu', label: 'Linh thú', test: (it, txt) => /linh thu|yeu thu|ngu thu|trung|thi khoi/.test(txt) }
    ],
    cong_phap: [
      { id: 'tam_phap', label: 'Tâm pháp / Tu luyện', test: (it, txt) => (it && it.bi_dong && (it.bi_dong.toc_do || it.bi_dong.dot_pha)) || /tam phap|tu luyen|be quan|toc do/.test(txt) },
      { id: 'cong_kich', label: 'Công kích / Chiến kỹ', test: (it, txt) => (it && (it.chieu || it.tran)) || /kiem|dao|quyen|chuong|thuong|cong kich|sat|kiem quyet|chien/.test(txt) },
      { id: 'phong_ngu', label: 'Phòng ngự / Hộ thể', test: (it, txt) => (it && it.bi_dong && (it.bi_dong.ho_the || it.bi_dong.khi_huyet)) || /ho the|phong ngu|kim chung|giap|the phach/.test(txt) },
      { id: 'ta_dao', label: 'Tà đạo / Ma công', test: (it, txt) => isEvilItem(it && it.id, it) || /ma cong|huyet|thi|quy|ta dao|am sat/.test(txt) }
    ],
    phap_khi: [
      { id: 'cong_kich', label: 'Công kích / Vũ khí', test: (it, txt) => /kiem|dao|thuong|cung|chuy|truy|an|chuong|sat/.test(txt) },
      { id: 'phong_ngu', label: 'Phòng ngự / Hộ giáp', test: (it, txt) => (it && it.bi_dong && (it.bi_dong.ho_the || it.bi_dong.khi_huyet)) || /giap|thuan|khuen|bo doan|ho the|phong|ao|y/.test(txt) },
      { id: 'ho_tro', label: 'Hỗ trợ / Tụ linh', test: (it, txt) => (it && it.bi_dong && (it.bi_dong.toc_do || it.bi_dong.dot_pha || it.bi_dong.khang_tam_ma || it.bi_dong.chi_so)) || /tu linh|bo doan|ngoc|chau|kinh|lo|den/.test(txt) }
    ],
    don_phuong: [
      { id: 'dan_phuong', label: 'Đan phương', test: (it, txt) => /dan phuong|\bdan\b/.test(txt) },
      { id: 'do_phuong', label: 'Đồ phương luyện bảo', test: (it, txt) => /do phuong|luyen bao|kiem|giap|khi/.test(txt) },
      { id: 'phu_phuong', label: 'Phù phương', test: (it, txt) => /phu phuong|\bphu\b/.test(txt) },
      { id: 'tran_do', label: 'Trận đồ', test: (it, txt) => /tran do|\btran\b/.test(txt) }
    ],
    phu_luc: [
      { id: 'khong_che', label: 'Khống chế / Bắt thú', test: (it, txt) => (it && it.tran && it.tran.chieu && (it.tran.chieu.dang === 'khong_che' || it.tran.chieu.bat)) || /khong che|bat|thu thu|phong/.test(txt) },
      { id: 'cong_kich', label: 'Công kích', test: (it, txt) => (it && it.tran && it.tran.chieu && it.tran.chieu.uy) || /loi|hoa|kiem|cong|sat/.test(txt) },
      { id: 'di_chuyen', label: 'Độn / Hỗ trợ', test: (it, txt) => /don|na di|quy tuc|chay|ho|giap/.test(txt) }
    ]
  };

  function hasDungKey(it, re) {
    if (!it || !Array.isArray(it.dung)) return false;
    return it.dung.some((d) => d && typeof d === 'object' && Object.keys(d).some((k) => re.test(k)));
  }

  function getItemSubCats(id, it, cat) {
    const out = [];
    const rules = SUB_CAT_RULES[cat];
    if (rules) {
      const txt = normText((it && it.ten || '') + ' ' + getItemDesc(it) + ' ' + (id || ''));
      rules.forEach((r) => { if (r.test(it, txt) && !out.includes(r.id)) out.push(r.id); });
      if (out.length === 0) out.push('khac');
      return out;
    }
    const IF = C('character/item_filter');
    if (IF && typeof IF.subKindsOf === 'function') {
      const sk = safe(() => IF.subKindsOf(cat), null) || safe(() => IF.subKindsOf(it), null);
      if (Array.isArray(sk) && sk.length) {
        sk.forEach((s) => {
          if (typeof s === 'string' && s && !out.includes(s)) {
            out.push(s);
          } else if (Array.isArray(s) && typeof s[0] === 'string' && typeof s[2] === 'function') {
            if (safe(() => s[2](it), false) && !out.includes(s[0])) out.push(s[0]);
          } else if (s && typeof s === 'object' && typeof s.id === 'string') {
            const ok = typeof s.test === 'function' ? safe(() => s.test(it), false) : (typeof s.fn === 'function' ? safe(() => s.fn(it), false) : false);
            if (ok && !out.includes(s.id)) out.push(s.id);
          }
        });
      }
    }
    if (out.length === 0) {
      const elems = getObjElements(it);
      if (elems.length) elems.forEach((e) => out.push('he:' + e));
    }
    return out;
  }

  function getSubCategoryOptions(ctx, cat) {
    if (!cat || cat === 'all') return [];
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return [];
    const counts = {};
    const labels = {};
    const rules = SUB_CAT_RULES[cat];
    if (rules) {
      rules.forEach((r) => { labels[r.id] = r.label; });
      labels.khac = 'Khác';
    }
    const IF = C('character/item_filter');
    const subDef = (IF && IF.SUB_KINDS && typeof IF.SUB_KINDS === 'object') ? IF.SUB_KINDS : {};
    if (!rules && IF && typeof IF.subKindsOf === 'function') {
      const skList = safe(() => IF.subKindsOf(cat), null);
      if (Array.isArray(skList)) {
        skList.forEach((s) => {
          if (Array.isArray(s) && typeof s[0] === 'string' && typeof s[1] === 'string') {
            labels[s[0]] = s[1];
          }
        });
      }
    }
    let total = 0;
    itemsMap.forEach((it, id) => {
      if (!id || !it || !matchItemType(id, it, cat)) return;
      total++;
      const subs = getItemSubCats(id, it, cat);
      subs.forEach((s) => {
        counts[s] = (counts[s] || 0) + 1;
        if (!labels[s]) {
          if (s.startsWith('he:')) {
            const el = ELEMENTS.find((e) => e.id === s.slice(3));
            labels[s] = 'Hệ ' + (el ? el.label : s.slice(3));
          } else {
            labels[s] = (subDef[s] && (subDef[s].label || subDef[s].ten)) || s;
          }
        }
      });
    });
    const opts = [{ id: 'all', label: `Tất cả nhóm (${total})` }];
    Object.keys(counts).sort((a, b) => {
      if (a === 'khac') return 1;
      if (b === 'khac') return -1;
      return counts[b] - counts[a];
    }).forEach((k) => {
      opts.push({ id: k, label: `${labels[k] || k} (${counts[k]})` });
    });
    return opts.length > 2 ? opts : [];
  }

  function scoreItemFitSelf(entry, nv) {
    if (!nv || !entry || !entry.it) return { score: 0, fitRoot: false };
    const it = entry.it;
    let score = 0;
    const myRoots = (nv.linhCan && Array.isArray(nv.linhCan.he)) ? nv.linhCan.he : [];
    const kmOpt = loadKmOpt();
    const fitRoot = myRoots.length > 0 && entry.elems.some((e) => myRoots.includes(e));
    if (fitRoot) score += 120;
    else if (entry.elems.includes('vo_sac')) score += 25;

    if (kmOpt.pathElem && entry.elems.includes(kmOpt.pathElem)) score += 45;
    if (nv.mainIntent && entry.elems.includes(nv.mainIntent)) score += 35;

    const myRealm = Number(nv.canhGioi) || 0;
    const reqRealm = Number(it.canh_gioi ?? it.canhGioi);
    if (!Number.isNaN(reqRealm)) {
      const gap = reqRealm - myRealm;
      if (gap === 0) score += 50;
      else if (gap === 1) score += 35;
      else if (gap === -1) score += 20;
      else if (gap > 1) score -= gap * 18;
      else score -= Math.abs(gap) * 10;
    } else {
      const targetGrade = Math.min(8, myRealm + 2);
      score += Math.max(0, 40 - Math.abs(entry.pham - targetGrade) * 10);
    }

    score += entry.pham * 8;
    if (!kmOpt.allowEvil && isEvilItem(entry.id, it)) score -= 180;
    if (entry.fav) score += 30;
    return { score, fitRoot };
  }

  // ===== ẢNH ICON VẬT PHẨM & TOOLTIP CHI TIẾT CHUẨN GAME (v3.4.7) =====
  function getItemImgCandidates(id, it) {
    const base = idGoc(id || '');
    const slug = base.replace(/^item\./, '');
    if (!slug) return [];
    const loai = String((it && it.loai) || '').trim();
    const cat = getItemCategory(base, it);
    const cands = [];
    const add = (p) => { if (p && !cands.includes(p)) cands.push(p); };

    if (it && typeof it.img === 'string' && it.img) add(it.img);
    if (it && typeof it.icon === 'string' && it.icon && /\.(webp|png|jpg|jpeg|svg)/i.test(it.icon)) add(it.icon);

    if (loai === 'cong_phap' || cat === 'cong_phap') {
      add(`img/chieu/rieng/${slug}.webp`);
      add(`img/vat/cong_phap/${slug}.webp`);
      add(`img/vat/khac/${slug}.webp`);
    } else if (loai === 'don_phuong' || cat === 'don_phuong') {
      add(`img/vat/don_phuong/${slug}.webp`);
      add(`img/vat/bi_phuong/${slug}.webp`);
      add(`img/vat/khac/${slug}.webp`);
    } else {
      if (loai) add(`img/vat/${loai}/${slug}.webp`);
      if (cat && cat !== loai) add(`img/vat/${cat}/${slug}.webp`);
      add(`img/chieu/rieng/${slug}.webp`);
      add(`img/vat/khac/${slug}.webp`);
    }
    return cands;
  }

  function createItemImgEl(id, it, sizePx, borderColor) {
    const cands = getItemImgCandidates(id, it);
    if (!cands.length) return null;
    const img = document.createElement('img');
    img.className = 'kbvk-item-img';
    img.width = sizePx;
    img.height = sizePx;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.style.width = sizePx + 'px';
    img.style.height = sizePx + 'px';
    if (borderColor) img.style.borderColor = borderColor;
    let idx = 0;
    img.src = cands[0];
    img.onerror = () => {
      idx++;
      if (idx < cands.length) img.src = cands[idx];
      else img.style.display = 'none';
    };
    return img;
  }

  function renderItemImgHtml(id, it, sizePx, borderColor) {
    const cands = getItemImgCandidates(id, it);
    if (!cands.length) return '';
    const esc = (s) => String(s).replace(/'/g, '&#39;').replace(/"/g, '&quot;');
    const listAttr = esc(JSON.stringify(cands));
    return `<img class="kbvk-tt-img" src="${esc(cands[0])}" data-cands="${listAttr}" data-idx="0" style="width:${sizePx}px;height:${sizePx}px;${borderColor ? 'border-color:' + borderColor + ';' : ''}" alt="" />`;
  }

  function wireTooltipImages(container) {
    if (!container) return;
    container.querySelectorAll('img.kbvk-tt-img').forEach((img) => {
      img.onerror = () => {
        try {
          const arr = JSON.parse(img.getAttribute('data-cands') || '[]');
          const next = (Number(img.getAttribute('data-idx')) || 0) + 1;
          if (next < arr.length) {
            img.setAttribute('data-idx', String(next));
            img.src = arr[next];
          } else {
            img.style.display = 'none';
          }
        } catch (_) { img.style.display = 'none'; }
      };
    });
  }

  function ensureTooltipEl() {
    let tip = document.getElementById('kbvk-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'kbvk-tooltip';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function hideItemTooltip() {
    const tip = document.getElementById('kbvk-tooltip');
    if (tip) {
      tip.style.display = 'none';
      tip.classList.remove('touch-mode');
    }
    const bg = document.getElementById('kbvk-tt-backdrop');
    if (bg) bg.remove();
  }

  function formatSkillLine(ch, prefix) {
    if (!ch || typeof ch !== 'object') return '';
    const parts = [];
    const ten = ch.ten || ch.name || '';
    if (ten) parts.push(`<b>${ten}</b>`);
    const uy = ch.uy ?? ch.uy_luc ?? ch.uyLuc;
    if (uy != null) parts.push(`uy lực <b>${uy}</b>`);
    const dangMap = { cong: 'Công kích', thu: 'Phòng ngự', khong_che: 'Khống chế', ho_tro: 'Hỗ trợ', tri_lieu: 'Trị liệu', than_phap: 'Thân pháp' };
    if (ch.dang) parts.push(dangMap[ch.dang] || ch.dang);
    if (ch.hoi || ch.cd) parts.push(`hồi ${ch.hoi ?? ch.cd} lượt`);
    if (ch.bat) parts.push('Thu linh thú');
    if (Array.isArray(ch.effects) && ch.effects.length) {
      const effs = ch.effects.map((ef) => {
        if (!ef || typeof ef !== 'object') return '';
        const k = ef.kind || ef.loai || '';
        const t = ef.turns ? ` ${ef.turns} lượt` : '';
        const p = ef.chance ? ` (${Math.round(ef.chance * 100)}%)` : '';
        return `${k}${t}${p}`;
      }).filter(Boolean);
      if (effs.length) parts.push(`hiệu ứng: ${effs.join(', ')}`);
    }
    return parts.length ? `${prefix || '⚔ Chiêu thức'}: ${parts.join(' · ')}` : '';
  }

  function buildItemTooltipHtml(entry, nv, ctx) {
    const it = entry.it || {};
    const baseId = idGoc(entry.id);
    const gColor = GRADE_COLORS[entry.pham] || '#f1f5f9';
    const gName = GRADE_NAMES[entry.pham] || ('Phẩm ' + entry.pham);
    const cat = entry.cat || getItemCategory(entry.id, it);
    const tName = TYPE_LABELS[cat] || (it.loai || 'Khác');
    const elemColor = ELEM_COLOR_MAP[entry.elems[0]] || '#38bdf8';
    const owned = getOwnedQty(nv, entry.id);
    const reqCg = it.canh_gioi != null ? (REALM_LABELS[Number(it.canh_gioi)] || ('CG ' + it.canh_gioi)) : '';
    const elemLabels = entry.elems.map((e) => (ELEMENTS.find((x) => x.id === e)?.label || e)).join(' / ');

    // Ảnh đại diện món đồ (thử ảnh chuẩn game)
    const imgHtml = renderItemImgHtml(entry.id, it, 54, gColor);

    // Lưới hình dáng mảnh kinh mạch (nếu có)
    let shapeHtml = '';
    if (Array.isArray(it.hinh) && it.hinh.length > 0) {
      const rows = it.hinh.map((r) => String(r || ''));
      const cols = Math.max(...rows.map((r) => r.length), 1);
      shapeHtml = `<div class="kbvk-tt-shape" title="Hình dáng mảnh Kinh mạch" style="grid-template-columns:repeat(${cols}, 11px);">` +
        rows.map((r) => r.split('').map((ch) => `<span class="kbvk-tt-cell${ch === 'X' || ch === 'x' ? ' on' : ''}" style="${(ch === 'X' || ch === 'x') ? `background:${elemColor};border-color:${elemColor};` : ''}"></span>`).join('')).join('') +
        '</div>';
    }

    const sections = [];
    const lines = [];

    // 1. Tác dụng / Chỉ số bị động & linh lực
    if (it.linh_luc) lines.push(`⚡ Linh lực: <b>+${it.linh_luc}</b>`);
    if (it.suc_chua) lines.push(`🎒 Sức chứa túi: <b>+${it.suc_chua} ô</b>`);
    if (it.toc_do || it.van_toc) lines.push(`💨 Tốc độ di chuyển: <b>+${it.toc_do ?? it.van_toc}</b>`);

    if (it.bi_dong && typeof it.bi_dong === 'object') {
      const bd = it.bi_dong;
      const bdNames = {
        phap_luc: 'Pháp lực', toc_do: 'Tốc độ tu luyện', khi_huyet: 'Khí huyết',
        ho_the: 'Hộ thể', dot_pha: 'Tỉ lệ đột phá', khang_tam_ma: 'Kháng tâm ma',
        bao_kich: 'Bạo kích', ne_tranh: 'Né tránh', sat_thuong: 'Sát thương'
      };
      Object.keys(bd).forEach((k) => {
        if (k === 'chi_so' && bd.chi_so && typeof bd.chi_so === 'object') {
          const csNames = { dao_tam: 'Đạo tâm', ngo_tinh: 'Ngộ tính', can_cot: 'Căn cốt', than_thuc: 'Thần thức', than_phap: 'Thân pháp', khi_van: 'Khí vận' };
          const cs = Object.entries(bd.chi_so).map(([ck, cv]) => `${csNames[ck] || ck} ${Number(cv) > 0 ? '+' + cv : cv}`).join(', ');
          if (cs) lines.push(`📊 Chỉ số: <b>${cs}</b>`);
        } else if (typeof bd[k] === 'number') {
          const isPct = k !== 'toc_do';
          const vStr = isPct ? (Math.round(bd[k] * 100) + '%') : bd[k];
          lines.push(`✦ ${bdNames[k] || k}: <b>${bd[k] > 0 ? '+' : ''}${vStr}</b>`);
        }
      });
    }

    // 2. Chiêu thức (pháp khí, công pháp, phù lục)
    if (it.chieu) {
      const chList = Array.isArray(it.chieu) ? it.chieu : [it.chieu];
      chList.forEach((ch) => {
        if (typeof ch === 'string') {
          const skObj = safe(() => ctx && ctx.content && ctx.content.skills && ctx.content.skills.get(ch), null);
          lines.push(skObj ? formatSkillLine(skObj, '⚔ Chiêu') : `⚔ Chiêu thức: <b>${ch}</b>`);
        } else {
          const ln = formatSkillLine(ch, '⚔ Chiêu');
          if (ln) lines.push(ln);
        }
      });
    }
    if (it.tran && it.tran.chieu) {
      const ln = formatSkillLine(it.tran.chieu, '⚔ Chiêu phù');
      if (ln) lines.push(ln);
    }

    // 3. Tác dụng dùng trực tiếp (đan dược, bế quan, đột phá...)
    if (Array.isArray(it.dung) && it.dung.length) {
      const dungParts = [];
      it.dung.forEach((d) => {
        if (!d || typeof d !== 'object') return;
        Object.entries(d).forEach(([k, v]) => {
          const lbl = {
            tu_vi: 'Tu vi', tam_ma: 'Tâm ma', tho_nguyen: 'Thọ nguyên', thuong_the: 'Thương thế',
            dot_pha: 'Đột phá', binh_canh: 'Bình cảnh', lich_luyen: 'Lịch luyện', hoa_doc: 'Hỏa độc'
          }[k] || k;
          if (typeof v === 'number') dungParts.push(`${lbl} ${v > 0 ? '+' + v : v}`);
          else if (typeof v === 'string') dungParts.push(`${lbl}: ${v}`);
        });
      });
      if (dungParts.length) lines.push(`💊 Tác dụng: <b>${dungParts.join(' · ')}</b>`);
    }
    if (it.be_quan && typeof it.be_quan === 'object') {
      const bq = it.be_quan;
      const pct = bq.tang ? `+${Math.round(bq.tang * 100)}% tu luyện` : '';
      const yrs = bq.nam ? ` trong ${bq.nam} năm` : '';
      if (pct || yrs) lines.push(`🧘 Bế quan: <b>${reqCg ? reqCg + ': ' : ''}${pct}${yrs}</b>`);
    }
    if (cat === 'dan_duoc' && nv && nv.drugUses && nv.drugUses[baseId]) {
      lines.push(`⚠ Đã dùng: <b>${nv.drugUses[baseId]} lần</b> (có dược kháng)`);
    }

    // 4. Bí phương / Đan phương: tra ctx.content.donPhuong để hiện Luyện ra + Nguyên liệu + Đã thuộc
    let recipeHtml = '';
    if (cat === 'don_phuong' && it.day && ctx && ctx.content && ctx.content.donPhuong) {
      const rec = safe(() => ctx.content.donPhuong.get(it.day), null);
      const learned = Array.isArray(nv && nv.donPhuong) && nv.donPhuong.includes(it.day);
      const ngheMap = { luyen_dan: 'Luyện đan', luyen_bao: 'Luyện bảo', che_phu: 'Chế phù', tran_phap: 'Trận pháp' };
      const ngheLbl = rec && rec.nghe ? (ngheMap[rec.nghe] || rec.nghe) : 'Luyện chế';
      const outId = rec && (rec.ra || rec.ket_qua || rec.ketQua || rec.item || rec.san_pham);
      const outIt = outId && ctx.content.items ? ctx.content.items.get(idGoc(outId)) : null;
      let outBlock = '';
      if (outIt) {
        const outP = Number(outIt.pham_cap ?? outIt.pham) || 1;
        const outG = GRADE_NAMES[outP] || ('Phẩm ' + outP);
        const outT = TYPE_LABELS[getItemCategory(outId, outIt)] || outIt.loai || '';
        const outImg = renderItemImgHtml(outId, outIt, 34, GRADE_COLORS[outP] || '#38bdf8');
        outBlock = `<div class="kbvk-tt-rec-out">${outImg}<div><b style="color:${GRADE_COLORS[outP] || '#f1f5f9'}">${outIt.ten || outId}</b><div class="kbvk-tt-sub">${outG} · ${outT}</div></div></div>`;
      }
      const rawIngs = rec && (rec.nguyen_lieu || rec.nguyenLieu || rec.can || rec.ingredients);
      let ingHtml = '';
      if (rawIngs) {
        const ingRows = [];
        const pushIng = (iid, qty) => {
          const iObj = ctx.content.items && ctx.content.items.get(idGoc(iid));
          const iName = (iObj && iObj.ten) || iid;
          const have = getOwnedQty(nv, iid);
          ingRows.push(`<div class="kbvk-tt-ing">• ${iName} <b>×${qty}</b> <span style="color:${have >= qty ? '#4ade80' : '#f87171'}">(túi: ${have})</span></div>`);
        };
        if (Array.isArray(rawIngs)) {
          rawIngs.forEach((x) => {
            if (Array.isArray(x)) pushIng(x[0], x[1] || 1);
            else if (x && typeof x === 'object') pushIng(x.id || x.item, x.so_luong || x.sl || x.qty || 1);
          });
        } else if (typeof rawIngs === 'object') {
          Object.entries(rawIngs).forEach(([k, v]) => pushIng(k, Number(v) || 1));
        }
        if (ingRows.length) ingHtml = `<div class="kbvk-tt-sub" style="margin-top:5px;">Nguyên liệu:</div>${ingRows.join('')}`;
      }
      recipeHtml = `
        <div class="kbvk-tt-stats">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span class="kbvk-tt-sub">Luyện ra</span>
            <span style="font-size:11px;color:${learned ? '#4ade80' : '#fbbf24'}">${ngheLbl} · ${learned ? 'đã thuộc ✓' : 'chưa thuộc'}</span>
          </div>
          ${outBlock || `<div class="kbvk-tt-sub">Mã công thức: ${it.day}</div>`}
          ${ingHtml}
        </div>`;
    }

    // 5. Bộ đồ (Item Set) nếu món nằm trong 1 bộ
    if (ctx && ctx.content && ctx.content.itemSets && typeof ctx.content.itemSets.values === 'function') {
      for (const B of ctx.content.itemSets.values()) {
        if (B && Array.isArray(B.mon) && B.mon.includes(baseId)) {
          lines.push(`🧩 Bộ đồ: <b>${B.ten || B.id}</b> (${B.mon.length} món)`);
          break;
        }
      }
    }

    if (lines.length) sections.push(`<div class="kbvk-tt-stats">${lines.join('<br>')}</div>`);
    if (recipeHtml) sections.push(recipeHtml);

    const desc = getItemDesc(it);
    return `
      <div class="kbvk-tt-head">
        <div style="display:flex;gap:10px;align-items:flex-start;min-width:0;">
          ${imgHtml}
          <div style="min-width:0;">
            <div class="kbvk-tt-name" style="color:${gColor}">${entry.ten}</div>
            <div class="kbvk-tt-sub" style="color:${gColor};opacity:0.9;">P${entry.pham} · ${gName} phẩm${reqCg ? ' · ' + reqCg : ''}</div>
            <div class="kbvk-tt-sub">${tName} · Hệ <span style="color:${elemColor};font-weight:600;">${elemLabels}</span></div>
          </div>
        </div>
        ${shapeHtml}
      </div>
      ${sections.join('')}
      <div class="kbvk-tt-meta-row">
        <span>🎒 Trong túi: <b>${owned > 0 ? '×' + owned : 'chưa có'}</b></span>
        ${it.gia ? `<span>💎 Giá: <b>${fmtNumVi(it.gia)}</b></span>` : ''}
      </div>
      ${desc ? `<div class="kbvk-tt-desc">${desc}</div>` : ''}
    `;
  }

  function showTouchTooltip(entry, nv, ctx) {
    hideItemTooltip();
    const bg = document.createElement('div');
    bg.id = 'kbvk-tt-backdrop';
    bg.onclick = hideItemTooltip;
    document.body.appendChild(bg);

    const tip = ensureTooltipEl();
    tip.classList.add('touch-mode');
    tip.innerHTML = '<button class="kbvk-tt-close" aria-label="Đóng">✕</button>' + buildItemTooltipHtml(entry, nv, ctx || getContext().ctx);
    wireTooltipImages(tip);
    const btnX = tip.querySelector('.kbvk-tt-close');
    if (btnX) btnX.onclick = (ev) => { ev.stopPropagation(); hideItemTooltip(); };
    tip.style.left = '';
    tip.style.top = '';
    tip.style.display = 'block';
  }

  function bindItemTooltip(el, entry, nv, ctx) {
    const isTouchEnv = () => window.matchMedia('(hover: none)').matches || window.innerWidth <= 680;
    el.addEventListener('mouseenter', (e) => {
      if (isTouchEnv()) return;
      const tip = ensureTooltipEl();
      tip.classList.remove('touch-mode');
      tip.innerHTML = buildItemTooltipHtml(entry, nv, ctx || getContext().ctx);
      wireTooltipImages(tip);
      tip.style.display = 'block';
      moveTooltip(e, tip);
    });
    el.addEventListener('mousemove', (e) => {
      if (isTouchEnv()) return;
      const tip = document.getElementById('kbvk-tooltip');
      if (tip && tip.style.display === 'block' && !tip.classList.contains('touch-mode')) moveTooltip(e, tip);
    });
    el.addEventListener('mouseleave', () => {
      if (!isTouchEnv()) hideItemTooltip();
    });
    el.addEventListener('click', (e) => {
      if (!isTouchEnv()) return;
      e.stopPropagation();
      showTouchTooltip(entry, nv, ctx);
    });
  }

  function moveTooltip(e, tip) {
    const pad = 14;
    const w = tip.offsetWidth || 350;
    const h = tip.offsetHeight || 200;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    if (x + w > window.innerWidth - 8) x = Math.max(8, e.clientX - w - pad);
    if (y + h > window.innerHeight - 8) y = Math.max(8, e.clientY - h - pad);
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }

  // ===== TRỢ LÝ HỎI ĐÁP VẬT PHẨM & TẶNG QUÀ OFFLINE (v3.4.6) =====
  function getPillTuViVal(it) {
    if (!it || !Array.isArray(it.dung)) return 0;
    let sum = 0;
    it.dung.forEach((d) => { if (d && typeof d.tu_vi === 'number') sum += d.tu_vi; });
    return sum;
  }

  function getPillBeQuanScore(it) {
    if (!it || !it.be_quan || typeof it.be_quan !== 'object') return 0;
    const tang = Number(it.be_quan.tang) || 0;
    const nam = Number(it.be_quan.nam) || 1;
    return tang > 0 ? Math.round(tang * nam * 100) / 100 : 0;
  }

  function resolveNpcIdForObj(run, npcObj, hintId) {
    if (hintId) return hintId;
    if (npcObj && typeof npcObj.id === 'string' && npcObj.id) return npcObj.id;
    if (run && run.npc && npcObj) {
      for (const k of Object.keys(run.npc)) {
        if (run.npc[k] === npcObj) return k;
      }
    }
    return '';
  }

  function safeCultivationPreview(NI, ctx, npcObj, id, it, npcId) {
    if (!NI || typeof NI.cultivationPreview !== 'function' || !npcObj) return null;
    const nid = resolveNpcIdForObj(ctx && ctx.run, npcObj, npcId);
    const tries = [
      () => nid ? NI.cultivationPreview(ctx, nid, npcObj, it) : null,
      () => NI.cultivationPreview(ctx, npcObj, it),
      () => NI.cultivationPreview(ctx, npcObj, id)
    ];
    for (const t of tries) {
      const pv = safe(t, null);
      if (typeof pv === 'number' && pv > 0) return pv;
      if (pv && typeof pv === 'object') {
        const v = Number(pv.gain ?? pv.tuVi ?? pv.tu_vi ?? pv.amount ?? pv.value);
        if (!Number.isNaN(v) && v > 0) return v;
      }
    }
    return null;
  }

  function safeGiftAffinity(NInt, ctx, npcObj, id, it, npcId) {
    if (!NInt || typeof NInt.giftAffinity !== 'function' || !npcObj || !it) return null;
    const nid = resolveNpcIdForObj(ctx && ctx.run, npcObj, npcId);
    const tries = [
      () => nid ? NInt.giftAffinity(ctx, nid, npcObj, it) : null,
      () => NInt.giftAffinity(ctx, npcObj, it),
      () => NInt.giftAffinity(ctx, npcObj, id)
    ];
    for (const t of tries) {
      const ga = safe(t, null);
      if (typeof ga === 'number' && !Number.isNaN(ga)) return Math.round(ga);
    }
    return null;
  }

  function findBestCultivationPillsForNpc(ctx, run, npcObj, limit) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return [];
    const NI = C('character/npc_items');
    const NInt = C('character/npc_interact');
    const npcCg = npcObj ? (Number(npcObj.canhGioi) || 0) : null;
    const res = [];

    itemsMap.forEach((it, id) => {
      if (!it || it.loai !== 'dan_duoc') return;
      if (it.quest || it.theo_kiep) return;

      const pham = Number(it.pham_cap ?? it.pham) || 1;
      const baseTv = getPillTuViVal(it);
      const bqScore = getPillBeQuanScore(it);
      const prevTv = npcObj ? safeCultivationPreview(NI, ctx, npcObj, id, it) : null;
      const aff = npcObj ? safeGiftAffinity(NInt, ctx, npcObj, id, it) : null;

      const txt = normText((it.ten || '') + ' ' + getItemDesc(it));
      const isTuViHint = baseTv > 0 || bqScore > 0 || (prevTv !== null && prevTv > 0)
        || hasDungKey(it, /tu_vi|binh_canh|dot_pha|kinh_nghiem/i)
        || /tu vi|tu luyen|be quan|tinh tien|linh luc|tich tu|canh gioi/.test(txt);

      if (!isTuViHint) return;

      let fitBonus = 0;
      const reqCg = it.canh_gioi != null ? Number(it.canh_gioi) : (it.canhGioi != null ? Number(it.canhGioi) : null);
      if (npcCg !== null && reqCg !== null && !Number.isNaN(reqCg)) {
        const gap = reqCg - npcCg;
        if (gap === 0) fitBonus = 60;
        else if (gap === 1) fitBonus = 30;
        else if (gap === -1) fitBonus = 10;
        else if (gap > 1) fitBonus = -gap * 25;
        else fitBonus = -Math.abs(gap) * 15;
      }

      const rawVal = (prevTv !== null && prevTv > 0) ? prevTv : (baseTv > 0 ? baseTv : (bqScore > 0 ? bqScore * 40 : pham * 12));
      const scoreVal = rawVal + fitBonus + pham * 5;
      const tvLabel = (prevTv !== null && prevTv > 0)
        ? `+${fmtNumVi(prevTv, true)} tu vi`
        : (baseTv > 0
          ? `+${fmtNumVi(baseTv, true)} tu vi`
          : (bqScore > 0 ? `Bế quan +${Math.round((Number(it.be_quan.tang) || 0) * 100)}%` : 'Tăng tu vi / hỗ trợ'));
      const cgTag = reqCg !== null && !Number.isNaN(reqCg) ? ` · ${REALM_LABELS[reqCg] || ('CG ' + reqCg)}` : '';

      res.push({
        id, it, ten: it.ten || id,
        pham,
        elems: getObjElements(it).length ? getObjElements(it) : ['vo_sac'],
        cat: 'dan_duoc',
        score: scoreVal,
        note: `${tvLabel}${cgTag}${aff !== null ? ` · HC +${aff}` : ''} · P${pham}`
      });
    });

    res.sort((a, b) => (b.score - a.score) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    return res.slice(0, limit || 10);
  }

  function getNpcGiftLikeInfo(ctx, npcObj, npcId) {
    if (!npcObj || typeof npcObj !== 'object') return { key: '', label: '' };
    const NPC = C('character/npc');
    const NInt = C('character/npc_interact');
    const nid = resolveNpcIdForObj(ctx && ctx.run, npcObj, npcId);
    let key = npcObj.giftLike || '';
    if (!key && NPC && typeof NPC.giftLikeOf === 'function') {
      key = (nid ? safe(() => NPC.giftLikeOf(ctx, nid, npcObj), '') : '')
        || safe(() => NPC.giftLikeOf(ctx, npcObj), '')
        || safe(() => NPC.giftLikeOf(npcObj), '') || '';
    }
    let label = '';
    if (key && NInt && typeof NInt.giftLikeLabel === 'function') {
      label = safe(() => NInt.giftLikeLabel(key), '')
        || (nid ? safe(() => NInt.giftLikeLabel(ctx, nid, npcObj), '') : '')
        || safe(() => NInt.giftLikeLabel(ctx, npcObj), '') || '';
    }
    if (!label && key) label = TYPE_LABELS[key] || key;
    return { key: String(key || ''), label: String(label || '') };
  }

  function findBestGiftsForNpc(ctx, run, npcObj, limit, search, npcId) {
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap || !npcObj) return [];
    const NInt = C('character/npc_interact');
    const NI = C('character/npc_items');
    const PSoc = C('character/place_social');
    const nid = resolveNpcIdForObj(run, npcObj, npcId);
    const likeInfo = getNpcGiftLikeInfo(ctx, npcObj, nid);
    const likeCat = likeInfo.key;
    const npcHe = (npcObj.linhCan && Array.isArray(npcObj.linhCan.he))
      ? npcObj.linhCan.he
      : ((npcObj.spiritRoot && Array.isArray(npcObj.spiritRoot.he)) ? npcObj.spiritRoot.he : []);
    const whoObj = { school: npcObj.school || npcObj.phai || '', temper: npcObj.temper || npcObj.tamTinh || '' };
    const res = [];
    itemsMap.forEach((it, id) => {
      if (!it || it.khongBan || it.quest || it.theo_kiep) return;
      const ten = String(it.ten || id);
      if (search && !matchSearch(search, ten, id, getItemDesc(it))) return;
      const cat = getItemCategory(id, it);
      const pham = Number(it.pham_cap ?? it.pham) || 1;
      const elems = getObjElements(it).length ? getObjElements(it) : ['vo_sac'];
      const isLikeCat = !!(likeCat && it.loai === likeCat);
      const isSocialLike = !!(PSoc && typeof PSoc.likes === 'function' && safe(() => PSoc.likes(ctx, whoObj, it), false));
      const isLiked = isLikeCat || isSocialLike;
      const fitRoot = npcHe.length > 0 && elems.some((e) => npcHe.includes(e));
      const aff = safeGiftAffinity(NInt, ctx, npcObj, id, it, nid);
      const prevTv = safeCultivationPreview(NI, ctx, npcObj, id, it, nid);
      const tv = prevTv !== null ? prevTv : getPillTuViVal(it);
      if (!search && !isLiked && (aff === null || aff <= 0) && tv <= 0) return;
      // Ưu tiên tuyệt đối đúng loại game chấm Hợp ý (aff cao từ giftAffinity + isLikeCat)
      const score = (aff !== null ? aff * 30 : 0) + (isLikeCat ? 220 : 0) + (isSocialLike ? 60 : 0) + (fitRoot ? 20 : 0) + (tv > 0 ? Math.min(80, tv * 0.3) : 0) + pham * 5;
      res.push({
        id, it, ten, pham, elems, cat, score,
        aff: aff !== null ? aff : 0,
        tv, isLiked, fitRoot,
        note: `${isLikeCat ? '💖 Hợp ý · ' : (isSocialLike ? '💗 Hợp gu · ' : '')}${aff !== null ? `HC +${aff} · ` : ''}${tv > 0 ? `Tu vi +${fmtNumVi(tv, true)} · ` : ''}${TYPE_LABELS[cat] || cat} · P${pham}`
      });
    });
    res.sort((a, b) => (b.aff - a.aff) || (b.score - a.score) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    return res.slice(0, limit || 10);
  }

  function answerItemChatQuery(query, ctx, run, nv) {
    const q = normText(query);
    const itemsMap = ctx && ctx.content && ctx.content.items;
    if (!itemsMap) return { text: 'Không đọc được dữ liệu vật phẩm.', items: [] };

    // 1. Nhận diện NPC được nhắc tên (hoặc đạo lữ / con cái)
    let targetNpc = null;
    if (run && run.npc) {
      const npcs = Object.values(run.npc).filter((n) => n && n.song !== false);
      for (const n of npcs) {
        const nt = normText(n.ten || n.name || '');
        if (nt && nt.length >= 2 && q.includes(nt)) { targetNpc = n; break; }
      }
      if (!targetNpc && /dao lu|vo|thiep/.test(q)) {
        targetNpc = npcs.find((n) => n.danhPhan === 'dao_lu' || n.danhPhan === 'concubine') || null;
      } else if (!targetNpc && /con cai|con gai|con trai|con nuoi|do de/.test(q)) {
        targetNpc = npcs.find((n) => ['con', 'de_tu', 'chau'].includes(n.danhPhan)) || null;
      }
    }

    // 2. Hỏi đan tăng tu vi (cho NPC hoặc chung)
    if (/tu vi|luyen cong/.test(q) && (/dan|tang|dao lu|con|do de|npc/.test(q) || targetNpc)) {
      const top = findBestCultivationPillsForNpc(ctx, run, targetNpc, 10);
      const who = targetNpc ? `${targetNpc.ten || 'NPC'} (${REALM_LABELS[Number(targetNpc.canhGioi) || 0]})` : 'Đạo lữ / Con cái';
      const likeHint = targetNpc && targetNpc.giftLike ? ` · Sở thích: <b>${TYPE_LABELS[targetNpc.giftLike] || targetNpc.giftLike}</b>` : '';
      return {
        text: `Top đan dược tăng tu vi cho <b>${who}</b>${likeHint}:`,
        items: top
      };
    }

    // 3. Hỏi quà tặng tăng hảo cảm cho NPC
    if (targetNpc && /qua|hao cam|thich|tang/.test(q) && !/tu vi|tho nguyen|dot pha/.test(q)) {
      const top = findBestGiftsForNpc(ctx, run, targetNpc, 10);
      const likeLbl = targetNpc.giftLike ? (TYPE_LABELS[targetNpc.giftLike] || targetNpc.giftLike) : 'Chưa rõ';
      return {
        text: `Gợi ý quà tặng cho <b>${targetNpc.ten || 'NPC'}</b> (Sở thích: <b>${likeLbl}</b>):`,
        items: top
      };
    }

    // 4. Lọc tổng hợp theo ý định (loại, hệ, phẩm, cảnh giới, công dụng, hợp linh căn)
    let wantType = null;
    if (/dan duoc|\bdan\b|thuoc/.test(q)) wantType = 'dan_duoc';
    else if (/cong phap|tam phap|kiem quyet/.test(q)) wantType = 'cong_phap';
    else if (/phap khi|phap bao|vu khi|giap/.test(q)) wantType = 'phap_khi';
    else if (/phu luc|\bphu\b/.test(q)) wantType = 'phu_luc';
    else if (/tran ban|tran phap/.test(q)) wantType = 'tran_ban';
    else if (/di hoa/.test(q)) wantType = 'di_hoa';
    else if (/don phuong|bi phuong|dan phuong/.test(q)) wantType = 'don_phuong';
    else if (/linh duoc|thao moc|duoc lieu/.test(q)) wantType = 'linh_duoc';
    else if (/nguyen lieu|khoang|yeu tai/.test(q)) wantType = 'nguyen_lieu';
    else if (/trung/.test(q)) wantType = 'trung';

    let wantElem = null;
    for (const el of ELEMENTS) {
      if (el.id === 'all' || el.id === 'vo_sac') continue;
      if (new RegExp('\\b' + normText(el.label) + '\\b').test(q)) { wantElem = el.id; break; }
    }

    let wantRealm = null;
    REALM_LABELS.forEach((lbl, idx) => {
      if (q.includes(normText(lbl))) wantRealm = idx;
    });

    const wantFit = /hop linh can|phu hop|hop ban than|cua minh/.test(q);
    const wantTho = /tho nguyen|tuoi tho|tang tho/.test(q);
    const wantSpeed = /toc do|be quan|tu luyen nhanh/.test(q);
    const wantBreak = /dot pha|binh canh/.test(q);
    const wantTamMa = /tam ma|khang tam ma|tinh tam/.test(q);
    const wantHeal = /tri thuong|hoi phuc|thuong the|chua|khi huyet/.test(q);
    const wantStat = /can cot|ngo tinh|than thuc|than phap|khi van|dao tam|chi so/.test(q);
    const gradeMatch = q.match(/pham\s*(\d)|p(\d)/);
    let minGrade = gradeMatch ? Number(gradeMatch[1] || gradeMatch[2]) : 0;
    if (!minGrade && /tien pham/.test(q)) minGrade = 6;
    else if (!minGrade && /than pham/.test(q)) minGrade = 7;

    const STOP_WORDS = new Set(['cho', 'minh', 'toi', 'nao', 'tot', 'nhat', 'tim', 'xem', 'loai', 'co', 'khong', 'cua', 'la', 'gi', 'nhieu', 'tang', 'them', 'do', 'vat', 'pham', 'mon', 'cai']);
    const cleanTokens = q.split(' ').filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
    const hasIntent = !!(wantType || wantElem || wantRealm !== null || minGrade || wantFit || wantTho || wantSpeed || wantBreak || wantTamMa || wantHeal || wantStat);

    const list = [];
    itemsMap.forEach((it, id) => {
      if (!id || !it) return;
      const cat = getItemCategory(id, it);
      if (wantType && cat !== wantType) return;
      const pham = Number(it.pham_cap ?? it.pham) || 1;
      if (minGrade && pham < minGrade) return;
      const elems = getObjElements(it).length ? getObjElements(it) : ['vo_sac'];
      if (wantElem && !elems.includes(wantElem)) return;
      if (wantRealm !== null) {
        const rc = it.canh_gioi != null ? Number(it.canh_gioi) : (it.canhGioi != null ? Number(it.canhGioi) : null);
        if (rc !== null && rc !== wantRealm) return;
      }

      const txt = normText((it.ten || '') + ' ' + id + ' ' + getItemDesc(it));
      let sc = pham * 10;
      let note = `P${pham} · hệ ${elems.join('/')}`;

      if (wantTho) {
        const hasT = hasDungKey(it, /tho/i) || /tho nguyen|tuoi tho/.test(txt);
        if (!hasT) return;
        sc += 120;
      } else if (wantSpeed) {
        const sp = Number(it.bi_dong && it.bi_dong.toc_do) || 0;
        const bq = getPillBeQuanScore(it);
        if (sp <= 0 && bq <= 0 && !/toc do|be quan/.test(txt)) return;
        sc += sp * 200 + bq * 80;
        if (sp > 0) note = `Tốc độ +${sp} · ` + note;
        else if (bq > 0) note = `Bế quan +${Math.round((Number(it.be_quan.tang) || 0) * 100)}% · ` + note;
      } else if (wantBreak) {
        const dp = Number(it.bi_dong && it.bi_dong.dot_pha) || 0;
        if (dp <= 0 && !hasDungKey(it, /dot_pha|binh_canh/i) && !/dot pha|binh canh/.test(txt)) return;
        sc += dp * 500 + 80;
        if (dp > 0) note = `Đột phá +${Math.round(dp * 100)}% · ` + note;
      } else if (wantTamMa) {
        const ktm = Number(it.bi_dong && it.bi_dong.khang_tam_ma) || 0;
        if (ktm <= 0 && !hasDungKey(it, /tam_ma/i) && !/tam ma|tinh tam/.test(txt)) return;
        sc += ktm * 400 + 80;
      } else if (wantHeal) {
        const kh = Number(it.bi_dong && it.bi_dong.khi_huyet) || 0;
        if (kh <= 0 && !hasDungKey(it, /thuong|khi_huyet|hoi/i) && !/tri thuong|hoi phuc|thuong the/.test(txt)) return;
        sc += kh * 300 + 80;
      } else if (wantStat) {
        const hasCs = (it.bi_dong && it.bi_dong.chi_so && Object.keys(it.bi_dong.chi_so).length > 0) || hasDungKey(it, /can_cot|ngo_tinh|than_thuc|than_phap|khi_van|dao_tam/i);
        if (!hasCs && !/can cot|ngo tinh|than thuc|than phap|khi van|dao tam|tay tuy/.test(txt)) return;
        sc += 100;
      } else if (wantFit) {
        const fit = scoreItemFitSelf({ id, it, pham, elems, fav: FAV_SET.has(id) }, nv);
        sc = fit.score;
        if (fit.fitRoot) note = '✦ Hợp căn · ' + note;
      } else if (!hasIntent) {
        if (cleanTokens.length === 0) return;
        let hit = 0;
        cleanTokens.forEach((tk) => { if (txt.includes(tk)) hit++; });
        if (hit === 0) return;
        sc += hit * 60;
      }

      list.push({ id, it, ten: it.ten || id, pham, elems, cat, score: sc, note });
    });

    list.sort((a, b) => (b.score - a.score) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    const top = list.slice(0, 10);
    if (top.length === 0) {
      return { text: `Không tìm thấy vật phẩm nào khớp với "<b>${query}</b>". Gợi ý thử: <i>"đan tăng tu vi cho [Tên NPC]"</i>, <i>"quà tặng cho [Tên NPC]"</i>, <i>"đan tăng thọ nguyên"</i> hoặc <i>"công pháp hệ băng phẩm 6"</i>.`, items: [] };
    }
    return { text: `Tìm thấy <b>${list.length}</b> món khớp, đây là top ${top.length} món nổi bật nhất:`, items: top };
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
      const cat = getItemCategory(id, it);
      if (UI_STATE.allType !== 'all' && UI_STATE.allSubType !== 'all') {
        const subs = getItemSubCats(id, it, cat);
        if (!subs.includes(UI_STATE.allSubType)) return;
      }
      const ten = String(it.ten || id);
      if (!matchSearch(UI_STATE.allSearch, ten, id)) return;
      const elems = getObjElements(it);
      const entry = { id, it, ten, pham: p, cat, elems: elems.length ? elems : ['vo_sac'], fav: FAV_SET.has(id), owned: getOwnedQty(nv, id) };
      const fit = scoreItemFitSelf(entry, nv);
      entry.fitScore = fit.score;
      entry.fitRoot = fit.fitRoot;
      list.push(entry);
    });
    if (UI_STATE.allSort === 'fit') {
      list.sort((a, b) => (b.fitScore - a.fitScore) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    } else if (UI_STATE.allSort === 'grade_asc') {
      list.sort((a, b) => (a.pham - b.pham) || a.ten.localeCompare(b.ten, 'vi'));
    } else if (UI_STATE.allSort === 'name_asc') {
      list.sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
    } else if (UI_STATE.allSort === 'owned_desc') {
      list.sort((a, b) => (b.owned - a.owned) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    } else {
      list.sort((a, b) => (b.fav - a.fav) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
    }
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
    const lm = fn('character/meridians', 'isPiece') || fn('character/kinh_mach', 'laManh');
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

  function getKmPiecesArr(kmObj) {
    if (!kmObj || typeof kmObj !== 'object') return [];
    return kmObj.manh || kmObj.pieces || [];
  }

  function isKmPieceActive(m) {
    if (!m || typeof m !== 'object') return false;
    if ('thong' in m) return !!m.thong;
    if ('connected' in m) return !!m.connected;
    if ('active' in m) return !!m.active;
    if ('lit' in m) return !!m.lit;
    return true;
  }

  function getKmClashCount(kmObj) {
    if (!kmObj || typeof kmObj !== 'object') return 0;
    return Number(kmObj.diemNghich ?? kmObj.clashScore ?? kmObj.clash ?? kmObj.clashes ?? kmObj.overcome ?? 0) || 0;
  }

  function extractKmStatsFromGame(kmObj) {
    const b = (kmObj && (kmObj.biDong || kmObj.passives || kmObj.passive)) || {};
    const skills = (kmObj && (kmObj.chieu || kmObj.skills)) || [];
    const pieces = getKmPiecesArr(kmObj);
    const uy = skills.reduce((s, c) => s + (Number(c && (c.uyLuc ?? c.power ?? c.uy)) || 0), 0);
    const totalCells = pieces.reduce((s, m) => {
      if (!isKmPieceActive(m)) return s;
      const cells = m.o || m.cells || [];
      return s + (Array.isArray(cells) ? cells.length : 0);
    }, 0);
    return {
      totalCells,
      pieceCount: pieces.length,
      clashCount: getKmClashCount(kmObj),
      stats: {
        linhLuc: Number(kmObj && (kmObj.linhLuc ?? kmObj.spiritPower ?? kmObj.spirit)) || 0,
        tocDo: Number(b.toc_do ?? b.speed ?? b.cultivationSpeed) || 0,
        khiHuyet: (Number(b.khi_huyet ?? b.hp ?? b.maxHp) || 0) * 100,
        hoThe: (Number(b.ho_the ?? b.guard ?? b.defense) || 0) * 100,
        dotPha: (Number(b.dot_pha ?? b.breakthrough) || 0) * 100,
        khangTamMa: (Number(b.khang_tam_ma ?? b.demonResist) || 0) * 100,
        uyLuc: uy
      }
    };
  }

  function resolveMeridianTemplate(K, nvObj, ct) {
    if (!K || typeof K.templateOf !== 'function') return null;
    const tries = [
      () => K.templateOf(nvObj, ct),
      () => K.templateOf(ct, nvObj),
      () => K.templateOf(nvObj && nvObj.kinhMach, ct),
      () => K.templateOf(ct, nvObj && nvObj.kinhMach && nvObj.kinhMach.mau),
      () => K.templateOf(nvObj && nvObj.theChat, ct)
    ];
    for (const t of tries) {
      const r = safe(t, null);
      if (r && typeof r === 'object') return r;
    }
    return null;
  }

  function runMeridianOptimizerV2(nv, ctx, run, opt) {
    const K = C('character/meridians');
    const calcEff = K.computeMeridianEffects || fn('character/kinh_mach', 'tinhKinhMach');
    const calcRaw = K.computeMeridians;
    const validPl = K.validPlacements || fn('character/kinh_mach', 'validPlacements');
    const L = C('character/meridianLoadout');
    const ct = ctx && ctx.content;
    if (!nv || !nv.kinhMach || !ct || (!calcEff && !calcRaw) || !validPl) {
      return { error: 'Không tìm thấy API kinh mạch gốc (computeMeridianEffects / validPlacements).' };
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

    const tpl = resolveMeridianTemplate(K, simBase, ct);
    const kmErrs = [];
    const callCalcKm = (nvObj) => {
      if (typeof calcEff === 'function') {
        try {
          const r = calcEff(nvObj, ct);
          if (r && typeof r === 'object') return r;
        } catch (e) {
          if (kmErrs.length < 4) kmErrs.push('computeMeridianEffects(nv,ct): ' + (e && e.message ? e.message : e));
        }
      }
      if (typeof calcRaw === 'function') {
        const curTpl = tpl || resolveMeridianTemplate(K, nvObj, ct);
        if (curTpl) {
          try {
            const r = calcRaw(nvObj, ct, curTpl);
            if (r && typeof r === 'object') return r;
          } catch (e) {
            if (kmErrs.length < 4) kmErrs.push('computeMeridians(nv,ct,tpl): ' + (e && e.message ? e.message : e));
          }
        }
      }
      return null;
    };

    const beforeKm = callCalcKm(simBase);
    if (!beforeKm) {
      return { error: `Không gọi được hàm tính kinh mạch (${kmErrs.join(' | ') || 'trả về null'})` };
    }
    const before = extractKmStatsFromGame(beforeKm);
    if (curPieces.length > 0 && before.pieceCount === 0) {
      return { error: 'Cấu trúc trả về của computeMeridianEffects bị lệch key: ' + Object.keys(beforeKm).join(', ') };
    }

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
    if (simBase.tuiDo) {
      for (const id of Object.keys(simBase.tuiDo)) {
        if ((Number(simBase.tuiDo[id]) || 0) <= 0) continue;
        if (opt.useBag || keepSet.has(id) || keepSet.has(idGoc(id))) poolIds.add(id);
      }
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

    const candPriority = (id) => {
      const it = ct.items.get(idGoc(id)) || {};
      const bd = (it.bi_dong && typeof it.bi_dong === 'object') ? it.bi_dong : {};
      const pham = Number(it.pham_cap ?? it.pham) || 1;
      const elemBonus = getObjElements(it).includes(opt.pathElem) ? 35 : 0;
      const ll = Number(it.linh_luc) || 0;
      if (opt.goal === 'bequan') {
        return (Number(bd.toc_do) || 0) * 180 + (Number(bd.khang_tam_ma) || 0) * 40 + ll * 0.5 + pham * 8 + elemBonus;
      }
      if (opt.goal === 'dotpha') {
        return (Number(bd.dot_pha) || 0) * 400 + (Number(bd.khang_tam_ma) || 0) * 120 + ll * 0.3 + pham * 8 + elemBonus;
      }
      const hasSkill = it.chieu ? 55 : 0;
      return ll * 2.2 + hasSkill + ((Number(bd.khi_huyet) || 0) + (Number(bd.ho_the) || 0)) * 90 + ((Number(bd.sat_thuong) || 0) + (Number(bd.bao_kich) || 0)) * 110 + pham * 10 + elemBonus;
    };

    candidates.sort((a, b) => {
      const ka = (keepSet.has(a) || keepSet.has(idGoc(a))) ? 1 : 0;
      const kb = (keepSet.has(b) || keepSet.has(idGoc(b))) ? 1 : 0;
      if (ka !== kb) return kb - ka;
      return candPriority(b) - candPriority(a);
    });

    const scoreKm = (km) => {
      const pArr = getKmPiecesArr(km);
      if (!km || !pArr.every((m) => isKmPieceActive(m))) return -1e9;
      if (!opt.allowClash && getKmClashCount(km) > 0) return -1e8;
      const st = extractKmStatsFromGame(km);
      const s = st.stats;
      if (opt.goal === 'bequan') {
        return s.tocDo * 650 + s.linhLuc * 1.2 + s.khangTamMa * 15 + st.totalCells * 6 - st.clashCount * 60;
      }
      if (opt.goal === 'dotpha') {
        return s.dotPha * 450 + s.khangTamMa * 120 + s.linhLuc * 0.8 + st.totalCells * 5 - st.clashCount * 150;
      }
      return s.linhLuc * 2.5 + s.uyLuc * 0.45 + s.khiHuyet * 2.2 + s.hoThe * 2.2 + s.tocDo * 2.5 + st.totalCells * 10 - st.clashCount * 90;
    };

    // Đảm bảo luôn giữ toàn bộ mảnh đang lắp trong danh sách ứng viên (tránh bị đồ túi đẩy mất)
    const curIdSet = new Set(curPieces.map((p) => p.item));
    const topCands = candidates.slice(0, 75);
    const topSet = new Set(topCands);
    for (const id of candidates) {
      if (curIdSet.has(id) && !topSet.has(id)) { topCands.push(id); topSet.add(id); }
    }

    const ROT = [0, 1, 2, 3];
    const fillMultiPass = (simObj, candList, maxPasses) => {
      const placedSet = new Set((simObj.kinhMach.manh || []).map((p) => p.item));
      for (let pass = 0; pass < (maxPasses || 4); pass++) {
        let placedAny = false;
        for (const id of candList) {
          if (placedSet.has(id)) continue;
          let placements = safe(() => validPl(simObj, ct, id, ROT), null);
          if (!Array.isArray(placements) || placements.length === 0) {
            placements = safe(() => validPl(simObj, ct, id), []) || [];
          }
          if (!placements.length) continue;
          let bestP = null;
          let bestS = scoreKm(callCalcKm(simObj));
          const isKeep = keepSet.has(id) || keepSet.has(idGoc(id));
          for (const p of placements) {
            simObj.kinhMach.manh.push(p);
            const km = callCalcKm(simObj);
            simObj.kinhMach.manh.pop();
            const pArr = getKmPiecesArr(km);
            if (!km || !pArr.every((m) => isKmPieceActive(m))) continue;
            if (!opt.allowClash && !isKeep && getKmClashCount(km) > 0) continue;
            const sc = scoreKm(km);
            if (isKeep) {
              if (!bestP || sc > bestS) { bestS = sc; bestP = p; }
            } else if (sc > bestS + 0.01) {
              bestS = sc; bestP = p;
            }
          }
          if (bestP) {
            simObj.kinhMach.manh.push(bestP);
            placedSet.add(id);
            placedAny = true;
          }
        }
        if (!placedAny) break;
      }
      return simObj;
    };

    // Chiến lược 1: Xếp mới hoàn toàn (đa lượt để nối mạch lan rộng ra toàn bảng)
    fillMultiPass(sim, topCands, 5);
    const km1 = callCalcKm(sim);
    const sc1 = scoreKm(km1);

    // Chiến lược 2: Giữ nền hiện tại (lọc bỏ món cấm/tà) rồi đắp thêm từ túi/kho
    const sim2 = deepClone(simBase);
    for (const p of sim2.kinhMach.manh || []) sim2.tuiDo[p.item] = Math.max(1, Number(sim2.tuiDo[p.item]) || 0);
    for (const id of storageMap.keys()) sim2.tuiDo[id] = Math.max(1, Number(sim2.tuiDo[id]) || 0);
    sim2.kinhMach.manh = (simBase.kinhMach.manh || []).filter((p) => {
      const base = idGoc(p.item);
      if (pinSet.has(p.item) || pinSet.has(base)) return true;
      if (banSet.has(p.item) || banSet.has(base)) return false;
      const it = ct.items.get(base);
      if (!opt.allowEvil && isEvilItem(base, it) && !keepSet.has(p.item) && !keepSet.has(base)) return false;
      return true;
    }).map((p) => ({ ...p }));
    fillMultiPass(sim2, topCands, 3);
    const km2 = callCalcKm(sim2);
    const sc2 = scoreKm(km2);

    // Đếm số món "Luôn giữ" (keepSet) thực tế được lắp ở mỗi chiến lược
    const countKept = (simObj) => {
      if (keepSet.size === 0) return 0;
      let cnt = 0;
      for (const p of (simObj.kinhMach.manh || [])) {
        if (keepSet.has(p.item) || keepSet.has(idGoc(p.item))) cnt++;
      }
      return cnt;
    };
    const kept1 = countKept(sim);
    const kept2 = countKept(sim2);

    // Ưu tiên tuyệt đối phương án lắp được nhiều món "Luôn giữ" hơn; bằng nhau mới so điểm tổng
    const pickSim2 = (kept2 > kept1) || (kept2 === kept1 && sc2 > sc1);
    const useSim = pickSim2 ? sim2 : sim;
    const afterKm = pickSim2 ? km2 : km1;
    const after = extractKmStatsFromGame(afterKm);
    const plan = useSim.kinhMach.manh.map((p) => ({ ...p }));

    const oldIds = new Set(curPieces.map((m) => idGoc(m.item)));
    const newIds = new Set(plan.map((m) => idGoc(m.item)));
    const addedNames = [...newIds].filter((id) => !oldIds.has(id)).map((id) => (ct.items.get(id) && ct.items.get(id).ten) || id);
    const removedIds = [...oldIds].filter((id) => !newIds.has(id));
    const removedNames = removedIds.map((id) => (ct.items.get(id) && ct.items.get(id).ten) || id);

    const needFromStorage = [];
    for (const p of plan) {
      const inHand = (Number(simBase.tuiDo[p.item]) || 0) > 0 || curPieces.some((x) => x.item === p.item);
      if (!inHand && storageMap.has(p.item)) {
        const info = storageMap.get(p.item);
        needFromStorage.push(`${(ct.items.get(idGoc(p.item))?.ten || p.item)} (${info.noi})`);
      }
    }

    const BG = C('character/bag');
    const bagCapFn = BG.bagCapacity || fn('character/tui_do', 'sucChua');
    const bagSlotsFn = BG.bagSlots || fn('character/tui_do', 'oTui');
    const countBagFn = BG.countInBag || fn('character/tui_do', 'soTrongTui');
    let bagShort = 0;
    if (typeof bagCapFn === 'function' && typeof bagSlotsFn === 'function') {
      const needSlots = removedIds.filter((id) => safe(() => (typeof countBagFn === 'function' ? countBagFn(simBase, id) : getOwnedQty(simBase, id)) <= 0, true)).length;
      const freeSlots = safe(() => bagCapFn(simBase, ct) - bagSlotsFn(simBase, ct).length, 99);
      bagShort = Math.max(0, needSlots - freeSlots);
    }

    return { bo, placements: plan, before, after, addedNames, removedNames, bagShort, needFromStorage };
  }

  function applyMeridianPlan(nv, ctx, plan, bo, isUndo) {
    const g = TT_REF && TT_REF.game;
    const L = C('character/meridianLoadout');
    const K = C('character/meridians');
    const checkPlace = K.placementProblem || fn('character/kinh_mach', 'kiemTraDat');
    const ct = ctx && ctx.content;
    if (!g || !nv) return false;

    const act0 = safe(() => L.activeLoadout(nv), 0) || 0;
    const curPieces = getLoadoutPieces(nv, ctx, bo);
    if (!isUndo) {
      KM_HISTORY.unshift({ bo, time: new Date().toLocaleTimeString('vi-VN'), manh: deepClone(curPieces) });
      if (KM_HISTORY.length > 3) KM_HISTORY.pop();
    }

    const fnRemove = typeof g.goManh === 'function' ? (i) => g.goManh(i) : (typeof g.removePiece === 'function' ? (i) => g.removePiece(i) : null);
    const fnPlace = typeof g.datManh === 'function' ? (p) => g.datManh(p) : (typeof g.placePiece === 'function' ? (p) => g.placePiece(p) : null);
    const fnMove = typeof g.doiManh === 'function' ? (i, p) => g.doiManh(i, p) : (typeof g.swapPiece === 'function' ? (i, p) => g.swapPiece(i, p) : null);

    if (fnRemove && fnPlace) {
      if (bo !== act0 && typeof g.switchLoadout === 'function') {
        const err = safe(() => g.switchLoadout(bo), 'err');
        if (typeof err === 'string') { showToast(`❌ Không đổi được sang Bộ ${bo + 1}: ${err}`); return false; }
      }
      const nvLive = () => TT_REF.state().run.nhanVat;
      const targetMap = new Map(plan.map((p) => [p.item, p]));
      const toRemove = (nvLive().kinhMach.manh || []).filter((p) => !targetMap.has(p.item)).map((p) => p.item);
      for (const id of toRemove) {
        const idx = nvLive().kinhMach.manh.findIndex((p) => p.item === id);
        if (idx >= 0) safe(() => fnRemove(idx));
      }
      for (const p of plan) {
        const idx = nvLive().kinhMach.manh.findIndex((x) => x.item === p.item);
        if (idx >= 0) {
          if (fnMove) safe(() => fnMove(idx, p));
        } else {
          if (!checkPlace || !safe(() => checkPlace(nvLive(), ct, p), 'x')) safe(() => fnPlace(p));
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
        cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: 0 4px 14px rgba(0,0,0,0.42);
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
      .kbvk-fit-tag { display: inline-block; padding: 1px 6px; border-radius: 999px; font-size: 10.5px; font-weight: 700; background: #052e16; color: #4ade80; border: 1px solid #22c55e; margin-left: 4px; }
      #kbvk-tooltip { position: fixed; z-index: 100005; display: none; pointer-events: none; width: 360px; max-width: 92vw; background: rgba(15, 23, 42, 0.98); color: #e2e8f0; border: 1px solid #38bdf8; border-radius: 11px; padding: 11px 13px; box-shadow: 0 16px 40px rgba(0,0,0,0.82); font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; font-size: 12px; }
      .kbvk-tt-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
      .kbvk-tt-img { border-radius: 8px; border: 1.5px solid #475569; background: #020617; object-fit: contain; flex-shrink: 0; }
      .kbvk-item-img { border-radius: 6px; border: 1px solid #334155; background: #0f172a; object-fit: contain; flex-shrink: 0; }
      .kbvk-tt-name { font-weight: 700; font-size: 14px; line-height: 1.25; }
      .kbvk-tt-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }
      .kbvk-tt-shape { display: grid; gap: 2px; background: #020617; padding: 4px; border-radius: 6px; border: 1px solid #334155; flex-shrink: 0; }
      .kbvk-tt-cell { width: 11px; height: 11px; border-radius: 2px; border: 1px solid #1e293b; background: transparent; }
      .kbvk-tt-stats { padding: 7px 9px; background: #020617; border-radius: 7px; border: 1px solid #1e293b; margin-bottom: 7px; line-height: 1.55; color: #cbd5e1; }
      .kbvk-tt-rec-out { display: flex; gap: 8px; align-items: center; padding: 4px 0; }
      .kbvk-tt-ing { font-size: 11.5px; color: #cbd5e1; padding-left: 4px; }
      .kbvk-tt-meta-row { display: flex; justify-content: space-between; font-size: 11.5px; color: #94a3b8; padding: 4px 2px 6px; border-top: 1px solid #1e293b; }
      .kbvk-tt-desc { font-size: 11.5px; color: #cbd5e1; font-style: italic; line-height: 1.5; border-top: 1px dashed #334155; padding-top: 6px; }
      .kbvk-chat-log { border: 1px solid #334155; border-radius: 8px; background: #020617; height: 265px; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 8px; }
      .kbvk-msg { padding: 7px 10px; border-radius: 8px; font-size: 12.5px; line-height: 1.45; max-width: 95%; }
      .kbvk-msg.user { align-self: flex-end; background: #0369a1; color: #fff; }
      .kbvk-msg.bot { align-self: flex-start; background: #1e293b; color: #e2e8f0; border: 1px solid #334155; width: 100%; }
      #kbvk-tt-backdrop { position: fixed; inset: 0; z-index: 100004; background: rgba(2, 6, 23, 0.55); }
      #kbvk-tooltip.touch-mode { pointer-events: auto; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(380px, 92vw); max-height: 82dvh; overflow-y: auto; padding-top: 14px; }
      .kbvk-tt-close { position: sticky; float: right; top: 0; margin: -6px -4px 4px 6px; background: #1e293b; color: #cbd5e1; border: 1px solid #475569; border-radius: 6px; padding: 2px 8px; font-size: 13px; cursor: pointer; z-index: 2; }
      @media (max-width: 680px) {
        #kbvk-modal { width: 98vw; max-height: 94dvh; border-radius: 10px; }
        .kbvk-header { padding: 9px 12px; }
        .kbvk-title { font-size: 13.5px; }
        .kbvk-tabs { flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; padding: 7px 10px 0; gap: 4px; }
        .kbvk-tabs::-webkit-scrollbar { display: none; }
        .kbvk-tab { flex: 0 0 auto; min-width: auto; white-space: nowrap; padding: 7px 11px; font-size: 12px; }
        .kbvk-body { padding: 10px 11px; gap: 8px; }
        .kbvk-label { min-width: auto; font-size: 11.5px; }
        .kbvk-chips { max-height: 76px; }
        .kbvk-chip { padding: 5px 10px; font-size: 11.5px; }
        .kbvk-item { flex-direction: column; align-items: stretch; gap: 6px; padding: 8px; }
        .kbvk-item-actions { flex-wrap: wrap; justify-content: flex-end; gap: 5px; }
        .kbvk-item-desc { max-width: 100%; white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
        .kbvk-add-one, .kbvk-qbtn, .kbvk-btn-del { padding: 6px 10px; font-size: 12px; }
        .kbvk-km-grid, .kbvk-grid { grid-template-columns: 1fr; }
        .kbvk-list { max-height: 36dvh; }
        .kbvk-footer { flex-direction: column; align-items: stretch; gap: 6px; padding: 9px 12px; }
        .kbvk-btn-primary { width: 100%; padding: 9px 12px; }
        .kbvk-banner { flex-direction: column; align-items: stretch; gap: 7px; }
      }
    `;
    document.head.appendChild(style);
  }

  function closeModal() {
    hideItemTooltip();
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
      { id: 'natal', label: '⚔ Bản Mệnh' },
      { id: 'kin_disciple', label: '👨‍👩‍👧 Gia Tộc' },
      { id: 'haven', label: '🏡 Động Phủ' },
      { id: 'sect', label: '🏯 Tông Môn' },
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
      ban.innerHTML = `<div><b>🔒 Tab này đang tạm khóa do gặp lỗi:</b> ${TAB_BROKEN[UI_STATE.tab]}<br>Các tab còn lại vẫn hoạt động bình thường.</div>`;
      const bRetry = document.createElement('button');
      bRetry.className = 'kbvk-add-one'; bRetry.textContent = 'Thử mở lại';
      bRetry.onclick = () => { delete TAB_BROKEN[UI_STATE.tab]; renderModal(); };
      ban.appendChild(bRetry);
      body.appendChild(ban);
    } else {
      try {
        if (UI_STATE.tab === 'kho_do') renderTabKhoDo(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'familiars') renderTabFamiliars(body, footer, ctx, nv, meta);
        else if (UI_STATE.tab === 'stats') renderTabStats(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'kinh_mach') renderTabKinhMach(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'natal') renderTabNatal(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'kin_disciple') renderTabKinDisciple(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'haven') renderTabHaven(body, footer, ctx, run, nv, meta);
        else if (UI_STATE.tab === 'sect') renderTabSect(body, footer, ctx, run, nv, meta);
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
  function renderTabKhoDo(body, footer, ctx, run, nv, meta) {
    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'all', label: '📦 Tất Cả Đồ' },
      { id: 'elem', label: '❄️ Lọc Hệ (Chặt)' },
      { id: 'chat', label: '💬 Hỏi Đáp Đồ' },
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
        c.onclick = () => { UI_STATE.allType = cat.id; UI_STATE.allSubType = 'all'; UI_STATE.allLimit = 100; renderModal(); };
        chips.appendChild(c);
      });
      rowCat.appendChild(chips);
      body.appendChild(rowCat);

      const subOpts = getSubCategoryOptions(ctx, UI_STATE.allType);
      if (subOpts.length > 0) {
        const rowSubCat = document.createElement('div');
        rowSubCat.className = 'kbvk-row';
        rowSubCat.innerHTML = '<div class="kbvk-label">Nhóm con:</div>';
        const subChips = document.createElement('div');
        subChips.className = 'kbvk-chips';
        subOpts.forEach((so) => {
          const sc = document.createElement('button');
          sc.className = 'kbvk-chip' + (UI_STATE.allSubType === so.id ? ' active' : '');
          sc.textContent = so.label;
          sc.onclick = () => { UI_STATE.allSubType = so.id; UI_STATE.allLimit = 100; renderModal(); };
          subChips.appendChild(sc);
        });
        rowSubCat.appendChild(subChips);
        body.appendChild(rowSubCat);
      }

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

      const selSort = document.createElement('select');
      selSort.className = 'kbvk-select';
      [
        { v: 'grade_desc', t: 'Sắp: Phẩm cao → thấp' },
        { v: 'fit', t: '✦ Phù hợp bản thân' },
        { v: 'grade_asc', t: 'Sắp: Phẩm thấp → cao' },
        { v: 'name_asc', t: 'Sắp: Tên A → Z' },
        { v: 'owned_desc', t: 'Sắp: Đang có nhiều' }
      ].forEach((s) => {
        const o = document.createElement('option');
        o.value = s.v; o.textContent = s.t;
        if (s.v === UI_STATE.allSort) o.selected = true;
        selSort.appendChild(o);
      });
      selSort.onchange = () => { UI_STATE.allSort = selSort.value; UI_STATE.allLimit = 100; refreshAllList(); };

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
        UI_STATE.allType = 'all'; UI_STATE.allSubType = 'all'; UI_STATE.allSort = 'grade_desc';
        UI_STATE.allGrade = 'all'; UI_STATE.allSearch = '';
        UI_STATE.allOwnedOnly = false; UI_STATE.allFavOnly = false; UI_STATE.allLimit = 100;
        renderModal();
      };
      rowTop.append(inpSearch, selGrade, selSort, btnOwnedOnly, btnFavOnly, btnReset);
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
            left.style.cssText = 'min-width:0;display:flex;align-items:center;gap:8px;cursor:help;';
            const thumb = createItemImgEl(entry.id, entry.it, 28, GRADE_COLORS[entry.pham] || '#334155');
            if (thumb) left.appendChild(thumb);
            const txtWrap = document.createElement('div');
            txtWrap.style.minWidth = '0';
            const gName = GRADE_NAMES[entry.pham] || ('Phẩm ' + entry.pham);
            const tName = TYPE_LABELS[entry.cat] || entry.cat;
            const curQty = getOwnedQty(nv, entry.id);
            const desc = getItemDesc(entry.it);
            const fitBadge = entry.fitRoot ? '<span class="kbvk-fit-tag">Hợp căn</span>' : '';
            txtWrap.innerHTML = `<div><b style="color:${GRADE_COLORS[entry.pham] || '#f1f5f9'}">${entry.ten}</b>${fitBadge} <span class="kbvk-item-meta">· ${tName} · P${entry.pham} ${gName} · hệ ${entry.elems.join('/')} · có: ${curQty}</span></div>`
              + (desc ? `<div class="kbvk-item-desc">${desc}</div>` : '');
            left.appendChild(txtWrap);
            bindItemTooltip(left, entry, nv, ctx);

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
      btnReset.onclick = () => { UI_STATE.itemElems = new Set(['all']); UI_STATE.minGrade = 1; UI_STATE.maxGrade = 8; UI_STATE.itemType = 'all'; UI_STATE.itemSearch = ''; UI_STATE.itemOwnedOnly = false; UI_STATE.itemFavOnly = false; UI_STATE.itemLimit = 120; renderModal(); };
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
          items.slice(0, UI_STATE.itemLimit).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            left.style.cssText = 'min-width:0;display:flex;align-items:center;gap:8px;cursor:help;';
            const thumb = createItemImgEl(entry.id, entry.it, 28, GRADE_COLORS[entry.pham] || '#334155');
            if (thumb) left.appendChild(thumb);
            const txtWrap = document.createElement('div');
            txtWrap.style.minWidth = '0';
            const gName = GRADE_NAMES[entry.pham] || ('Phẩm ' + entry.pham);
            const curQty = getOwnedQty(nv, entry.id);
            const desc = getItemDesc(entry.it);
            txtWrap.innerHTML = `<div><b style="color:${GRADE_COLORS[entry.pham] || '#f1f5f9'}">${entry.ten}</b> <span class="kbvk-item-meta">· P${entry.pham} ${gName} · hệ ${entry.elems.join('/')} · có: ${curQty}</span></div>`
              + (desc ? `<div class="kbvk-item-desc">${desc}</div>` : '');
            left.appendChild(txtWrap);
            bindItemTooltip(left, entry, nv, ctx);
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
          if (items.length > UI_STATE.itemLimit) {
            const moreBtn = document.createElement('button');
            moreBtn.className = 'kbvk-more-btn';
            moreBtn.textContent = `▾ Xem thêm 120 món (đang hiện ${UI_STATE.itemLimit}/${items.length})`;
            moreBtn.onclick = () => { UI_STATE.itemLimit += 120; refreshItemList(); };
            listBox.appendChild(moreBtn);
          }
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
      inpSearch.oninput = () => { UI_STATE.itemSearch = inpSearch.value; UI_STATE.itemLimit = 120; refreshItemList(); };
      body.appendChild(listBox);
      footer.append(countNote, btnAddAll);
      refreshItemList();
    } else if (UI_STATE.khoSub === 'chat') {
      const quickRow = document.createElement('div');
      quickRow.className = 'kbvk-row';
      [
        'Đan tặng đạo lữ con cái tăng nhiều tu vi',
        'Công pháp hợp linh căn của mình',
        'Đan tăng thọ nguyên',
        'Đồ tăng tốc độ bế quan',
        'Đồ tăng tỉ lệ đột phá'
      ].forEach((qText) => {
        const qb = document.createElement('button');
        qb.className = 'kbvk-chip';
        qb.textContent = qText;
        qb.onclick = () => sendChat(qText);
        quickRow.appendChild(qb);
      });
      body.appendChild(quickRow);

      const chatLog = document.createElement('div');
      chatLog.className = 'kbvk-chat-log';
      body.appendChild(chatLog);

      const rowInput = document.createElement('div');
      rowInput.className = 'kbvk-row';
      const inpChat = document.createElement('input');
      inpChat.type = 'text'; inpChat.className = 'kbvk-input'; inpChat.style.flex = '1';
      inpChat.placeholder = 'Hỏi tự nhiên: vd "đan tăng tu vi cho Phương Hoa", "pháp khí băng phẩm 6"...';
      const btnSend = document.createElement('button');
      btnSend.className = 'kbvk-btn-primary'; btnSend.textContent = 'Gửi';
      rowInput.append(inpChat, btnSend);
      body.appendChild(rowInput);

      function renderChatLog() {
        chatLog.innerHTML = '';
        if (UI_STATE.chatMessages.length === 0) {
          chatLog.innerHTML = '<div class="kbvk-msg bot">💬 <b>Trợ lý Kho Bảo (Offline 100%):</b> Hỏi mình về bất kỳ vật phẩm nào, hoặc bấm gợi ý phía trên. Mình đọc trực tiếp dữ liệu game và gắn sẵn nút <b>+ Thêm</b> cho bạn!</div>';
        } else {
          UI_STATE.chatMessages.forEach((m) => {
            const div = document.createElement('div');
            div.className = 'kbvk-msg ' + m.role;
            div.innerHTML = m.html;
            if (m.role === 'bot' && (!Array.isArray(m.items) || m.items.length === 0) && /tu vi/i.test(m.html || '')) {
              const fbDiv = document.createElement('div');
              fbDiv.className = 'kbvk-item-meta';
              fbDiv.style.marginTop = '4px';
              fbDiv.textContent = 'Không có đan dược nào vượt qua bộ lọc quà tặng/tu vi cho NPC này.';
              div.appendChild(fbDiv);
            }
            if (Array.isArray(m.items) && m.items.length > 0) {
              const ul = document.createElement('div');
              ul.style.marginTop = '6px';
              m.items.forEach((entry) => {
                const r = document.createElement('div');
                r.className = 'kbvk-item';
                r.style.padding = '4px 6px';
                const left = document.createElement('div');
                left.innerHTML = `<b style="color:${GRADE_COLORS[entry.pham] || '#f1f5f9'}">${entry.ten}</b> <span class="kbvk-item-meta">· ${entry.note}</span>`;
                bindItemTooltip(left, entry, nv, ctx);
                const btnAdd = document.createElement('button');
                btnAdd.className = 'kbvk-add-one'; btnAdd.textContent = '+ Thêm';
                btnAdd.onclick = () => { addSingleItem(nv, entry.id, 1, 'add', ''); showToast(`Đã thêm ${entry.ten} (×1)`); };
                r.append(left, btnAdd);
                ul.appendChild(r);
              });
              div.appendChild(ul);
            }
            chatLog.appendChild(div);
          });
        }
        chatLog.scrollTop = chatLog.scrollHeight;
      }

      function sendChat(text) {
        const q = String(text || '').trim();
        if (!q) return;
        UI_STATE.chatMessages.push({ role: 'user', html: q });
        const ans = answerItemChatQuery(q, ctx, run, nv);
        UI_STATE.chatMessages.push({ role: 'bot', html: ans.text, items: ans.items });
        if (UI_STATE.chatMessages.length > 20) UI_STATE.chatMessages = UI_STATE.chatMessages.slice(-20);
        inpChat.value = '';
        renderChatLog();
      }

      btnSend.onclick = () => sendChat(inpChat.value);
      inpChat.onkeydown = (e) => { if (e.key === 'Enter') sendChat(inpChat.value); };
      renderChatLog();

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = 'Trợ lý đọc trực tiếp ctx.content.items & npc_items · Không cần mạng hay API Key.';
      const chatActs = document.createElement('div');
      chatActs.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;';
      const btnClearDrugSelf = document.createElement('button');
      btnClearDrugSelf.className = 'kbvk-add-one';
      btnClearDrugSelf.textContent = `💊 Xóa kháng đan (${Object.keys((nv && nv.drugUses) || {}).length})`;
      btnClearDrugSelf.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Xóa kháng đan');
        nv.drugUses = {};
        showToast('💊 Đã xóa sạch kháng đan (dược kháng) cho nhân vật chính!');
        renderModal();
      };
      const btnClearChat = document.createElement('button');
      btnClearChat.className = 'kbvk-qbtn'; btnClearChat.textContent = '🗑 Xóa lịch sử chat';
      btnClearChat.onclick = () => { UI_STATE.chatMessages = []; renderChatLog(); };
      chatActs.append(btnClearDrugSelf, btnClearChat);
      footer.append(note, chatActs);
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
          fams.slice(0, UI_STATE.famLimit).forEach((entry) => {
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
          if (fams.length > UI_STATE.famLimit) {
            const moreBtn = document.createElement('button');
            moreBtn.className = 'kbvk-more-btn';
            moreBtn.textContent = `▾ Xem thêm 100 loài (đang hiện ${UI_STATE.famLimit}/${fams.length})`;
            moreBtn.onclick = () => { UI_STATE.famLimit += 100; refreshFamList(); };
            listBox.appendChild(moreBtn);
          }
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
      inpSearch.oninput = () => { UI_STATE.famSearch = inpSearch.value; UI_STATE.famLimit = 100; refreshFamList(); };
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
    btnSetAge.onclick = () => { saveUndoSnapshot(nv, meta, 'Đổi tuổi', run); const nextAge = Math.max(12, Number(inpAge.value) || 18); nv.tuoi = nextAge; if (run && typeof run.nam === 'number' && typeof nv.namSinh === 'number') nv.namSinh = Math.floor(run.nam - nextAge); showToast(`⏳ Tuổi = ${nv.tuoi}`); renderModal(); };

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
      saveUndoSnapshot(nv, meta, 'Xóa sẹo đột phá', run);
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
    secOpt.textContent = '🧠 Tự Xếp Kinh Mạch Chuẩn Game (computeMeridianEffects · Bộ 1–3 · 3 Mục Tiêu)';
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
          <thead><tr><th>7 Chỉ số gốc (computeMeridianEffects)</th><th>Trước</th><th>Sau khi xếp</th><th>Chênh lệch</th></tr></thead>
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


  // ==================== TAB 4.5: PHÁP BẢO BẢN MỆNH CHUYÊN SÂU (v3.5.0 · CHUẨN API GAME) ====================
  function getNatalApiModules() {
    const core = TT_REF && TT_REF.core;
    if (!core || typeof core !== 'object') return [];
    const out = [];
    Object.keys(core).forEach((k) => {
      if (/natal|ban_?menh|di_?van|rune|artifact|luyen_?bao|fire/i.test(k)) {
        out.push({ key: k, mod: core[k] });
      }
    });
    return out;
  }

  function getNatalRuneDefsMap(ctx, nv) {
    const map = new Map();
    const NR = C('character/natalRunes');
    const pushObj = (id, v) => {
      if (!id || typeof id !== 'string') return;
      if (!map.has(id)) map.set(id, (v && typeof v === 'object') ? v : { id, ten: id });
    };
    if (NR && typeof NR === 'object') {
      ['RUNES', 'RAW_RUNES'].forEach((k) => {
        const src = NR[k];
        if (Array.isArray(src)) {
          src.forEach((v) => { if (v && typeof v === 'object' && v.id) pushObj(v.id, v); });
        } else if (src && typeof src === 'object') {
          Object.entries(src).forEach(([id, v]) => pushObj(id, v));
        }
      });
    }
    if (nv && nv.natalRunes && typeof nv.natalRunes === 'object') {
      Object.keys(nv.natalRunes).forEach((id) => pushObj(id, { id, ten: id }));
    }
    if (nv && nv.natal && nv.natal.innate && nv.natal.innate.id) {
      pushObj(nv.natal.innate.id, { id: nv.natal.innate.id, ten: nv.natal.innate.id });
    }
    if (nv && nv.natal && Array.isArray(nv.natal.runes)) {
      nv.natal.runes.forEach((r) => {
        const rid = typeof r === 'string' ? r : (r && r.id);
        if (rid) pushObj(rid, { id: rid, ten: rid });
      });
    }
    return map;
  }

  function resolveInnateRuneForItem(ctx, itemId, itemObj) {
    const NR = C('character/natalRunes');
    const PNA = C('progress/natal_act');
    const baseId = idGoc(itemId);
    const tries = [];
    if (NR && typeof NR.innateRuneOf === 'function') {
      tries.push(() => NR.innateRuneOf(itemObj), () => NR.innateRuneOf(baseId, ctx && ctx.content), () => NR.innateRuneOf(ctx && ctx.content, itemObj), () => NR.innateRuneOf(itemObj, ctx && ctx.content));
    }
    if (PNA && typeof PNA.innateRuneOf === 'function') {
      tries.push(() => PNA.innateRuneOf(itemObj), () => PNA.innateRuneOf(ctx, itemObj), () => PNA.innateRuneOf(ctx, baseId));
    }
    if (NR && typeof NR.relicInnateRune === 'function') {
      tries.push(() => NR.relicInnateRune(itemObj), () => NR.relicInnateRune(baseId));
    }
    for (const t of tries) {
      const res = safe(t, null);
      if (typeof res === 'string' && res.trim()) {
        return { id: res.trim(), level: 1, mutant: false };
      }
      if (res && typeof res === 'object' && typeof res.id === 'string' && res.id.trim()) {
        return Object.assign({ level: 1, mutant: false }, res);
      }
    }
    // Fallback an toàn tuyệt đối: luôn trả về 1 object có .id hợp lệ từ RUNES để tránh crash i.innate.id
    const defs = getNatalRuneDefsMap(ctx, null);
    const firstId = defs.size > 0 ? defs.keys().next().value : 'pierce';
    return { id: firstId, level: 1, mutant: false };
  }

  function getNatalGradeBounds() {
    const BN = C('balance/natal');
    return {
      min: (BN && Number(BN.NATAL_MIN_GRADE)) || 2,
      maxBase: (BN && Number(BN.NATAL_MAX_BASE_GRADE)) || 6,
      max: (BN && Number(BN.NATAL_MAX_GRADE)) || 7
    };
  }

  function ensureValidNatalStructure(ctx, nv) {
    if (!nv || !nv.natal || typeof nv.natal !== 'object') return false;
    const nat = nv.natal;
    let fixed = false;
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const baseId = idGoc(nat.item || '');
    const it = baseId && itemsMap ? itemsMap.get(baseId) : null;
    const gb = getNatalGradeBounds();
    const rawPham = (it && Number(it.pham_cap ?? it.pham)) || gb.min;

    if (!nat.innate || typeof nat.innate !== 'object' || !nat.innate.id) {
      nat.innate = resolveInnateRuneForItem(ctx, nat.item || baseId, it);
      fixed = true;
    }
    if (typeof nat.innate.points !== 'number') { nat.innate.points = 0; fixed = true; }
    if (!Array.isArray(nat.runes)) { nat.runes = []; fixed = true; }
    if (typeof nat.exp !== 'number' || Number.isNaN(nat.exp)) { nat.exp = 0; fixed = true; }

    if (typeof nat.base !== 'number' || Number.isNaN(nat.base) || nat.base < gb.min || nat.base > gb.maxBase) {
      nat.base = Math.min(gb.maxBase, Math.max(gb.min, rawPham));
      fixed = true;
    }
    if (typeof nat.grade !== 'number' || Number.isNaN(nat.grade) || nat.grade < gb.min || nat.grade > gb.max) {
      nat.grade = Math.min(gb.max, Math.max(gb.min, Number(nat.grade) || rawPham));
      fixed = true;
    }
    return fixed;
  }

  function getNatalMaxRuneLevel() {
    const BN = C('balance/natal');
    return (BN && Number(BN.NATAL_RUNE_MAX_LEVEL)) || 4;
  }

  function getNatalMaxGrade() {
    const BN = C('balance/natal');
    return (BN && Number(BN.NATAL_MAX_GRADE)) || 7;
  }

  function getNatalRuneDisplay(ctx, id, def, lv, mutant) {
    const NR = C('character/natalRunes');
    const name = (def && (def.ten || def.name)) || id;
    const grp = def && def.group && NR && NR.RUNE_GROUP_NAME ? (NR.RUNE_GROUP_NAME[def.group] || def.group) : (def && def.group ? def.group : '');
    let desc = '';
    if (NR && typeof NR.describeRune === 'function') {
      desc = safe(() => NR.describeRune(id, lv || 1, !!mutant), '') || safe(() => NR.describeRune(def, lv || 1, !!mutant), '') || '';
      if (typeof desc !== 'string') desc = '';
    }
    if (!desc && def) desc = def.moTa || def.mo_ta || def.desc || def.description || '';
    return { name, grp, desc };
  }

  function getNatalStageLabel(ctx, nat) {
    const NS = C('character/natalStats');
    const BN = C('balance/natal');
    const exp = Number(nat && nat.exp) || 0;
    const tierExp = (BN && Array.isArray(BN.NATAL_TIER_EXP)) ? BN.NATAL_TIER_EXP : [0, 30, 90, 200];
    const tier = (NS && typeof NS.natalTier === 'function' ? safe(() => NS.natalTier(exp), null) : null);
    let tIdx = typeof tier === 'number' ? tier : 0;
    if (typeof tier !== 'number') {
      for (let i = tierExp.length - 1; i >= 0; i--) { if (exp >= tierExp[i]) { tIdx = i; break; } }
    }
    const names = ['Tầng 1 · Sơ Luyện', 'Tầng 2 · Tiểu Thành', 'Tầng 3 · Đại Thành', 'Viên Mãn'];
    const curFloor = Number(tierExp[Math.min(tIdx, tierExp.length - 1)]) || 0;
    const nextNeed = Number(tierExp[Math.min(tIdx + 1, tierExp.length - 1)]) || curFloor;
    const pct = nextNeed > curFloor ? Math.min(100, Math.max(0, Math.round(((exp - curFloor) / (nextNeed - curFloor)) * 100))) : 100;
    return { tier: tIdx + 1, label: names[tIdx] || ('Tầng ' + (tIdx + 1)), next: nextNeed, pct };
  }

  function getEquippedNatalRunes(nat) {
    if (!nat || typeof nat !== 'object') return [];
    const arr = Array.isArray(nat.runes) ? nat.runes : [];
    return arr.map((r) => (typeof r === 'string' ? r : (r && r.id))).filter(Boolean);
  }

  function buildNatalDiag(ctx, nv) {
    const lines = [
      `=== SOI API PHÁP BẢO BẢN MỆNH · v${MOD_VER} ===`,
      `nv.natal: ${safe(() => JSON.stringify(nv && nv.natal), 'null')}`,
      `nv.natalRunes (${Object.keys((nv && nv.natalRunes) || {}).length}): ${safe(() => JSON.stringify(nv && nv.natalRunes).slice(0, 900), '{}')}`,
      `nv.fire: ${safe(() => JSON.stringify(nv && nv.fire), 'null')} | fireToxin: ${nv ? nv.fireToxin : 'N/A'}`
    ];
    const mods = getNatalApiModules();
    lines.push(`--- Core modules khớp (${mods.length}) ---`);
    mods.forEach((m) => {
      lines.push(`core['${m.key}']: ${Object.keys(m.mod || {}).join(', ')}`);
    });
    const NR = C('character/natalRunes');
    if (NR && NR.RUNES) {
      const rKeys = Array.isArray(NR.RUNES) ? NR.RUNES.map((x) => x.id) : Object.keys(NR.RUNES);
      lines.push(`character/natalRunes.RUNES (${rKeys.length}): ${rKeys.slice(0, 20).join(', ')}`);
    }
    const CN = C('character/natal');
    const BN = C('balance/natal');
    if (BN) {
      lines.push(`--- balance/natal ---`);
      ['NATAL_MIN_GRADE', 'NATAL_MAX_BASE_GRADE', 'NATAL_MAX_GRADE', 'NATAL_GRADE_CAP', 'NATAL_TEMPER_YEARS', 'NATAL_TEMPER_PER_REALM', 'NATAL_TIER_EXP', 'NATAL_SLOTS_BY_TIER'].forEach((k) => {
        if (k in BN) lines.push(`${k}: ${safe(() => JSON.stringify(BN[k]), '?')}`);
      });
    }
    if (CN) {
      lines.push(`--- character/natal fns ---`);
      ['applyRefine', 'temperYears', 'temperBlock', 'applyTemper', 'ascendBlock', 'applyAscend', 'gradeIndex'].forEach((k) => {
        if (typeof CN[k] === 'function') lines.push(`• ${k}: ${String(CN[k]).slice(0, 450).replace(/\s+/g, ' ')}`);
      });
    }
    return lines.join('\n');
  }

  function renderTabNatal(body, footer, ctx, run, nv, meta) {
    ensureValidNatalStructure(ctx, nv);
    const itemsMap = ctx && ctx.content && ctx.content.items;
    const CN = C('character/natal');
    const NS = C('character/natalStats');
    const BN = C('balance/natal');
    const nat = nv.natal && typeof nv.natal === 'object' ? nv.natal : null;
    const natItemId = nat && nat.item ? nat.item : '';
    const natBaseId = idGoc(natItemId);
    const natItemObj = natBaseId && itemsMap ? itemsMap.get(natBaseId) : null;
    const natName = (natItemObj && natItemObj.ten) || natItemId || 'Chưa luyện hóa';
    const natGrade = nat ? (Number(nat.grade) || (natItemObj && Number(natItemObj.pham_cap ?? natItemObj.pham)) || 1) : 1;
    const natElems = natItemObj ? (getObjElements(natItemObj).length ? getObjElements(natItemObj) : ['vo_sac']) : [];
    const myRoots = (nv.linhCan && Array.isArray(nv.linhCan.he)) ? nv.linhCan.he : [];
    const isResonant = natElems.length > 0 && natElems.some((e) => myRoots.includes(e));
    const runeCount = nv.natalRunes && typeof nv.natalRunes === 'object' ? Object.keys(nv.natalRunes).length : 0;
    const equippedRunes = getEquippedNatalRunes(nat);
    const maxSlots = nat && NS && typeof NS.natalSlotCount === 'function' ? (safe(() => NS.natalSlotCount(nat), null) ?? ((BN && Number(BN.NATAL_MAX_SLOTS)) || 4)) : ((BN && Number(BN.NATAL_MAX_SLOTS)) || 4);
    const maxRuneLv = getNatalMaxRuneLevel();
    const maxGrade = getNatalMaxGrade();
    const runeDefs = getNatalRuneDefsMap(ctx, nv);

    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'overview', label: '⚔ Tổng Quan & Tế Luyện' },
      { id: 'pick', label: '🔄 Luyện / Đổi Phôi' },
      { id: 'runes', label: `✒ Dị Văn & Biến Dị (${runeCount})` },
      { id: 'fire', label: '🔥 Dị Hỏa & Ôn Dưỡng' },
      { id: 'diag', label: '🔍 Soi API' }
    ].forEach((s) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (UI_STATE.natalSub === s.id ? ' active' : '');
      b.textContent = s.label;
      b.onclick = () => { UI_STATE.natalSub = s.id; renderModal(); };
      rowSub.appendChild(b);
    });
    body.appendChild(rowSub);

    // ===== SUB-TAB 1: TỔNG QUAN & TẾ LUYỆN =====
    if (UI_STATE.natalSub === 'overview') {
      if (!nat || !natItemId) {
        const ban = document.createElement('div');
        ban.className = 'kbvk-banner warn';
        ban.innerHTML = '<div><b>⚔ Nhân vật chưa có Pháp Bảo Bản Mệnh.</b><br>Chuyển sang mục <b>🔄 Luyện / Đổi Phôi</b> để chọn phôi Pháp khí/Pháp bảo và khởi tạo chuẩn cấu trúc game (có đủ Dị văn Thiên phú <code>innate</code>).</div>';
        const btnGoPick = document.createElement('button');
        btnGoPick.className = 'kbvk-add-one'; btnGoPick.textContent = '🔄 Chọn phôi ngay';
        btnGoPick.onclick = () => { UI_STATE.natalSub = 'pick'; renderModal(); };
        ban.appendChild(btnGoPick);
        body.appendChild(ban);
        footer.innerHTML = '<div class="kbvk-note">Hỗ trợ khởi tạo chuẩn API character/natal, thăng phẩm, tế luyện, biến dị Dị văn và chữa chấn tổn.</div>';
        return;
      }

      const expVal = Math.round(Number(nat.exp) || 0);
      const stg = getNatalStageLabel(ctx, nat);
      const isDmg = (NS && typeof NS.isNatalDamaged === 'function' ? !!safe(() => NS.isNatalDamaged(nat, run && run.nam), false) : false)
        || !!(nat.damaged || (Number(nat.damagedUntil) || 0) > (Number(run && run.nam) || 0));
      const isTop = natItemId.includes('~top');
      const gColor = GRADE_COLORS[Math.min(8, Math.max(1, natGrade))] || '#7dd3fc';
      const wornYrs = (nv.kinhMach && nv.kinhMach.wornYears && Number(nv.kinhMach.wornYears[natBaseId])) || 0;
      const isMastered = !!(nv.kinhMach && Array.isArray(nv.kinhMach.daLinhNgo) && nv.kinhMach.daLinhNgo.includes(natBaseId));
      const innId = nat.innate && nat.innate.id;
      const innDef = innId ? runeDefs.get(innId) : null;
      const innDisp = innId ? getNatalRuneDisplay(ctx, innId, innDef, (nat.innate && nat.innate.level) || 1, !!(nat.innate && nat.innate.mutant)) : { name: 'Chưa rõ', desc: '' };

      const hero = document.createElement('div');
      hero.className = 'kbvk-card';
      hero.style.borderColor = isDmg ? '#f87171' : gColor;
      const heroTop = document.createElement('div');
      heroTop.style.cssText = 'display:flex;align-items:center;gap:10px;cursor:help;';
      const thumb = createItemImgEl(natItemId, natItemObj, 48, gColor);
      if (thumb) heroTop.appendChild(thumb);
      const infoDiv = document.createElement('div');
      infoDiv.style.flex = '1';
      infoDiv.innerHTML = `
        <div style="font-size:14.5px;font-weight:700;color:${gColor}">${natName} ${isTop ? '<span class="kbvk-fit-tag">Thượng phẩm ~top</span>' : ''}${isResonant ? '<span class="kbvk-fit-tag">☯ Cộng hưởng Linh căn</span>' : ''}</div>
        <div class="kbvk-item-meta">Phẩm Bản Mệnh: <b style="color:${gColor}">P${natGrade} ${GRADE_NAMES[natGrade] || ''}</b> · Hệ: <b>${natElems.join('/') || 'Vô sắc'}</b> · Lĩnh ngộ: <b>${isMastered ? '100% ✓' : Math.round(wornYrs) + ' năm'}</b></div>
        <div class="kbvk-item-meta" style="margin-top:2px;">Thiên phú phôi: <b style="color:#c084fc">${innDisp.name}${nat.innate && nat.innate.mutant ? ' ✨Biến dị' : ''}</b> · Trạng thái: ${isDmg ? '<b style="color:#f87171">⚠ Chấn tổn</b>' : '<b style="color:#4ade80">✦ Hoàn hảo</b>'}</div>`;
      heroTop.appendChild(infoDiv);
      if (natItemObj) {
        bindItemTooltip(heroTop, { id: natItemId, it: natItemObj, ten: natName, pham: natGrade, elems: natElems, cat: getItemCategory(natBaseId, natItemObj) }, nv, ctx);
      }
      hero.appendChild(heroTop);

      const progWrap = document.createElement('div');
      progWrap.style.cssText = 'margin-top:6px;';
      progWrap.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#cbd5e1;margin-bottom:3px;">
          <span>💖 Bậc ôn dưỡng: <b style="color:#7dd3fc">${stg.label} (Tầng ${stg.tier})</b></span>
          <span><b>${fmtNumVi(expVal)}</b> / ${fmtNumVi(stg.next)} Tâm huyết (${stg.pct}%)</span>
        </div>
        <div style="height:7px;background:#0f172a;border:1px solid #334155;border-radius:999px;overflow:hidden;">
          <div style="height:100%;width:${Math.max(4, Math.min(100, stg.pct))}%;background:linear-gradient(90deg,#0284c7,#38bdf8,#4ade80);"></div>
        </div>`;
      hero.appendChild(progWrap);
      body.appendChild(hero);

      const pills = document.createElement('div');
      pills.className = 'kbvk-km-pills';
      pills.innerHTML = `
        <div class="kbvk-km-pill"><span>⚔ Phẩm Bản Mệnh</span><b>P${natGrade} / P${maxGrade}</b></div>
        <div class="kbvk-km-pill"><span>✒ Khe Dị Văn</span><b>${equippedRunes.length} / ${maxSlots} khe</b></div>
        <div class="kbvk-km-pill"><span>🔥 Dị Hỏa</span><b>${(nv.fire && nv.fire.id) ? ('Bậc ' + (nv.fire.tier || 1) + (nv.fire.refined ? ' ✓' : '')) : 'Chưa có'}</b></div>`;
      body.appendChild(pills);

      // Tế luyện Tâm huyết & Thăng Phẩm
      const secExp = document.createElement('div');
      secExp.className = 'kbvk-sec-title';
      secExp.textContent = '💖 Tế Luyện Tâm Huyết, Thăng Phẩm & Thiên Phú Phôi';
      body.appendChild(secExp);

      const rowExp = document.createElement('div');
      rowExp.className = 'kbvk-row';
      const inpExp = document.createElement('input');
      inpExp.type = 'number'; inpExp.min = '0'; inpExp.max = '999999';
      inpExp.className = 'kbvk-input'; inpExp.style.width = '98px';
      inpExp.value = expVal;

      const btnSetExp = document.createElement('button');
      btnSetExp.className = 'kbvk-add-one'; btnSetExp.textContent = 'Ghi EXP';
      btnSetExp.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Chỉnh Tâm huyết Bản Mệnh');
        nat.exp = Math.max(0, Number(inpExp.value) || 0);
        showToast(`💖 Tâm huyết Bản Mệnh = ${nat.exp}`);
        renderModal();
      };

      const btnAscend = document.createElement('button');
      btnAscend.className = 'kbvk-add-one';
      btnAscend.style.background = '#7c3aed';
      btnAscend.textContent = natGrade >= maxGrade ? `✓ Max P${maxGrade}` : `⬆ Thăng Phẩm (+1 → P${natGrade + 1})`;
      btnAscend.disabled = natGrade >= maxGrade;
      btnAscend.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Thăng phẩm Bản Mệnh');
        nat.grade = Math.min(maxGrade, natGrade + 1);
        showToast(`⬆ Đã thăng Pháp Bảo Bản Mệnh lên P${nat.grade} (${GRADE_NAMES[nat.grade] || ''})!`);
        renderModal();
      };

      const btnMutInnate = document.createElement('button');
      btnMutInnate.className = 'kbvk-qbtn';
      btnMutInnate.textContent = (nat.innate && nat.innate.mutant) ? '✓ Thiên phú đã Biến dị' : '✨ Biến dị Thiên phú phôi';
      btnMutInnate.disabled = !!(nat.innate && nat.innate.mutant);
      btnMutInnate.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Biến dị Thiên phú phôi');
        nat.innate.mutant = true;
        nat.innate.level = maxRuneLv;
        showToast(`✨ Thiên phú ${innDisp.name} đã đạt Biến dị + Bậc ${maxRuneLv}!`);
        renderModal();
      };

      [{ v: 30, t: 'Tầng 2 (30)' }, { v: 90, t: 'Tầng 3 (90)' }, { v: 200, t: 'Viên mãn (200)' }].forEach((m) => {
        const qb = document.createElement('button');
        qb.className = 'kbvk-qbtn'; qb.textContent = m.t;
        qb.onclick = () => {
          saveUndoSnapshot(nv, meta, `Đặt Tâm huyết ${m.v}`);
          nat.exp = Math.max(m.v, Number(nat.exp) || 0);
          showToast(`⬆ Tâm huyết Bản Mệnh = ${nat.exp}!`);
          renderModal();
        };
        rowExp.appendChild(qb);
      });
      rowExp.prepend(inpExp, btnSetExp, btnAscend, btnMutInnate);
      body.appendChild(rowExp);

      // Tu bổ & Đồng bộ
      const secAct = document.createElement('div');
      secAct.className = 'kbvk-sec-title';
      secAct.textContent = '🛠 Tu Bổ, Lĩnh Ngộ & Tháo Lắp';
      body.appendChild(secAct);

      const rowAct = document.createElement('div');
      rowAct.className = 'kbvk-row';

      const btnHeal = document.createElement('button');
      btnHeal.className = 'kbvk-add-one'; btnHeal.textContent = '🛠 Chữa Chấn Tổn';
      btnHeal.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Chữa chấn tổn Bản Mệnh');
        if (CN && typeof CN.mendNatal === 'function') safe(() => CN.mendNatal(nv));
        nat.damaged = false; nat.damagedUntil = 0;
        showToast('🛠 Đã chữa lành hoàn toàn chấn tổn Pháp bảo bản mệnh!');
        renderModal();
      };

      const btnMasterNat = document.createElement('button');
      btnMasterNat.className = 'kbvk-qbtn'; btnMasterNat.textContent = '📖 Lĩnh Ngộ 100% (200 năm)';
      btnMasterNat.onclick = () => {
        if (!nv.kinhMach) return;
        saveUndoSnapshot(nv, meta, 'Lĩnh ngộ 100% Bản Mệnh');
        if (!Array.isArray(nv.kinhMach.daLinhNgo)) nv.kinhMach.daLinhNgo = [];
        if (!nv.kinhMach.wornYears) nv.kinhMach.wornYears = {};
        if (!nv.kinhMach.daLinhNgo.includes(natBaseId)) nv.kinhMach.daLinhNgo.push(natBaseId);
        nv.kinhMach.wornYears[natBaseId] = Math.max(200, Number(nv.kinhMach.wornYears[natBaseId]) || 0);
        showToast(`📖 Đã lĩnh ngộ 100% cho ${natName}!`);
        renderModal();
      };

      const btnDetach = document.createElement('button');
      btnDetach.className = 'kbvk-btn-del'; btnDetach.textContent = '↩ Tháo về Túi';
      btnDetach.onclick = () => {
        if (!confirm(`Tháo ${natName} khỏi ô Bản mệnh và trả về Túi đồ?`)) return;
        saveUndoSnapshot(nv, meta, `Tháo Bản Mệnh ${natName}`);
        nv.tuiDo[natItemId] = (Number(nv.tuiDo[natItemId]) || 0) + 1;
        delete nv.natal;
        showToast(`↩ Đã tháo ${natName} trả về Túi đồ!`);
        renderModal();
      };

      const btnResetTemper = document.createElement('button');
      btnResetTemper.className = 'kbvk-qbtn'; btnResetTemper.textContent = '♻ Reset lượt Huyết luyện';
      btnResetTemper.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Reset lượt Huyết luyện');
        nv.natalTemper = {};
        showToast('♻ Đã reset số lần Huyết luyện ở mọi cảnh giới về 0!');
        renderModal();
      };
      rowAct.append(btnHeal, btnResetTemper, btnMasterNat, btnDetach);
      body.appendChild(rowAct);

      const btnMaxAllNat = document.createElement('button');
      btnMaxAllNat.className = 'kbvk-btn-primary';
      btnMaxAllNat.textContent = '⚡ Max Toàn Diện Bản Mệnh';
      btnMaxAllNat.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Max toàn diện Bản Mệnh');
        nat.damaged = false; nat.damagedUntil = 0;
        nat.grade = Math.max(maxGrade, Number(nat.grade) || 1);
        nat.exp = Math.max(500, Number(nat.exp) || 0);
        if (nat.innate) { nat.innate.mutant = true; nat.innate.level = maxRuneLv; }
        if (nv.kinhMach) {
          if (!Array.isArray(nv.kinhMach.daLinhNgo)) nv.kinhMach.daLinhNgo = [];
          if (!nv.kinhMach.wornYears) nv.kinhMach.wornYears = {};
          if (!nv.kinhMach.daLinhNgo.includes(natBaseId)) nv.kinhMach.daLinhNgo.push(natBaseId);
          nv.kinhMach.wornYears[natBaseId] = Math.max(200, Number(nv.kinhMach.wornYears[natBaseId]) || 0);
        }
        if (nv.natalRunes && typeof nv.natalRunes === 'object') {
          Object.keys(nv.natalRunes).forEach((k) => {
            if (nv.natalRunes[k] && typeof nv.natalRunes[k] === 'object') {
              nv.natalRunes[k].level = maxRuneLv;
              nv.natalRunes[k].mutant = true;
            }
          });
        }
        showToast(`⚡ Đã Max P${nat.grade}, EXP 500, Biến dị Thiên phú, Lĩnh ngộ 100% & Max toàn bộ Dị văn!`);
        renderModal();
      };

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = 'Đọc trực tiếp API character/natal, character/natalStats & balance/natal.';
      footer.append(note, btnMaxAllNat);
      return;
    }

    // ===== SUB-TAB 2: LUYỆN / ĐỔI PHÔI PHÁP BẢO BẢN MỆNH =====
    if (UI_STATE.natalSub === 'pick') {
      const rowSrc = document.createElement('div');
      rowSrc.className = 'kbvk-row';
      [
        { id: 'bag', label: '🎒 Từ Túi đồ' },
        { id: 'all', label: '📦 Toàn kho game' }
      ].forEach((m) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.natalPickSource === m.id ? ' active' : '');
        b.textContent = m.label;
        b.onclick = () => { UI_STATE.natalPickSource = m.id; renderModal(); };
        rowSrc.appendChild(b);
      });

      const bKeep = document.createElement('button');
      bKeep.className = 'kbvk-chip' + (UI_STATE.natalKeepProgress ? ' active' : '');
      bKeep.textContent = '💾 Giữ EXP & Dị văn cũ';
      bKeep.onclick = () => { UI_STATE.natalKeepProgress = !UI_STATE.natalKeepProgress; renderModal(); };

      const bTop = document.createElement('button');
      bTop.className = 'kbvk-chip' + (UI_STATE.natalAutoTop ? ' active' : '');
      bTop.textContent = '✨ Kèm đuôi ~top';
      bTop.onclick = () => { UI_STATE.natalAutoTop = !UI_STATE.natalAutoTop; renderModal(); };

      rowSrc.append(bKeep, bTop);
      body.appendChild(rowSrc);

      const rowFlt = document.createElement('div');
      rowFlt.className = 'kbvk-row';
      const selEl = document.createElement('select');
      selEl.className = 'kbvk-select';
      [{ id: 'all', label: 'Tất cả hệ' }, { id: 'fit_root', label: '☯ Hợp Linh căn' }, ...ELEMENTS.filter((e) => e.id !== 'all')].forEach((e) => {
        const o = document.createElement('option');
        o.value = e.id; o.textContent = e.label;
        if (e.id === UI_STATE.natalPickElem) o.selected = true;
        selEl.appendChild(o);
      });
      selEl.onchange = () => { UI_STATE.natalPickElem = selEl.value; refreshPickList(); };

      const selGr = document.createElement('select');
      selGr.className = 'kbvk-select';
      [{ v: 1, t: 'Từ P1' }, { v: 4, t: 'Từ P4 Địa' }, { v: 5, t: 'Từ P5 Thiên' }, { v: 6, t: 'Từ P6 Tiên' }, { v: 7, t: 'Từ P7 Thần' }].forEach((g) => {
        const o = document.createElement('option');
        o.value = g.v; o.textContent = g.t;
        if (g.v === UI_STATE.natalPickMinGrade) o.selected = true;
        selGr.appendChild(o);
      });
      selGr.onchange = () => { UI_STATE.natalPickMinGrade = Number(selGr.value); refreshPickList(); };

      const inpP = document.createElement('input');
      inpP.type = 'text'; inpP.className = 'kbvk-input'; inpP.style.flex = '1';
      inpP.placeholder = 'Tìm tên pháp khí / pháp bảo...';
      inpP.value = UI_STATE.natalPickSearch;
      rowFlt.append(selEl, selGr, inpP);
      body.appendChild(rowFlt);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '285px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';

      function refreshPickList() {
        listBox.innerHTML = '';
        const list = [];
        const pushEntry = (rawId, it) => {
          if (!it || it.loai !== 'phap_khi') return;
          const pham = Number(it.pham_cap ?? it.pham) || 1;
          if (pham < UI_STATE.natalPickMinGrade) return;
          const elems = getObjElements(it).length ? getObjElements(it) : ['vo_sac'];
          const fitRoot = myRoots.length > 0 && elems.some((e) => myRoots.includes(e));
          if (UI_STATE.natalPickElem === 'fit_root' && !fitRoot) return;
          if (UI_STATE.natalPickElem !== 'all' && UI_STATE.natalPickElem !== 'fit_root' && !elems.includes(UI_STATE.natalPickElem)) return;
          const ten = String(it.ten || rawId);
          if (!matchSearch(UI_STATE.natalPickSearch, ten, rawId, getItemDesc(it))) return;
          const inn = resolveInnateRuneForItem(ctx, rawId, it);
          const innDef = runeDefs.get(inn.id);
          const innName = (innDef && (innDef.ten || innDef.name)) || inn.id;
          const powerScore = pham * 25 + (Number(it.linh_luc) || 0) + (it.chieu ? 40 : 0) + (fitRoot ? 100 : 0);
          list.push({ id: rawId, it, ten, pham, elems, fitRoot, inn, innName, powerScore });
        };

        if (UI_STATE.natalPickSource === 'bag') {
          Object.keys(nv.tuiDo || {}).forEach((k) => {
            if ((Number(nv.tuiDo[k]) || 0) <= 0) return;
            pushEntry(k, itemsMap && itemsMap.get(idGoc(k)));
          });
        } else if (itemsMap) {
          itemsMap.forEach((it, id) => pushEntry(id, it));
        }

        list.sort((a, b) => (b.powerScore - a.powerScore) || (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
        if (list.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy Pháp khí / Pháp bảo nào khớp bộ lọc.</div>';
        } else {
          list.slice(0, 90).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            left.style.cssText = 'min-width:0;display:flex;align-items:center;gap:8px;cursor:help;';
            const thumb = createItemImgEl(entry.id, entry.it, 28, GRADE_COLORS[entry.pham] || '#334155');
            if (thumb) left.appendChild(thumb);
            const tw = document.createElement('div');
            const isCur = idGoc(entry.id) === natBaseId;
            tw.innerHTML = `<div><b style="color:${GRADE_COLORS[entry.pham] || '#f1f5f9'}">${entry.ten}</b>${entry.fitRoot ? ' <span class="kbvk-fit-tag">☯ Hợp căn</span>' : ''}${isCur ? ' <span class="kbvk-fit-tag" style="background:#0369a1;color:#fff;border-color:#38bdf8;">Đang dùng</span>' : ''} <span class="kbvk-item-meta">· P${entry.pham} · hệ ${entry.elems.join('/')}</span></div>`
              + `<div class="kbvk-item-desc">✨ Thiên phú phôi: <b style="color:#c084fc">${entry.innName}</b></div>`;
            left.appendChild(tw);
            bindItemTooltip(left, { id: entry.id, it: entry.it, ten: entry.ten, pham: entry.pham, elems: entry.elems, cat: 'phap_khi' }, nv, ctx);

            const btnPick = document.createElement('button');
            btnPick.className = 'kbvk-add-one'; btnPick.textContent = isCur ? '✓ Đang luyện' : '⚔ Luyện Bản Mệnh';
            btnPick.disabled = isCur;
            btnPick.onclick = () => {
              saveUndoSnapshot(nv, meta, `Luyện Bản Mệnh: ${entry.ten}`);
              const gb = getNatalGradeBounds();
              const base = idGoc(entry.id);
              const finalId = UI_STATE.natalAutoTop ? (base + '~top') : base;
              const clampedBase = Math.min(gb.maxBase, Math.max(gb.min, entry.pham));
              const clampedGrade = Math.min(gb.max, Math.max(gb.min, (nv.natal && UI_STATE.natalKeepProgress) ? Math.max(entry.pham, Number(nv.natal.grade) || entry.pham) : entry.pham));
              const prevExp = (nv.natal && UI_STATE.natalKeepProgress) ? (Number(nv.natal.exp) || 0) : 0;
              const prevRunes = (nv.natal && UI_STATE.natalKeepProgress && Array.isArray(nv.natal.runes)) ? nv.natal.runes.slice() : [];
              nv.natal = {
                item: finalId,
                base: clampedBase,
                grade: clampedGrade,
                exp: prevExp,
                innate: { id: entry.inn.id, level: 0, points: 0, mutant: false },
                runes: prevRunes,
                damaged: false,
                damagedUntil: 0
              };
              showToast(`⚔ Đã luyện hóa ${entry.ten} (P${clampedGrade} · Thiên phú: ${entry.innName}) làm Pháp Bảo Bản Mệnh!`);
              UI_STATE.natalSub = 'overview';
              renderModal();
            };
            row.append(left, btnPick);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Tìm thấy ${list.length} Pháp khí/Bảo · Tự động gán đúng Thiên phú phôi (innate) chuẩn game, không lỗi render.`;
      }
      inpP.oninput = () => { UI_STATE.natalPickSearch = inpP.value; refreshPickList(); };
      body.appendChild(listBox);
      footer.append(note);
      refreshPickList();
      return;
    }

    // ===== SUB-TAB 3: DỊ VĂN, BIẾN DỊ & KHẮC ẤN =====
    if (UI_STATE.natalSub === 'runes') {
      if (!nv.natalRunes || typeof nv.natalRunes !== 'object') nv.natalRunes = {};

      const rowRF = document.createElement('div');
      rowRF.className = 'kbvk-row';
      [
        { id: 'all', label: `Tất cả (${runeDefs.size})` },
        { id: 'owned', label: `✦ Đã ngộ (${Object.keys(nv.natalRunes).length})` },
        { id: 'equipped', label: `📌 Đang khắc (${equippedRunes.length}/${maxSlots})` },
        { id: 'mutant', label: '✨ Biến dị' },
        { id: 'unowned', label: '🔒 Chưa ngộ' }
      ].forEach((f) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.natalRuneFilter === f.id ? ' active' : '');
        b.textContent = f.label;
        b.onclick = () => { UI_STATE.natalRuneFilter = f.id; renderModal(); };
        rowRF.appendChild(b);
      });
      body.appendChild(rowRF);

      const rowR = document.createElement('div');
      rowR.className = 'kbvk-row';
      const inpRS = document.createElement('input');
      inpRS.type = 'text'; inpRS.className = 'kbvk-input'; inpRS.style.flex = '1';
      inpRS.placeholder = 'Tìm tên, nhóm, mô tả hoặc ID Dị văn...';
      inpRS.value = UI_STATE.natalRuneSearch;
      rowR.appendChild(inpRS);
      body.appendChild(rowR);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '265px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';
      const btnGroup = document.createElement('div');
      btnGroup.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

      function refreshRunes() {
        listBox.innerHTML = '';
        const eqSet = new Set(getEquippedNatalRunes(nv.natal));
        const arr = [];
        runeDefs.forEach((def, id) => {
          const ownedObj = nv.natalRunes && nv.natalRunes[id];
          const owned = !!ownedObj;
          const lv = owned && typeof ownedObj === 'object' ? (Number(ownedObj.level) || 1) : (owned ? 1 : 0);
          const isMut = !!(owned && typeof ownedObj === 'object' && ownedObj.mutant);
          const isEq = eqSet.has(id);
          if (UI_STATE.natalRuneFilter === 'owned' && !owned) return;
          if (UI_STATE.natalRuneFilter === 'unowned' && owned) return;
          if (UI_STATE.natalRuneFilter === 'equipped' && !isEq) return;
          if (UI_STATE.natalRuneFilter === 'mutant' && !isMut) return;
          const disp = getNatalRuneDisplay(ctx, id, def, lv || 1, isMut);
          if (!matchSearch(UI_STATE.natalRuneSearch, disp.name, id, disp.grp, disp.desc)) return;
          arr.push({ id, def, disp, owned, isEq, isMut, lv });
        });
        arr.sort((a, b) => (b.isEq - a.isEq) || (b.isMut - a.isMut) || (b.owned - a.owned) || (b.lv - a.lv) || a.disp.name.localeCompare(b.disp.name, 'vi'));

        if (arr.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có Dị văn nào khớp bộ lọc.</div>';
        } else {
          arr.forEach((r) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${r.disp.name}</b> ${r.disp.grp ? `<span class="kbvk-item-meta">[${r.disp.grp}]</span>` : ''} ${r.owned ? `<span class="kbvk-fit-tag">Bậc ${r.lv}/${maxRuneLv}</span>` : '<span class="kbvk-item-meta">[Chưa ngộ]</span>'}${r.isMut ? ' <span class="kbvk-fit-tag" style="background:#581c87;color:#e9d5ff;border-color:#c084fc;">✨ Biến dị</span>' : ''}${r.isEq ? ' <span class="kbvk-fit-tag" style="background:#0369a1;color:#fff;border-color:#38bdf8;">📌 Đang khắc</span>' : ''}</div>`
              + (r.disp.desc ? `<div class="kbvk-item-desc">${r.disp.desc}</div>` : '');

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            if (!r.owned) {
              const bLearn = document.createElement('button');
              bLearn.className = 'kbvk-add-one'; bLearn.textContent = `+ Ngộ B${maxRuneLv}`;
              bLearn.onclick = () => {
                saveUndoSnapshot(nv, meta, `Ngộ Dị văn ${r.disp.name}`);
                nv.natalRunes[r.id] = { level: maxRuneLv, points: 999, mutant: true };
                showToast(`✒ Đã lĩnh ngộ Dị văn ${r.disp.name} (Bậc ${maxRuneLv} · Biến dị)!`);
                refreshRunes();
              };
              acts.appendChild(bLearn);
            } else {
              const bUp = document.createElement('button');
              bUp.className = 'kbvk-qbtn'; bUp.textContent = r.lv >= maxRuneLv ? `✓ B${maxRuneLv}` : '⬆ +1';
              bUp.disabled = r.lv >= maxRuneLv;
              bUp.onclick = () => {
                if (typeof nv.natalRunes[r.id] !== 'object' || !nv.natalRunes[r.id]) nv.natalRunes[r.id] = { level: 1, points: 0, mutant: false };
                nv.natalRunes[r.id].level = Math.min(maxRuneLv, r.lv + 1);
                showToast(`✒ ${r.disp.name} lên Bậc ${nv.natalRunes[r.id].level}!`);
                refreshRunes();
              };

              const bMut = document.createElement('button');
              bMut.className = 'kbvk-qbtn'; bMut.textContent = r.isMut ? '✨ Đã dị' : '✨ Biến dị';
              bMut.onclick = () => {
                if (typeof nv.natalRunes[r.id] !== 'object' || !nv.natalRunes[r.id]) nv.natalRunes[r.id] = { level: 1, points: 0, mutant: false };
                nv.natalRunes[r.id].mutant = !r.isMut;
                showToast(`✨ ${r.disp.name}: ${nv.natalRunes[r.id].mutant ? 'Đã kích hoạt Biến dị!' : 'Đã tắt Biến dị.'}`);
                refreshRunes();
              };
              acts.append(bUp, bMut);

              if (nv.natal && nv.natal.item) {
                const bEq = document.createElement('button');
                bEq.className = r.isEq ? 'kbvk-btn-del' : 'kbvk-add-one';
                bEq.textContent = r.isEq ? 'Gỡ khắc' : '📌 Khắc';
                bEq.onclick = () => {
                  saveUndoSnapshot(nv, meta, `${r.isEq ? 'Gỡ' : 'Khắc'} Dị văn ${r.disp.name}`);
                  if (!Array.isArray(nv.natal.runes)) nv.natal.runes = [];
                  if (r.isEq) {
                    const idx = nv.natal.runes.indexOf(r.id);
                    if (idx >= 0) nv.natal.runes.splice(idx, 1);
                    showToast(`Đã gỡ ${r.disp.name} khỏi Pháp bảo.`);
                  } else {
                    if (nv.natal.runes.length >= maxSlots) {
                      showToast(`⚠ Pháp bảo đã đầy ${maxSlots}/${maxSlots} khe Dị văn! Hãy gỡ bớt trước.`);
                      return;
                    }
                    nv.natal.runes.push(r.id);
                    showToast(`📌 Đã khắc ${r.disp.name} lên Pháp bảo bản mệnh!`);
                  }
                  refreshRunes();
                };
                acts.appendChild(bEq);
              }
            }
            row.append(left, acts);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Đã ngộ ${Object.keys(nv.natalRunes).length}/${runeDefs.size} Dị văn · Đang khắc: ${eqSet.size}/${maxSlots} khe.`;
      }

      const btnMaxOwned = document.createElement('button');
      btnMaxOwned.className = 'kbvk-qbtn'; btnMaxOwned.textContent = `⬆ Max B${maxRuneLv} + Biến dị đã ngộ`;
      btnMaxOwned.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Max bậc Dị văn đã ngộ');
        let c = 0;
        Object.keys(nv.natalRunes).forEach((k) => {
          nv.natalRunes[k] = Object.assign({}, typeof nv.natalRunes[k] === 'object' ? nv.natalRunes[k] : {}, { level: maxRuneLv, points: 999, mutant: true });
          c++;
        });
        showToast(`✒ Đã nâng Bậc ${maxRuneLv} + Biến dị cho ${c} Dị văn!`);
        refreshRunes();
      };

      const btnUnlockAll = document.createElement('button');
      btnUnlockAll.className = 'kbvk-btn-primary'; btnUnlockAll.textContent = `✒ Ngộ & Max tất cả (${runeDefs.size})`;
      btnUnlockAll.disabled = runeDefs.size === 0;
      btnUnlockAll.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Ngộ toàn bộ Dị văn');
        runeDefs.forEach((_, id) => { nv.natalRunes[id] = { level: maxRuneLv, points: 999, mutant: true }; });
        showToast(`✒ Đã lĩnh ngộ, nâng Bậc ${maxRuneLv} & Biến dị cho toàn bộ ${runeDefs.size} Dị văn!`);
        refreshRunes();
      };

      btnGroup.append(btnMaxOwned, btnUnlockAll);
      inpRS.oninput = () => { UI_STATE.natalRuneSearch = inpRS.value; refreshRunes(); };
      body.appendChild(listBox);
      footer.append(note, btnGroup);
      refreshRunes();
      return;
    }

    // ===== SUB-TAB 4: DỊ HỎA & ÔN DƯỠNG =====
    if (UI_STATE.natalSub === 'fire') {
      const f = nv.fire && typeof nv.fire === 'object' ? nv.fire : null;
      const fObj = f && f.id && itemsMap ? itemsMap.get(idGoc(f.id)) : null;
      const craftLv = (nv.nghe && nv.nghe.luyen_bao && Number(nv.nghe.luyen_bao.bac)) || 0;

      const fBan = document.createElement('div');
      fBan.className = 'kbvk-banner ' + (f && f.id ? 'ok' : 'warn');
      fBan.innerHTML = `<div><b>🔥 Dị Hỏa hiện tại:</b> ${f && f.id ? `${(fObj && fObj.ten) || f.id} · Bậc <b>${f.tier || 1}/9</b> · ${f.refined ? 'Đã luyện hóa ✓' : 'Chưa luyện hóa'}` : 'Chưa sở hữu Dị Hỏa'} · Hỏa độc: <b>${Math.round(Number(nv.fireToxin) || 0)}</b> · Nghề Luyện bảo: <b>Bậc ${craftLv}</b></div>`;
      body.appendChild(fBan);

      const rowF = document.createElement('div');
      rowF.className = 'kbvk-row';

      const btnMaxF = document.createElement('button');
      btnMaxF.className = 'kbvk-add-one'; btnMaxF.textContent = '🔥 Max Dị Hỏa (Bậc 9 + Đã luyện)';
      btnMaxF.disabled = !(f && f.id);
      btnMaxF.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Max Dị Hỏa');
        nv.fire.refined = true;
        nv.fire.tier = Math.max(9, Number(nv.fire.tier) || 0);
        nv.fireToxin = 0;
        showToast('🔥 Đã đẩy Dị Hỏa lên Bậc 9, luyện hóa 100% & xóa sạch Hỏa độc!');
        renderModal();
      };

      const btnClrTox = document.createElement('button');
      btnClrTox.className = 'kbvk-qbtn'; btnClrTox.textContent = '❄ Xóa sạch Hỏa độc';
      btnClrTox.onclick = () => { nv.fireToxin = 0; showToast('❄ Đã xóa sạch Hỏa độc!'); renderModal(); };

      const btnMaxCraftBao = document.createElement('button');
      btnMaxCraftBao.className = 'kbvk-qbtn'; btnMaxCraftBao.textContent = '🔨 Max Nghề Luyện Bảo (Bậc 4)';
      btnMaxCraftBao.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Max Nghề Luyện Bảo');
        if (!nv.nghe) nv.nghe = {};
        if (!nv.nghe.luyen_bao) nv.nghe.luyen_bao = { bac: 4, kinhNghiem: 0, insights: [] };
        else nv.nghe.luyen_bao.bac = Math.max(4, Number(nv.nghe.luyen_bao.bac) || 0);
        showToast('🔨 Đã nâng nghề Luyện Bảo lên Bậc 4!');
        renderModal();
      };

      rowF.append(btnMaxF, btnClrTox, btnMaxCraftBao);
      body.appendChild(rowF);

      const rowFS = document.createElement('div');
      rowFS.className = 'kbvk-row';
      rowFS.innerHTML = '<div class="kbvk-label">Kho Dị Hỏa:</div>';
      const inpFS = document.createElement('input');
      inpFS.type = 'text'; inpFS.className = 'kbvk-input'; inpFS.style.flex = '1';
      inpFS.placeholder = 'Tìm tên Dị Hỏa để luyện hóa ngay...';
      inpFS.value = UI_STATE.natalFireSearch;
      rowFS.appendChild(inpFS);
      body.appendChild(rowFS);

      const fList = document.createElement('div');
      fList.className = 'kbvk-list'; fList.style.maxHeight = '225px';

      function refreshFires() {
        fList.innerHTML = '';
        const fires = [];
        if (itemsMap) {
          itemsMap.forEach((it, id) => {
            if (!it || it.loai !== 'di_hoa') return;
            const ten = it.ten || id;
            if (!matchSearch(UI_STATE.natalFireSearch, ten, id, getItemDesc(it))) return;
            fires.push({ id, it, ten, pham: Number(it.pham_cap ?? it.pham) || 1, elems: getObjElements(it).length ? getObjElements(it) : ['hoa'] });
          });
        }
        fires.sort((a, b) => b.pham - a.pham || a.ten.localeCompare(b.ten, 'vi'));
        if (fires.length === 0) {
          fList.innerHTML = '<div style="padding:12px;text-align:center;color:#64748b;font-size:12px;">Không tìm thấy Dị Hỏa nào.</div>';
        } else {
          fires.forEach((fe) => {
            const r = document.createElement('div');
            r.className = 'kbvk-item';
            const left = document.createElement('div');
            left.style.cssText = 'min-width:0;display:flex;align-items:center;gap:8px;cursor:help;';
            const thumb = createItemImgEl(fe.id, fe.it, 26, GRADE_COLORS[fe.pham] || '#fb923c');
            if (thumb) left.appendChild(thumb);
            const isCur = f && idGoc(f.id) === idGoc(fe.id);
            const tw = document.createElement('div');
            tw.innerHTML = `<div><b style="color:${GRADE_COLORS[fe.pham] || '#fb923c'}">${fe.ten}</b>${isCur ? ' <span class="kbvk-fit-tag">Đang dùng</span>' : ''} <span class="kbvk-item-meta">· P${fe.pham}</span></div>`;
            left.appendChild(tw);
            bindItemTooltip(left, { id: fe.id, it: fe.it, ten: fe.ten, pham: fe.pham, elems: fe.elems, cat: 'di_hoa' }, nv, ctx);

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            const bBag = document.createElement('button');
            bBag.className = 'kbvk-qbtn'; bBag.textContent = '+ Túi';
            bBag.onclick = () => { addSingleItem(nv, fe.id, 1, 'add', ''); showToast(`🎒 Đã thêm ${fe.ten} vào túi!`); };

            const bEq = document.createElement('button');
            bEq.className = 'kbvk-add-one'; bEq.textContent = isCur ? '✓ Đang dùng' : '🔥 Luyện hóa B9';
            bEq.disabled = isCur;
            bEq.onclick = () => {
              saveUndoSnapshot(nv, meta, `Luyện hóa Dị Hỏa ${fe.ten}`);
              nv.fire = { id: fe.id, refined: true, tier: 9, exp: 0 };
              nv.fireToxin = 0;
              showToast(`🔥 Đã luyện hóa ${fe.ten} (Bậc 9)!`);
              renderModal();
            };
            acts.append(bBag, bEq);
            r.append(left, acts);
            fList.appendChild(r);
          });
        }
      }
      inpFS.oninput = () => { UI_STATE.natalFireSearch = inpFS.value; refreshFires(); };
      refreshFires();
      body.appendChild(fList);
      footer.innerHTML = '<div class="kbvk-note">Dị Hỏa bậc 9 & Nghề Luyện Bảo bậc 4 giúp ôn dưỡng và tế luyện Pháp bảo bản mệnh tối ưu nhất.</div>';
      return;
    }

    // ===== SUB-TAB 5: SOI API BẢN MỆNH =====
    const diagTxt = buildNatalDiag(ctx, nv);
    const pre = document.createElement('pre');
    pre.className = 'kbvk-pre'; pre.style.maxHeight = '320px';
    pre.textContent = diagTxt;
    body.appendChild(pre);

    const note = document.createElement('div');
    note.className = 'kbvk-note';
    note.textContent = 'Copy kết quả này gửi mình nếu muốn móc sâu thêm vào hàm nội bộ mới của game.';
    const btnCopy = document.createElement('button');
    btnCopy.className = 'kbvk-btn-primary'; btnCopy.textContent = '📋 Copy kết quả Soi API';
    btnCopy.onclick = () => {
      try { navigator.clipboard.writeText(diagTxt); showToast('📋 Đã copy kết quả Soi API Bản Mệnh!'); }
      catch (_) { showToast('⚠ Không copy tự động được, hãy bôi đen copy thủ công.'); }
    };
    footer.append(note, btnCopy);
  }

  // ==================== TAB 5: GIA TỘC TOÀN DIỆN (5 MỤC · v3.4.9) ====================
  function collectMarriageLinksForNpc(ctx, run, npcId, npcObj) {
    const AM = C('admin/marriage');
    const NB = C('character/npc_bonds');
    const KT = C('character/kin_ties');
    const npcMap = (run && run.npc) || {};
    const out = [];
    const pushLink = (otherId, kind) => {
      if (!otherId || otherId === npcId) return;
      const k = String(kind || 'hon_phoi');
      if (!out.some((x) => x.otherId === otherId && x.kind === k)) out.push({ otherId, kind: k });
    };
    const inspectList = (arr, sourceTag) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((b) => {
        if (!b) return;
        if (typeof b === 'string') { pushLink(b, sourceTag); return; }
        const rawOther = b.other || b.to || b.partner || b.spouse || b.npcId || (b.a === npcId ? b.b : (b.b === npcId ? b.a : b.id));
        const kind = b.kind || b.loai || b.type || b.role || sourceTag;
        if (rawOther) pushLink(rawOther, kind);
      });
    };
    if (AM && typeof AM.linksOf === 'function') {
      inspectList(safe(() => AM.linksOf(ctx, npcId), null) || safe(() => AM.linksOf(ctx, npcObj), null), 'admin/marriage');
    }
    if (NB && typeof NB.bondsOf === 'function') {
      inspectList(safe(() => NB.bondsOf(ctx, npcId), null) || safe(() => NB.bondsOf(ctx, npcObj), null), 'npc_bonds');
    }
    if (KT && typeof KT.kinTiesOf === 'function') {
      inspectList(safe(() => KT.kinTiesOf(ctx, npcId), null) || safe(() => KT.kinTiesOf(ctx, npcObj), null), 'kin_ties');
    }
    if (npcObj && typeof npcObj === 'object') {
      ['consort', 'spouse', 'daoLu', 'partner', 'mate', 'fiance'].forEach((k) => {
        if (npcObj[k]) pushLink(npcObj[k], k);
      });
    }
    // Reverse scan for reciprocal fields on npcMap
    Object.entries(npcMap).forEach(([oid, on]) => {
      if (!on || typeof on !== 'object' || oid === npcId) return;
      if (on.consort === npcId || on.spouse === npcId || on.daoLu === npcId || on.partner === npcId) {
        pushLink(oid, 'reciprocal');
      }
    });
    return out;
  }

  function getNpcSpouseInfo(ctx, run, npcId, npcObj) {
    const NB = C('character/npc_bonds');
    const npcMap = (run && run.npc) || {};
    const links = collectMarriageLinksForNpc(ctx, run, npcId, npcObj);
    const spLink = links.find((b) => /dao_lu|consort|spouse|vo|chong|mate|wed|marri|betroth|hon|reciprocal/i.test(b.kind)) || links[0];
    if (spLink) {
      const otherId = spLink.otherId;
      const other = otherId && npcMap[otherId];
      const alive = other ? other.song !== false : true;
      return { married: true, partnerId: otherId, partnerAlive: alive, partnerName: (other && (other.ten || other.name)) || (otherId ? resolveNpcName(run, ctx, otherId) : 'Đã kết duyên') };
    }
    if (NB && typeof NB.hasConsort === 'function') {
      const hc = safe(() => NB.hasConsort(ctx, npcObj), false) || safe(() => NB.hasConsort(ctx, npcId), false);
      if (hc) return { married: true, partnerId: null, partnerAlive: true, partnerName: 'Đã có bạn đời' };
    }
    return { married: false, partnerId: null, partnerAlive: true, partnerName: '' };
  }

  function isRarePhysique(tc) {
    return !!(tc && tc !== 'the_chat.pham_the' && tc !== 'pham_the');
  }

  function isLifespanWarning(run, n) {
    const age = getNpcAge(run, n);
    if (age === null) return false;
    const cg = Number(n && n.canhGioi) || 0;
    const estMax = [80, 120, 220, 450, 900, 1800][Math.min(5, Math.max(0, cg))] || 120;
    const maxTho = Number(n && (n.thoNguyen || n.maxAge)) || estMax;
    return age >= maxTho * 0.8;
  }

  function scoreMatchmaking(run, ctx, childObj, candId, candObj) {
    let score = 50;
    const cCg = Number(childObj && childObj.canhGioi) || 0;
    const nCg = Number(candObj && candObj.canhGioi) || 0;
    const cgDiff = Math.abs(nCg - cCg);
    score += Math.max(-25, 25 - cgDiff * 12);

    const cAge = getNpcAge(run, childObj) ?? 20;
    const nAge = getNpcAge(run, candObj) ?? 20;
    score += Math.max(-15, 10 - Math.floor(Math.abs(nAge - cAge) / 5));

    const nPham = candObj && candObj.linhCan && candObj.linhCan.pham;
    if (nPham === 'thien') score += 20;
    else if (nPham === 'bien_di') score += 15;
    else if (nPham === 'song') score += 5;

    if (isRarePhysique(candObj && candObj.theChat)) score += 15;

    const cHe = (childObj && childObj.linhCan && Array.isArray(childObj.linhCan.he)) ? childObj.linhCan.he : [];
    const nHe = (candObj && candObj.linhCan && Array.isArray(candObj.linhCan.he)) ? candObj.linhCan.he : [];
    if (cHe.length && nHe.some((h) => cHe.includes(h))) score += 15;

    return Math.max(10, Math.min(100, Math.round(score)));
  }

  function getMatchCandidates(ctx, run, childId, childObj, opts) {
    const NB = C('character/npc_bonds');
    const npcMap = (run && run.npc) || {};
    const cHe = (childObj && childObj.linhCan && Array.isArray(childObj.linhCan.he)) ? childObj.linhCan.he : [];
    const pool = [];

    Object.keys(npcMap).forEach((id) => {
      if (id === childId) return;
      const n = npcMap[id];
      if (!n || n.song === false) return;
      if (['dao_lu', 'concubine', 'con', 'chau', 'father', 'mother'].includes(n.danhPhan)) return;
      if (childObj.gioiTinh && n.gioiTinh && childObj.gioiTinh === n.gioiTinh) return;
      const age = getNpcAge(run, n);
      if (age !== null && age < 16) return;
      if (getNpcSpouseInfo(ctx, run, id, n).married) return;
      if (NB && typeof NB.canMarry === 'function') {
        const ok = safe(() => NB.canMarry(ctx, childObj, n), true);
        if (ok === false || typeof ok === 'string') return;
      }
      const cg = Number(n.canhGioi) || 0;
      if (opts && opts.minRealm && cg < opts.minRealm) return;
      if (opts && opts.filterRoot) {
        const pham = n.linhCan && n.linhCan.pham;
        if (pham !== 'thien' && pham !== 'bien_di') return;
      }
      if (opts && opts.filterPhys && !isRarePhysique(n.theChat)) return;
      if (opts && opts.filterSameElem) {
        const nHe = (n.linhCan && Array.isArray(n.linhCan.he)) ? n.linhCan.he : [];
        if (!cHe.length || !nHe.some((h) => cHe.includes(h))) return;
      }
      const ten = String(n.ten || n.name || id);
      if (opts && opts.search && !matchSearch(opts.search, ten, id, n.theChat)) return;
      const score = scoreMatchmaking(run, ctx, childObj, id, n);
      pool.push({ id, n, ten, age, cg, score });
    });

    pool.sort((a, b) => (b.score - a.score) || (b.cg - a.cg) || a.ten.localeCompare(b.ten, 'vi'));
    return pool;
  }

  function findCandidatePartner(ctx, run, childId, childObj) {
    const opts = {
      filterRoot: UI_STATE.matchFilterRoot,
      filterPhys: UI_STATE.matchFilterPhys,
      filterSameElem: UI_STATE.matchFilterSameElem,
      minRealm: UI_STATE.matchMinRealm
    };
    const hasFilter = opts.filterRoot || opts.filterPhys || opts.filterSameElem || opts.minRealm > 0;
    if (!hasFilter) {
      const NB = C('character/npc_bonds');
      const npcMap = (run && run.npc) || {};
      if (NB && typeof NB.pickPartner === 'function') {
        const p1 = safe(() => NB.pickPartner(ctx, childObj), null) || safe(() => NB.pickPartner(ctx, childId), null);
        if (p1) {
          const pid = typeof p1 === 'string' ? p1 : (p1.id || Object.keys(npcMap).find((k) => npcMap[k] === p1));
          const pobj = typeof p1 === 'object' ? p1 : (pid && npcMap[pid]);
          if (pid && pobj && pid !== childId) {
            return { id: pid, n: pobj, ten: pobj.ten || pid, age: getNpcAge(run, pobj), cg: Number(pobj.canhGioi) || 0, score: scoreMatchmaking(run, ctx, childObj, pid, pobj) };
          }
        }
      }
    }
    const pool = getMatchCandidates(ctx, run, childId, childObj, opts);
    return pool.length ? pool[Math.floor(Math.random() * Math.min(5, pool.length))] : null;
  }

  function checkGameBond(ctx, run, idA, objA, idB) {
    const NB = C('character/npc_bonds');
    if (objA && Array.isArray(objA.bonds)) {
      const hit = objA.bonds.some((b) => b && b.kind === 'consort' && (!idB || b.id === idB));
      if (hit) return true;
    }
    if (NB && typeof NB.bondsOf === 'function' && objA) {
      const arr = safe(() => NB.bondsOf(ctx, objA), null);
      if (Array.isArray(arr) && arr.some((b) => b && b.kind === 'consort' && (!idB || b.id === idB))) return true;
    }
    if (NB && typeof NB.hasConsort === 'function' && objA) {
      if (safe(() => NB.hasConsort(ctx, objA), false)) return true;
    }
    return false;
  }

  function verifyPairLinked(ctx, run, idA, objA, idB, objB) {
    return checkGameBond(ctx, run, idA, objA, idB) && checkGameBond(ctx, run, idB, objB, idA);
  }

  function dumpMarriageApiCode() {
    const NB = C('character/npc_bonds');
    const AM = C('admin/marriage');
    const KM = C('character/kin_match');
    const FT = C('admin/family_tree');
    const { run } = getContext();
    const parts = [];
    const addFn = (label, obj, key) => {
      if (obj && typeof obj[key] === 'function') {
        parts.push(`=== ${label}.${key} ===\n` + String(obj[key]).slice(0, 1200));
      }
    };
    addFn('npc_bonds', NB, 'wedNpcs');
    addFn('npc_bonds', NB, 'wed');
    addFn('npc_bonds', NB, 'setNpcBond');
    addFn('npc_bonds', NB, 'bondsOf');
    addFn('npc_bonds', NB, 'hasConsort');
    addFn('marriage', AM, 'addLink');
    addFn('marriage', AM, 'completeMatch');
    addFn('marriage', AM, 'linksOf');
    addFn('kin_match', KM, 'tryKinMatch');
    addFn('family_tree', FT, 'familyTree');
    if (run) {
      parts.push('=== run.family ===\n' + safe(() => JSON.stringify(run.family).slice(0, 800), 'N/A'));
      if (run.npc) {
        const sampleKid = Object.entries(run.npc).find(([, n]) => n && n.danhPhan === 'con');
        if (sampleKid) {
          parts.push('=== sample kid (' + sampleKid[0] + ') ===\n' + safe(() => JSON.stringify(sampleKid[1]).slice(0, 800), 'N/A'));
        }
      }
    }
    return parts.join('\n\n') || 'Không đọc được mã hàm hôn nhân.';
  }

  function wedTwoNpcs(ctx, run, idA, objA, idB, objB) {
    const NB = C('character/npc_bonds');
    const FK = C('character/family_kin');
    const NL = C('character/npc_life');
    const FT = C('admin/family_tree') || C('character/family_tree');

    if (!run || !run.npc || !objA || !objB) {
      return { ok: false, msg: 'Thiếu dữ liệu run.npc hoặc hồ sơ hai NPC.' };
    }
    if (idA === idB) {
      return { ok: false, msg: 'Không thể tự tác hợp cùng một NPC.' };
    }
    if (objA.song === false || objB.song === false) {
      return { ok: false, msg: 'Một trong hai NPC đã mất, không thể kết duyên.' };
    }
    if (FK && typeof FK.marriageBlockedByKin === 'function') {
      const kinBlk = safe(() => FK.marriageBlockedByKin(run, idA, idB), null) || safe(() => FK.marriageBlockedByKin(ctx, idA, idB), null);
      if (kinBlk) return { ok: false, msg: `Bị chặn quan hệ huyết thống: ${kinBlk}` };
    }

    const syncTree = () => {
      if (NL && typeof NL.syncNpc === 'function') { safe(() => NL.syncNpc(ctx, idA)); safe(() => NL.syncNpc(ctx, idB)); }
      if (NL && typeof NL.sauDongBo === 'function') safe(() => NL.sauDongBo(ctx));
      if (FT && typeof FT.familyTree === 'function') safe(() => FT.familyTree(ctx));
      if (TT_REF && TT_REF.hud && typeof TT_REF.hud.setState === 'function') {
        safe(() => TT_REF.hud.setState((st) => ({
          familyTick: ((st && st.familyTick) || 0) + 1,
          treeTick: ((st && st.treeTick) || 0) + 1,
          npcTick: ((st && st.npcTick) || 0) + 1
        })));
      }
    };

    const yearNow = Number(run.nam) || 0;
    let linked = false;

    // 1. Gọi đúng chữ ký gốc: npc_bonds.wedNpcs(ctx, idA, idB)
    if (NB && typeof NB.wedNpcs === 'function') {
      const ok1 = safe(() => NB.wedNpcs(ctx, idA, idB), false);
      if (ok1 && verifyPairLinked(ctx, run, idA, objA, idB, objB)) linked = true;
    }

    // 2. Nếu wedNpcs bị chặn bởi điều kiện phụ, gọi thẳng setNpcBond(ctx, idA, idB, 'consort', run.nam)
    if (!linked && NB && typeof NB.setNpcBond === 'function') {
      const ok2 = safe(() => NB.setNpcBond(ctx, idA, idB, 'consort', yearNow), false);
      if (ok2 && verifyPairLinked(ctx, run, idA, objA, idB, objB)) linked = true;
    }

    // 3. Nếu vẫn bị chặn (vd đầy slot bonds), ghi thẳng vào mảng obj.bonds đúng chuẩn $g(ctx, obj)
    if (!linked) {
      if (!Array.isArray(objA.bonds)) objA.bonds = [];
      if (!Array.isArray(objB.bonds)) objB.bonds = [];
      if (!objA.bonds.some((b) => b && b.id === idB && b.kind === 'consort')) {
        objA.bonds.push({ id: idB, kind: 'consort', nam: yearNow });
      }
      if (!objB.bonds.some((b) => b && b.id === idA && b.kind === 'consort')) {
        objB.bonds.push({ id: idA, kind: 'consort', nam: yearNow });
      }
      linked = verifyPairLinked(ctx, run, idA, objA, idB, objB);
    }

    if (linked) {
      syncTree();
      return { ok: true, msg: `💍 Đã tác hợp thành công ${objA.ten || idA} & ${objB.ten || idB} (đã ghi vào bonds · consort)!` };
    }

    return {
      ok: false,
      msg: `❌ Không thể ghi quan hệ consort cho ${objA.ten || idA} & ${objB.ten || idB}.`
    };
  }
  function dissolveNpcMarriage(ctx, run, idA, objA, partnerId) {
    const NB = C('character/npc_bonds');
    if (NB && typeof NB.dropConsort === 'function' && objA) {
      safe(() => NB.dropConsort(ctx, objA));
    }
    if (objA && Array.isArray(objA.bonds)) {
      objA.bonds = objA.bonds.filter((b) => !(b && b.kind === 'consort' && (!partnerId || b.id === partnerId)));
    }
    if (partnerId && run && run.npc && run.npc[partnerId]) {
      const pObj = run.npc[partnerId];
      if (NB && typeof NB.dropConsort === 'function') safe(() => NB.dropConsort(ctx, pObj));
      if (Array.isArray(pObj.bonds)) {
        pObj.bonds = pObj.bonds.filter((b) => !(b && b.kind === 'consort' && b.id === idA));
      }
    }
    return !checkGameBond(ctx, run, idA, objA, partnerId);
  }
  function renderCandidateProfileHtml(run, ctx, c) {
    const locFn = fn('character/npc_place', 'npcLocation');
    const n = c.n;
    const gTxt = n.gioiTinh === 'nu' || n.gioiTinh === 'F' ? '♀ Nữ' : (n.gioiTinh === 'nam' || n.gioiTinh === 'M' ? '♂ Nam' : '⚥');
    const cgTxt = REALM_LABELS[c.cg] || ('CG ' + c.cg);
    const lcTxt = n.linhCan && Array.isArray(n.linhCan.he) ? `${n.linhCan.pham || ''} (${n.linhCan.he.join('/')})` : 'Chưa rõ';
    const tcTxt = n.theChat ? n.theChat.replace('the_chat.', '') : 'Phàm thể';
    const sectSlot = n.tongMon || n.faction || n.sect;
    const sectTxt = sectSlot ? resolvePlaceName(run, ctx, sectSlot) : 'Tán tu';
    const locSlot = locFn ? safe(() => locFn(ctx, n), null) : null;
    const locTxt = locSlot ? resolvePlaceName(run, ctx, locSlot) : '?';
    const scColor = c.score >= 80 ? '#4ade80' : (c.score >= 60 ? '#38bdf8' : '#fbbf24');
    return `<div><b>${c.ten}</b> <span class="kbvk-item-meta">· ${gTxt} · ${c.age !== null ? c.age + 't' : '?t'} · ${cgTxt}</span> <span style="color:${scColor};font-weight:700;">★ ${c.score}đ</span></div>`
      + `<div class="kbvk-item-desc">🧬 ${lcTxt} · ✨ ${tcTxt} · 🏯 ${sectTxt} · 📍 ${locTxt}</div>`;
  }

  function clearNpcDrugResistance(n) {
    if (!n || typeof n !== 'object') return 0;
    let cleared = 0;
    ['drugUses', 'pillUses', 'realmDrugUses', 'cultivationDrugUses', 'duocKhang', 'drugResist'].forEach((k) => {
      if (k in n && n[k]) {
        if (typeof n[k] === 'object' && !Array.isArray(n[k])) {
          const cnt = Object.keys(n[k]).length;
          if (cnt > 0) cleared += cnt;
          n[k] = {};
        } else if (typeof n[k] === 'number' && n[k] !== 0) {
          n[k] = 0;
          cleared++;
        }
      }
    });
    Object.keys(n).forEach((k) => {
      if (/drug|pillUse|duocKhang|khangDan/i.test(k) && n[k]) {
        if (typeof n[k] === 'object' && !Array.isArray(n[k]) && Object.keys(n[k]).length > 0) {
          cleared += Object.keys(n[k]).length;
          n[k] = {};
        } else if (typeof n[k] === 'number' && n[k] > 0) {
          n[k] = 0;
          cleared++;
        }
      }
    });
    return cleared;
  }

  function getBagGiftsForNpc(ctx, nv, npcObj) {
    if (!nv || !nv.tuiDo || !ctx || !ctx.content || !ctx.content.items) return [];
    const NI = C('character/npc_items');
    const NInt = C('character/npc_interact');
    const out = [];
    Object.entries(nv.tuiDo).forEach(([rawKey, qty]) => {
      const q = Number(qty) || 0;
      if (q <= 0) return;
      const base = idGoc(rawKey);
      const it = ctx.content.items.get(base);
      if (!it || it.khongBan || it.quest || it.theo_kiep) return;
      const prevTv = safeCultivationPreview(NI, ctx, npcObj, base, it);
      const tv = prevTv !== null ? prevTv : getPillTuViVal(it);
      const ga = safeGiftAffinity(NInt, ctx, npcObj, base, it);
      const aff = ga !== null ? ga : 0;
      if (tv > 0 || aff > 0 || it.loai === 'dan_duoc' || (npcObj && npcObj.giftLike && it.loai === npcObj.giftLike)) {
        out.push({ rawKey, base, qty: q, it, ten: it.ten || base, pham: Number(it.pham_cap ?? it.pham) || 1, cat: getItemCategory(base, it), tv, aff });
      }
    });
    out.sort((a, b) => (b.tv - a.tv) || (b.aff - a.aff) || (b.pham - a.pham));
    return out;
  }

  function giveBagItemToNpc(ctx, nv, npcId, npcObj, gift) {
    const NInt = C('character/npc_interact');
    if (NInt && typeof NInt.giveGift === 'function') {
      try {
        const r = NInt.giveGift(ctx, npcId, gift.rawKey);
        if (r !== false && typeof r !== 'string') return { ok: true, msg: `🎁 Đã tặng ${gift.ten} cho ${npcObj.ten || npcId}!` };
      } catch (_) {}
      try {
        const r2 = NInt.giveGift(ctx, npcObj, gift.base);
        if (r2 !== false && typeof r2 !== 'string') return { ok: true, msg: `🎁 Đã tặng ${gift.ten} cho ${npcObj.ten || npcId}!` };
      } catch (_) {}
    }
    // Fallback an toàn: trừ túi + cộng tu vi & hảo cảm trực tiếp
    removeSingleItem(nv, gift.rawKey, 1);
    if (gift.tv > 0) npcObj.tuVi = (Number(npcObj.tuVi) || 0) + gift.tv;
    if (gift.aff > 0) npcObj.haoCam = Math.min(100, (Number(npcObj.haoCam) || 0) + gift.aff);
    return { ok: true, msg: `🎁 Đã tặng ${gift.ten} (Tu vi +${fmtNumVi(gift.tv, true)}, HC +${gift.aff}) cho ${npcObj.ten || npcId}!` };
  }

  function renderTabKinDisciple(body, footer, ctx, run, nv, meta) {
    const npcMap = (run && run.npc && typeof run.npc === 'object') ? run.npc : {};
    const locFn = fn('character/npc_place', 'npcLocation');
    const NB = C('character/npc_bonds');
    const KIN_ROLES = new Set(['con', 'chau', 'de_tu', 'dao_lu', 'concubine']);

    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'nurture', label: '🎓 Bồi Dưỡng' },
      { id: 'marriage', label: '💍 Hôn Sự & Hậu Duệ' },
      { id: 'tree', label: '🌳 Gia Phả & Thu Nhận' },
      { id: 'tracker', label: '📍 Vị Trí & Cảnh Báo' }
    ].forEach((s) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (UI_STATE.kinSub === s.id ? ' active' : '');
      b.textContent = s.label;
      b.onclick = () => { UI_STATE.kinSub = s.id; UI_STATE.matchTargetId = null; UI_STATE.matchCandidate = null; UI_STATE.giftTargetId = null; renderModal(); };
      rowSub.appendChild(b);
    });
    body.appendChild(rowSub);

    function isAdoptedChild(n) {
      return n.danhPhan === 'con' && (n.conNuoi || n.adopted || n.isAdopted || n.kieuCon === 'nuoi');
    }

    function roleLabel(n) {
      if (n.danhPhan === 'con') return isAdoptedChild(n) ? 'Con nuôi' : 'Con ruột';
      if (n.danhPhan === 'chau') return 'Cháu';
      if (n.danhPhan === 'de_tu') return 'Đồ đệ';
      if (n.danhPhan === 'dao_lu') return 'Đạo lữ';
      if (n.danhPhan === 'concubine') return 'Thiếp';
      return n.danhPhan || '';
    }

    // ==================== SUB-TAB 2: HÔN SỰ & HẬU DUỆ ====================
    if (UI_STATE.kinSub === 'marriage') {
      const cfg = loadSysCfg();
      const ctBan = document.createElement('div');
      const isCtOn = cfg.conceiveBoost && FAMILY_PATCH.mode === 'patched';
      ctBan.className = 'kbvk-banner ' + (isCtOn ? 'ok' : 'warn');
      ctBan.innerHTML = `<div><b>👶 Cầu tự 100% (Đạo lữ):</b> ${isCtOn ? 'ĐANG BẬT (100% tỉ lệ · 0 hồi chiêu)' : 'Đang tắt — Bật để dễ sinh con ruột nối dõi'}</div>`;
      const btnCtToggle = document.createElement('button');
      btnCtToggle.className = 'kbvk-add-one';
      btnCtToggle.textContent = cfg.conceiveBoost ? 'Tắt 100%' : 'Bật Cầu tự 100%';
      btnCtToggle.onclick = () => {
        cfg.conceiveBoost = !cfg.conceiveBoost;
        saveSysCfg(cfg);
        applyConceiveBoost(cfg.conceiveBoost);
        showToast(cfg.conceiveBoost ? '👶 Đã bật Cầu tự 100%!' : 'Đã tắt Cầu tự 100%.');
        renderModal();
      };
      ctBan.appendChild(btnCtToggle);
      body.appendChild(ctBan);

      const curMult = Number(cfg.grandchildMult) || 1;
      const gcBan = document.createElement('div');
      gcBan.className = 'kbvk-banner ' + (curMult > 1 ? 'ok' : 'warn');
      gcBan.innerHTML = `<div><b>🌱 Tỉ lệ sinh cháu (GRANDCHILD_FACTOR):</b> ${GRANDCHILD_PATCH.lastStatus}</div>`;
      const gcBtns = document.createElement('div');
      gcBtns.style.cssText = 'display:flex;gap:5px;flex-shrink:0;flex-wrap:wrap;';
      [1, 2, 3, 5].forEach((m) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (curMult === m ? ' active' : '');
        b.textContent = m === 1 ? '×1 (Gốc)' : '×' + m;
        b.onclick = () => {
          cfg.grandchildMult = m;
          saveSysCfg(cfg);
          applyGrandchildFactor(m);
          showToast(m === 1 ? '🌱 Đã đưa tỉ lệ sinh cháu về mặc định (×1).' : `🌱 Đã tăng tỉ lệ sinh cháu lên ×${m}!`);
          renderModal();
        };
        gcBtns.appendChild(b);
      });
      gcBan.appendChild(gcBtns);
      body.appendChild(gcBan);

      // Bộ lọc kén dâu/rể
      const rowKen = document.createElement('div');
      rowKen.className = 'kbvk-row';
      rowKen.innerHTML = '<div class="kbvk-label">Kén dâu/rể:</div>';
      const bRoot = document.createElement('button');
      bRoot.className = 'kbvk-chip' + (UI_STATE.matchFilterRoot ? ' active' : '');
      bRoot.textContent = '🧬 Thiên / Biến dị căn';
      bRoot.onclick = () => { UI_STATE.matchFilterRoot = !UI_STATE.matchFilterRoot; renderModal(); };

      const bPhys = document.createElement('button');
      bPhys.className = 'kbvk-chip' + (UI_STATE.matchFilterPhys ? ' active' : '');
      bPhys.textContent = '✨ Thể chất hiếm';
      bPhys.onclick = () => { UI_STATE.matchFilterPhys = !UI_STATE.matchFilterPhys; renderModal(); };

      const bSame = document.createElement('button');
      bSame.className = 'kbvk-chip' + (UI_STATE.matchFilterSameElem ? ' active' : '');
      bSame.textContent = '☯ Cùng hệ con';
      bSame.onclick = () => { UI_STATE.matchFilterSameElem = !UI_STATE.matchFilterSameElem; renderModal(); };

      const selMinR = document.createElement('select');
      selMinR.className = 'kbvk-select';
      REALM_LABELS.forEach((lbl, idx) => {
        const o = document.createElement('option');
        o.value = idx; o.textContent = 'Từ ' + lbl;
        if (idx === UI_STATE.matchMinRealm) o.selected = true;
        selMinR.appendChild(o);
      });
      selMinR.onchange = () => { UI_STATE.matchMinRealm = Number(selMinR.value); renderModal(); };
      rowKen.append(bRoot, bPhys, bSame, selMinR);
      body.appendChild(rowKen);

      // Thiệp báo hỷ
      if (UI_STATE.weddingCard) {
        const wc = UI_STATE.weddingCard;
        const card = document.createElement('div');
        card.className = 'kbvk-banner ok';
        card.style.borderColor = '#f472b6';
        card.innerHTML = `<div><b>🎊 THIỆP BÁO HỶ:</b> <b>${wc.nameA}</b> (${wc.cgA}) 💍 <b>${wc.nameB}</b> (${wc.cgB}) đã chính thức kết duyên · Môn đăng hộ đối: <b>${wc.score} điểm</b>!</div>`;
        const btnCloseWc = document.createElement('button');
        btnCloseWc.className = 'kbvk-qbtn'; btnCloseWc.textContent = 'Đóng';
        btnCloseWc.onclick = () => { UI_STATE.weddingCard = null; renderModal(); };
        card.appendChild(btnCloseWc);
        body.appendChild(card);
      }

      const heirs = [];
      Object.keys(npcMap).forEach((id) => {
        const n = npcMap[id];
        if (!n || n.song === false) return;
        if (n.danhPhan !== 'con' && n.danhPhan !== 'chau') return;
        const ten = String(n.ten || n.name || id);
        const age = getNpcAge(run, n);
        const sp = getNpcSpouseInfo(ctx, run, id, n);
        heirs.push({ id, n, ten, age, cg: Number(n.canhGioi) || 0, sp });
      });
      heirs.sort((a, b) => (a.sp.married - b.sp.married) || (b.cg - a.cg) || a.ten.localeCompare(b.ten, 'vi'));

      // Khung xem trước mối hoặc chỉ hôn đích danh
      if (UI_STATE.matchTargetId && npcMap[UI_STATE.matchTargetId]) {
        const tId = UI_STATE.matchTargetId;
        const tObj = npcMap[tId];
        const tName = tObj.ten || tId;
        const matchBox = document.createElement('div');
        matchBox.className = 'kbvk-card';
        matchBox.style.borderColor = '#f472b6';

        if (UI_STATE.matchCandidate && UI_STATE.matchCandidate.n) {
          const cand = UI_STATE.matchCandidate;
          matchBox.innerHTML = `<div style="font-size:12.5px;color:#f9a8d4;font-weight:700;">🎲 Hồ sơ ứng viên cho ${tName}:</div>`
            + renderCandidateProfileHtml(run, ctx, cand);
          const actRow = document.createElement('div');
          actRow.className = 'kbvk-row';
          const btnWed = document.createElement('button');
          btnWed.className = 'kbvk-add-one'; btnWed.style.background = '#be185d'; btnWed.textContent = '💍 Tác hợp cặp này';
          btnWed.onclick = () => {
            const res = wedTwoNpcs(ctx, run, tId, tObj, cand.id, cand.n);
            showToast(res.msg);
            if (res.ok) {
              UI_STATE.weddingCard = {
                nameA: tName, cgA: REALM_LABELS[Number(tObj.canhGioi) || 0],
                nameB: cand.ten, cgB: REALM_LABELS[cand.cg], score: cand.score
              };
              UI_STATE.matchTargetId = null; UI_STATE.matchCandidate = null;
            }
            renderModal();
          };
          const btnNext = document.createElement('button');
          btnNext.className = 'kbvk-qbtn'; btnNext.textContent = '🔄 Tìm người khác';
          btnNext.onclick = () => {
            UI_STATE.matchCandidate = findCandidatePartner(ctx, run, tId, tObj);
            if (!UI_STATE.matchCandidate) showToast('Không tìm thấy thêm ứng viên khớp bộ lọc.');
            renderModal();
          };
          const btnCancel = document.createElement('button');
          btnCancel.className = 'kbvk-qbtn'; btnCancel.textContent = 'Đóng';
          btnCancel.onclick = () => { UI_STATE.matchTargetId = null; UI_STATE.matchCandidate = null; renderModal(); };
          actRow.append(btnWed, btnNext, btnCancel);
          matchBox.appendChild(actRow);
        } else {
          const topR = document.createElement('div');
          topR.className = 'kbvk-row';
          topR.innerHTML = `<b style="font-size:12.5px;color:#f9a8d4;">💌 Chỉ hôn cho ${tName}:</b>`;
          const inpMS = document.createElement('input');
          inpMS.type = 'text'; inpMS.className = 'kbvk-input'; inpMS.style.flex = '1';
          inpMS.placeholder = 'Tìm tên NPC độc thân (tự áp dụng bộ lọc kén dâu/rể)...';
          inpMS.value = UI_STATE.matchSearch;
          const btnCloseM = document.createElement('button');
          btnCloseM.className = 'kbvk-qbtn'; btnCloseM.textContent = 'Đóng';
          btnCloseM.onclick = () => { UI_STATE.matchTargetId = null; renderModal(); };
          topR.append(inpMS, btnCloseM);
          matchBox.appendChild(topR);

          const candList = document.createElement('div');
          candList.className = 'kbvk-list'; candList.style.maxHeight = '165px';
          function refreshManualCands() {
            candList.innerHTML = '';
            const arr = getMatchCandidates(ctx, run, tId, tObj, {
              filterRoot: UI_STATE.matchFilterRoot,
              filterPhys: UI_STATE.matchFilterPhys,
              filterSameElem: UI_STATE.matchFilterSameElem,
              minRealm: UI_STATE.matchMinRealm,
              search: UI_STATE.matchSearch
            });
            if (arr.length === 0) {
              candList.innerHTML = '<div style="padding:10px;text-align:center;color:#64748b;font-size:12px;">Không có ứng viên nào khớp bộ lọc kén dâu/rể.</div>';
            } else {
              arr.slice(0, 40).forEach((c) => {
                const r = document.createElement('div');
                r.className = 'kbvk-item';
                const left = document.createElement('div');
                left.innerHTML = renderCandidateProfileHtml(run, ctx, c);
                const bW = document.createElement('button');
                bW.className = 'kbvk-add-one'; bW.style.background = '#be185d'; bW.textContent = '💍 Tác hợp';
                bW.onclick = () => {
                  const res = wedTwoNpcs(ctx, run, tId, tObj, c.id, c.n);
                  showToast(res.msg);
                  if (res.ok) {
                    UI_STATE.weddingCard = {
                      nameA: tName, cgA: REALM_LABELS[Number(tObj.canhGioi) || 0],
                      nameB: c.ten, cgB: REALM_LABELS[c.cg], score: c.score
                    };
                    UI_STATE.matchTargetId = null;
                  }
                  renderModal();
                };
                r.append(left, bW);
                candList.appendChild(r);
              });
            }
          }
          inpMS.oninput = () => { UI_STATE.matchSearch = inpMS.value; refreshManualCands(); };
          refreshManualCands();
          matchBox.appendChild(candList);
        }
        body.appendChild(matchBox);
      }

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '250px';
      if (heirs.length === 0) {
        listBox.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12.5px;">Chưa có con cái hoặc cháu nào còn sống.</div>';
      } else {
        heirs.forEach((h) => {
          const row = document.createElement('div');
          row.className = 'kbvk-item';
          const rName = REALM_LABELS[h.cg] || ('CG ' + h.cg);
          const ageTxt = h.age !== null ? ` · ${h.age}t` : '';
          const spBadge = h.sp.married
            ? `<span style="color:${h.sp.partnerAlive ? '#4ade80' : '#f87171'}">💍 ${h.sp.partnerName}${h.sp.partnerAlive ? '' : ' [Đã mất]'}</span>`
            : `<span style="color:#fbbf24">🕊 Độc thân</span>`;
          const left = document.createElement('div');
          left.innerHTML = `<div><b>${h.ten}</b> <span style="color:#38bdf8">[${roleLabel(h.n)}]</span> <span class="kbvk-item-meta">· ${rName}${ageTxt}</span></div>`
            + `<div class="kbvk-item-desc">${spBadge}</div>`;

          const acts = document.createElement('div');
          acts.className = 'kbvk-item-actions';
          if (!h.sp.married) {
            const tooYoung = h.age !== null && h.age < 16;
            const btnAuto = document.createElement('button');
            btnAuto.className = 'kbvk-add-one'; btnAuto.style.background = '#be185d';
            btnAuto.textContent = '🎲 Tìm mối';
            btnAuto.disabled = tooYoung;
            btnAuto.onclick = () => {
              const cand = findCandidatePartner(ctx, run, h.id, h.n);
              if (!cand) { showToast('Không tìm thấy ứng viên độc thân khớp bộ lọc.'); return; }
              UI_STATE.matchTargetId = h.id;
              UI_STATE.matchCandidate = cand;
              renderModal();
            };

            const btnPick = document.createElement('button');
            btnPick.className = 'kbvk-qbtn'; btnPick.textContent = '💌 Chỉ hôn';
            btnPick.disabled = tooYoung;
            btnPick.onclick = () => {
              UI_STATE.matchTargetId = h.id;
              UI_STATE.matchCandidate = null;
              UI_STATE.matchSearch = '';
              renderModal();
            };
            acts.append(btnAuto, btnPick);
          } else {
            const btnDivorce = document.createElement('button');
            btnDivorce.className = 'kbvk-btn-del';
            btnDivorce.textContent = h.sp.partnerAlive ? '💔 Gỡ duyên' : '🕊 Tái hôn';
            btnDivorce.onclick = () => {
              if (!confirm(`Giải trừ hôn ước của ${h.ten} với ${h.sp.partnerName}?`)) return;
              const ok = dissolveNpcMarriage(ctx, run, h.id, h.n, h.sp.partnerId);
              showToast(ok ? `🕊 Đã giải trừ hôn ước cho ${h.ten}!` : '⚠ Không gỡ được liên kết hôn nhân trong game.');
              renderModal();
            };
            acts.appendChild(btnDivorce);
          }
          const btnRejuv = document.createElement('button');
          btnRejuv.className = 'kbvk-qbtn'; btnRejuv.textContent = '🌿 20t';
          btnRejuv.onclick = () => { rejuvenateNpc(run, h.n, 20); showToast(`🌿 Đã trẻ hóa ${h.ten} về 20 tuổi!`); renderModal(); };
          acts.appendChild(btnRejuv);

          row.append(left, acts);
          listBox.appendChild(row);
        });
      }
      body.appendChild(listBox);
      const eligibleSingle = heirs.filter((h) => !h.sp.married && (h.age === null || h.age >= 16));
      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Tổng ${heirs.length} con/cháu (${eligibleSingle.length} độc thân đủ tuổi) · Áp dụng bộ lọc kén dâu/rể & chấm điểm Môn đăng hộ đối.`;
      const btnAutoAll = document.createElement('button');
      btnAutoAll.className = 'kbvk-btn-primary';
      btnAutoAll.style.background = 'linear-gradient(135deg, #be185d, #9d174d)';
      btnAutoAll.style.borderColor = '#f472b6';
      btnAutoAll.textContent = `💍 Tác hợp tất cả độc thân (${eligibleSingle.length})`;
      btnAutoAll.disabled = eligibleSingle.length === 0;
      btnAutoAll.onclick = () => {
        let okCnt = 0;
        eligibleSingle.forEach((h) => {
          const cand = findCandidatePartner(ctx, run, h.id, h.n);
          if (cand && wedTwoNpcs(ctx, run, h.id, h.n, cand.id, cand.n).ok) okCnt++;
        });
        showToast(okCnt > 0 ? `💍 Đã tác hợp thành công cho ${okCnt}/${eligibleSingle.length} con/cháu!` : 'Không tìm thấy ứng viên phù hợp.');
        renderModal();
      };
      footer.append(note, btnAutoAll);
      return;
    }

    // ==================== SUB-TAB 3: CÂY GIA PHẢ & NHẬN CON NUÔI / ĐỒ ĐỆ ====================
    if (UI_STATE.kinSub === 'tree') {
      const gen1 = [], gen2 = [], gen3 = [], disciples = [];
      Object.keys(npcMap).forEach((id) => {
        const n = npcMap[id];
        if (!n || typeof n !== 'object') return;
        const item = { id, n, ten: n.ten || n.name || id, alive: n.song !== false, cg: Number(n.canhGioi) || 0 };
        if (n.danhPhan === 'dao_lu' || n.danhPhan === 'concubine') gen1.push(item);
        else if (n.danhPhan === 'con') gen2.push(item);
        else if (n.danhPhan === 'chau') gen3.push(item);
        else if (n.danhPhan === 'de_tu') disciples.push(item);
      });

      const renderGenRow = (title, arr) => {
        const box = document.createElement('div');
        box.className = 'kbvk-card';
        box.innerHTML = `<div class="kbvk-card-title"><span>${title} (${arr.length})</span></div>`;
        const wrap = document.createElement('div');
        wrap.className = 'kbvk-chips';
        if (arr.length === 0) {
          wrap.innerHTML = '<span class="kbvk-item-meta">Chưa có</span>';
        } else {
          arr.forEach((m) => {
            const sp = (m.n.danhPhan === 'con' || m.n.danhPhan === 'chau') ? getNpcSpouseInfo(ctx, run, m.id, m.n) : null;
            const b = document.createElement('button');
            b.className = 'kbvk-chip' + (UI_STATE.treeSelectedId === m.id ? ' active' : '');
            b.style.opacity = m.alive ? '1' : '0.55';
            b.textContent = `${m.ten} (${REALM_LABELS[m.cg] || 'CG' + m.cg})${sp && sp.married ? ' 💍 ' + sp.partnerName : ''}${m.alive ? '' : ' ✝'}`;
            b.onclick = () => { UI_STATE.treeSelectedId = UI_STATE.treeSelectedId === m.id ? null : m.id; renderModal(); };
            wrap.appendChild(b);
          });
        }
        box.appendChild(wrap);
        body.appendChild(box);
      };

      renderGenRow('🌸 Đời 1 · Đạo lữ & Thiếp', gen1);
      renderGenRow('🌿 Đời 2 · Con ruột / Con nuôi (+ Dâu/Rể)', gen2);
      renderGenRow('🌱 Đời 3 · Cháu / Hậu duệ', gen3);
      if (disciples.length) renderGenRow('🎓 Đồ đệ nhập thất', disciples);

      // Hiện chi tiết mối quan hệ (bondsOf) khi bấm vào 1 thành viên
      if (UI_STATE.treeSelectedId && npcMap[UI_STATE.treeSelectedId]) {
        const sid = UI_STATE.treeSelectedId;
        const sn = npcMap[sid];
        const bBox = document.createElement('div');
        bBox.className = 'kbvk-banner ok';
        const mergedLinks = collectMarriageLinksForNpc(ctx, run, sid, sn);
        const bStr = mergedLinks.length
          ? mergedLinks.map((b) => `${resolveNpcName(run, ctx, b.otherId)} (${b.kind})`).join(' · ')
          : 'Chưa ghi nhận liên kết nào trong bondsOf / admin.marriage / kin_ties.';
        const rawHint = JSON.stringify({
          consort: sn.consort || null,
          spouse: sn.spouse || null,
          daoLu: sn.daoLu || null,
          danhPhan: sn.danhPhan || null
        });
        bBox.innerHTML = `<div><b>🔗 Mối quan hệ của ${sn.ten || sid}:</b> ${bStr}<br><span class="kbvk-item-meta">Raw: ${rawHint}</span></div>`;
        body.appendChild(bBox);
      }

      // Nhận con nuôi / Thu đồ đệ nhanh ngoài thế giới
      const secAd = document.createElement('div');
      secAd.className = 'kbvk-sec-title';
      secAd.textContent = '✨ Nhận Con Nuôi / Thu Đồ Đệ Nhanh (Thiên Kiêu Ngoài Thế Giới)';
      body.appendChild(secAd);

      const rowAd = document.createElement('div');
      rowAd.className = 'kbvk-row';
      const inpAd = document.createElement('input');
      inpAd.type = 'text'; inpAd.className = 'kbvk-input'; inpAd.style.flex = '1';
      inpAd.placeholder = 'Tìm tên thiên kiêu trẻ tuổi ngoài thế giới...';
      inpAd.value = UI_STATE.adoptSearch;
      const selAdMode = document.createElement('select');
      selAdMode.className = 'kbvk-select';
      [{ v: 'con_nuoi', t: '🏠 Nhận Con nuôi' }, { v: 'de_tu', t: '🎓 Thu Đồ đệ' }].forEach((m) => {
        const o = document.createElement('option'); o.value = m.v; o.textContent = m.t;
        if (m.v === UI_STATE.adoptMode) o.selected = true;
        selAdMode.appendChild(o);
      });
      selAdMode.onchange = () => { UI_STATE.adoptMode = selAdMode.value; };
      rowAd.append(inpAd, selAdMode);
      body.appendChild(rowAd);

      const adList = document.createElement('div');
      adList.className = 'kbvk-list'; adList.style.maxHeight = '155px';
      function refreshAdoptList() {
        adList.innerHTML = '';
        const arr = [];
        Object.keys(npcMap).forEach((id) => {
          const n = npcMap[id];
          if (!n || n.song === false || KIN_ROLES.has(n.danhPhan)) return;
          const ten = String(n.ten || n.name || id);
          if (!matchSearch(UI_STATE.adoptSearch, ten, id, n.theChat)) return;
          const age = getNpcAge(run, n);
          const rootScore = (n.linhCan && n.linhCan.pham === 'thien' ? 30 : (n.linhCan && n.linhCan.pham === 'bien_di' ? 20 : 0)) + (isRarePhysique(n.theChat) ? 25 : 0);
          arr.push({ id, n, ten, age, cg: Number(n.canhGioi) || 0, rootScore });
        });
        arr.sort((a, b) => (b.rootScore - a.rootScore) || ((a.age ?? 99) - (b.age ?? 99)) || (b.cg - a.cg));
        if (arr.length === 0) {
          adList.innerHTML = '<div style="padding:10px;text-align:center;color:#64748b;font-size:12px;">Không tìm thấy NPC phù hợp.</div>';
        } else {
          arr.slice(0, 40).forEach((c) => {
            const r = document.createElement('div');
            r.className = 'kbvk-item';
            const lc = c.n.linhCan && Array.isArray(c.n.linhCan.he) ? `${c.n.linhCan.pham || ''} (${c.n.linhCan.he.join('/')})` : 'Chưa rõ';
            const tc = c.n.theChat ? ` · ${c.n.theChat.replace('the_chat.', '')}` : '';
            r.innerHTML = `<div><b>${c.ten}</b> <span class="kbvk-item-meta">· ${REALM_LABELS[c.cg] || ('CG ' + c.cg)}${c.age !== null ? ' · ' + c.age + 't' : ''} · ${lc}${tc}</span></div>`;
            const b = document.createElement('button');
            b.className = 'kbvk-add-one'; b.textContent = '+ Thu nhận';
            b.onclick = () => {
              const AD = C('character/adoption');
              const DS = C('character/disciple');
              const NL = C('character/npc_life');
              let synced = false;
              if (UI_STATE.adoptMode === 'con_nuoi') {
                c.n.danhPhan = 'con'; c.n.conNuoi = true;
                if (AD && typeof AD.adoptPerson === 'function') synced = !!safe(() => AD.adoptPerson(ctx, c.id), false) || !!safe(() => AD.adoptPerson(ctx, c.n), false);
              } else {
                c.n.danhPhan = 'de_tu';
                if (DS && typeof DS.takeDisciple === 'function') synced = !!safe(() => DS.takeDisciple(ctx, c.id), false) || !!safe(() => DS.takeDisciple(ctx, c.n), false);
              }
              c.n.haoCam = 100;
              c.n.chuaGap = false;
              if (NL && typeof NL.syncNpc === 'function') safe(() => NL.syncNpc(ctx, c.id));
              if (TT_REF && TT_REF.hud && typeof TT_REF.hud.setState === 'function') {
                safe(() => TT_REF.hud.setState((st) => ({ familyTick: ((st && st.familyTick) || 0) + 1 })));
              }
              showToast(`✨ Đã nhận ${c.ten} làm ${UI_STATE.adoptMode === 'con_nuoi' ? 'Con nuôi' : 'Đồ đệ'} (HC 100${synced ? ' · đã đồng bộ API' : ' · nhớ lưu game để nạp lại gia phả'})!`);
              renderModal();
            };
            r.appendChild(b);
            adList.appendChild(r);
          });
        }
      }
      inpAd.oninput = () => { UI_STATE.adoptSearch = inpAd.value; refreshAdoptList(); };
      refreshAdoptList();
      body.appendChild(adList);
      footer.innerHTML = '<div class="kbvk-note">Bấm vào từng thành viên trên cây gia phả để soi quan hệ (bondsOf).</div>';
      return;
    }

    // ==================== SUB-TAB 4: VỊ TRÍ & CẢNH BÁO GIA TỘC ====================
    if (UI_STATE.kinSub === 'tracker') {
      const mySlot = run && run.viTri;
      const mySectSlot = run && run.tongMon && run.tongMon.slot;
      const groups = { alert: [], here: [], home: [], far: [] };

      Object.keys(npcMap).forEach((id) => {
        const n = npcMap[id];
        if (!n || !KIN_ROLES.has(n.danhPhan)) return;
        const alive = n.song !== false;
        const warnTho = alive && isLifespanWarning(run, n);
        const slot = alive ? ((locFn ? safe(() => locFn(ctx, n), null) : null) || safe(() => TT_REF.game.relationInfo(id)?.place?.slot, null)) : null;
        const entry = { id, n, ten: n.ten || n.name || id, alive, warnTho, slot, age: getNpcAge(run, n), cg: Number(n.canhGioi) || 0 };
        if (!alive || warnTho) groups.alert.push(entry);
        if (alive) {
          if (slot && slot === mySlot) groups.here.push(entry);
          else if (slot && (slot === mySectSlot || (run.noiChon && run.noiChon[slot] && run.noiChon[slot].chuNhan === 'nguoi_choi'))) groups.home.push(entry);
          else groups.far.push(entry);
        }
      });

      const renderGroup = (title, arr, isAlert) => {
        const sec = document.createElement('div');
        sec.className = 'kbvk-sec-title';
        if (isAlert) sec.style.color = '#f87171';
        sec.textContent = `${title} (${arr.length})`;
        body.appendChild(sec);
        const lb = document.createElement('div');
        lb.className = 'kbvk-list'; lb.style.maxHeight = '140px';
        if (arr.length === 0) {
          lb.innerHTML = '<div style="padding:8px;text-align:center;color:#64748b;font-size:12px;">Không có ai.</div>';
        } else {
          arr.forEach((e) => {
            const r = document.createElement('div');
            r.className = 'kbvk-item';
            const badge = !e.alive ? '<span style="color:#f87171;font-weight:700;">[Đã mất]</span>' : (e.warnTho ? '<span style="color:#fbbf24;font-weight:700;">[⚠ Sắp hết thọ]</span>' : '');
            const pTxt = e.slot ? ` · 📍 ${resolvePlaceName(run, ctx, e.slot)}` : '';
            r.innerHTML = `<div><b>${e.ten}</b> <span style="color:#38bdf8">[${roleLabel(e.n)}]</span> ${badge} <span class="kbvk-item-meta">· ${REALM_LABELS[e.cg]}${e.age !== null ? ' · ' + e.age + 't' : ''}${pTxt}</span></div>`;
            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            if (!e.alive) {
              const bRev = document.createElement('button');
              bRev.className = 'kbvk-add-one'; bRev.textContent = '✨ Hồi sinh';
              bRev.onclick = () => { e.n.song = true; delete e.n.namMat; showToast(`✨ Đã hồi sinh ${e.ten}!`); renderModal(); };
              acts.appendChild(bRev);
            } else {
              if (e.warnTho) {
                const bRej = document.createElement('button');
                bRej.className = 'kbvk-add-one'; bRej.textContent = '🌿 20t ngay';
                bRej.onclick = () => { rejuvenateNpc(run, e.n, 20); showToast(`🌿 Đã trẻ hóa ${e.ten} về 20 tuổi!`); renderModal(); };
                acts.appendChild(bRej);
              }
              if (e.slot) {
                const bGo = document.createElement('button');
                bGo.className = 'kbvk-qbtn'; bGo.textContent = '📍 Bay tới';
                bGo.onclick = () => focusSlotOnGameMap(e.slot, resolvePlaceName(run, ctx, e.slot));
                acts.appendChild(bGo);
              }
            }
            r.appendChild(acts);
            lb.appendChild(r);
          });
        }
        body.appendChild(lb);
      };

      if (groups.alert.length) renderGroup('🚨 Cảnh Báo Tuổi Thọ / Đã Mất', groups.alert, true);
      renderGroup('🟢 Đang Ở Cùng Ô Với Bạn', groups.here, false);
      renderGroup('🏠 Đang Ở Động Phủ / Tông Môn', groups.home, false);
      renderGroup('🗺 Đang Đi Lịch Luyện Xa', groups.far, false);
      footer.innerHTML = `<div class="kbvk-note">Vị trí hiện tại: <b>${resolvePlaceName(run, ctx, mySlot)}</b> · Tự động cảnh báo khi tuổi chạm ≥80% thọ nguyên.</div>`;
      return;
    }

    // ==================== SUB-TAB 1: BỒI DƯỠNG CHUYÊN SÂU ====================
    const kinCounts = { all: 0, con_ruot: 0, con_nuoi: 0, chau: 0, de_tu: 0, dao_lu: 0 };
    Object.values(npcMap).forEach((n) => {
      if (!n || !KIN_ROLES.has(n.danhPhan)) return;
      kinCounts.all++;
      if (n.danhPhan === 'con') { if (isAdoptedChild(n)) kinCounts.con_nuoi++; else kinCounts.con_ruot++; }
      else if (n.danhPhan === 'chau') kinCounts.chau++;
      else if (n.danhPhan === 'de_tu') kinCounts.de_tu++;
      else if (n.danhPhan === 'dao_lu' || n.danhPhan === 'concubine') kinCounts.dao_lu++;
    });

    const rowFilter = document.createElement('div');
    rowFilter.className = 'kbvk-row';
    [
      { id: 'all', label: `Tất cả (${kinCounts.all})` },
      { id: 'con_ruot', label: `👶 Con ruột (${kinCounts.con_ruot})` },
      { id: 'con_nuoi', label: `🏠 Con nuôi (${kinCounts.con_nuoi})` },
      { id: 'chau', label: `🌱 Cháu (${kinCounts.chau})` },
      { id: 'de_tu', label: `🎓 Đồ đệ (${kinCounts.de_tu})` },
      { id: 'dao_lu', label: `💍 Đạo lữ (${kinCounts.dao_lu})` }
    ].forEach((f) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (UI_STATE.kinFilter === f.id ? ' active' : '');
      b.textContent = f.label;
      b.onclick = () => { UI_STATE.kinFilter = f.id; UI_STATE.kinLimit = 80; renderModal(); };
      rowFilter.appendChild(b);
    });
    body.appendChild(rowFilter);

    const rowSearch = document.createElement('div');
    rowSearch.className = 'kbvk-row';
    rowSearch.innerHTML = '<div class="kbvk-label">Tìm nhanh:</div>';
    const inpKin = document.createElement('input');
    inpKin.type = 'text'; inpKin.className = 'kbvk-input'; inpKin.style.flex = '1';
    inpKin.placeholder = 'Gõ tên con cái, đồ đệ, đạo lữ...';
    inpKin.value = UI_STATE.kinSearch;

    const selRootHe = document.createElement('select');
    selRootHe.className = 'kbvk-select';
    ELEMENTS.filter((e) => e.id !== 'all' && e.id !== 'vo_sac').forEach((el) => {
      const o = document.createElement('option');
      o.value = el.id; o.textContent = 'Tẩy căn: ' + el.label;
      if (el.id === (nv.linhCan && nv.linhCan.he && nv.linhCan.he[0] || 'bang')) o.selected = true;
      selRootHe.appendChild(o);
    });

    const kinPhysList = [], kinPhysSeen = new Set();
    const kinPhysMap = ctx && ctx.content && (ctx.content.theChat || ctx.content.constitutions);
    if (kinPhysMap && typeof kinPhysMap.forEach === 'function') {
      kinPhysMap.forEach((p, pid) => { if (!pid || kinPhysSeen.has(pid)) return; kinPhysSeen.add(pid); kinPhysList.push({ id: pid, label: (p && (p.ten || p.name)) || pid }); });
    }
    DEFAULT_PHYSIQUES.forEach((p) => { if (!kinPhysSeen.has(p.id)) { kinPhysSeen.add(p.id); kinPhysList.push(p); } });
    const selKinPhys = document.createElement('select');
    selKinPhys.className = 'kbvk-select';
    kinPhysList.forEach((p) => {
      const o = document.createElement('option');
      o.value = p.id; o.textContent = 'Thể: ' + p.label;
      selKinPhys.appendChild(o);
    });

    rowSearch.append(inpKin, selRootHe, selKinPhys);
    body.appendChild(rowSearch);

    // Khung Tặng Quà & Tìm Đồ Hợp Ý cho Gia Tộc / Đồ Đệ / Đạo Lữ
    if (UI_STATE.giftTargetId && npcMap[UI_STATE.giftTargetId]) {
      const gId = UI_STATE.giftTargetId;
      const gObj = npcMap[gId];
      const likeInfo = getNpcGiftLikeInfo(ctx, gObj, gId);
      const gBox = document.createElement('div');
      gBox.className = 'kbvk-card';
      gBox.style.borderColor = '#38bdf8';

      const topG = document.createElement('div');
      topG.className = 'kbvk-row';
      topG.innerHTML = `<b style="font-size:12.5px;color:#7dd3fc;">🎁 Quà hợp ý cho ${gObj.ten || gId}</b>${likeInfo.label ? ` <span class="kbvk-item-meta">· 💖 Thích: <b style="color:#f472b6">${likeInfo.label}</b></span>` : ''}`;
      const btnCloseG = document.createElement('button');
      btnCloseG.className = 'kbvk-qbtn'; btnCloseG.style.marginLeft = 'auto'; btnCloseG.textContent = 'Đóng';
      btnCloseG.onclick = () => { UI_STATE.giftTargetId = null; renderModal(); };
      topG.appendChild(btnCloseG);
      gBox.appendChild(topG);

      const modeRow = document.createElement('div');
      modeRow.className = 'kbvk-row';
      [
        { id: 'bag', label: '🎒 Trong túi' },
        { id: 'find', label: '🔍 Tìm đồ hợp ý (Toàn kho)' }
      ].forEach((m) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.giftMode === m.id ? ' active' : '');
        b.textContent = m.label;
        b.onclick = () => { UI_STATE.giftMode = m.id; UI_STATE.giftCat = 'all'; renderModal(); };
        modeRow.appendChild(b);
      });
      const inpGS = document.createElement('input');
      inpGS.type = 'text'; inpGS.className = 'kbvk-input'; inpGS.style.flex = '1';
      inpGS.placeholder = 'Lọc thêm theo tên món...';
      inpGS.value = UI_STATE.giftSearch;
      modeRow.appendChild(inpGS);
      gBox.appendChild(modeRow);

      const catRow = document.createElement('div');
      catRow.className = 'kbvk-chips';
      catRow.style.maxHeight = '64px';
      gBox.appendChild(catRow);

      const gList = document.createElement('div');
      gList.className = 'kbvk-list'; gList.style.maxHeight = '165px';

      function matchGiftCat(gf, catKey) {
        if (catKey === 'all') return true;
        if (catKey === '__liked') return !!gf._isLk;
        if (catKey === '__tuvi') return (Number(gf.tv) || 0) > 0;
        return gf.cat === catKey;
      }

      function renderGiftCatChips(pool) {
        catRow.innerHTML = '';
        if (!pool.length) return;
        const counts = {};
        let likedCnt = 0;
        let tuviCnt = 0;
        pool.forEach((gf) => {
          if (gf._isLk) likedCnt++;
          if ((Number(gf.tv) || 0) > 0) tuviCnt++;
          const c = gf.cat || 'khac';
          counts[c] = (counts[c] || 0) + 1;
        });
        const opts = [{ id: 'all', label: `Tất cả (${pool.length})` }];
        if (likedCnt > 0) opts.push({ id: '__liked', label: `💖 Hợp ý (${likedCnt})` });
        if (tuviCnt > 0) opts.push({ id: '__tuvi', label: `📈 Tăng tu vi (${tuviCnt})` });
        Object.keys(counts)
          .sort((a, b) => (counts[b] - counts[a]) || a.localeCompare(b, 'vi'))
          .forEach((c) => {
            opts.push({ id: c, label: `${TYPE_LABELS[c] || c} (${counts[c]})` });
          });
        if (!opts.some((o) => o.id === UI_STATE.giftCat)) UI_STATE.giftCat = 'all';
        opts.forEach((o) => {
          const b = document.createElement('button');
          b.className = 'kbvk-chip' + (UI_STATE.giftCat === o.id ? ' active' : '');
          b.textContent = o.label;
          b.onclick = () => { UI_STATE.giftCat = o.id; refreshGiftBox(); };
          catRow.appendChild(b);
        });
      }

      function refreshGiftBox() {
        gList.innerHTML = '';
        if (UI_STATE.giftMode === 'bag') {
          const rawGifts = getBagGiftsForNpc(ctx, nv, gObj)
            .filter((gf) => !UI_STATE.giftSearch || matchSearch(UI_STATE.giftSearch, gf.ten, gf.base, getItemDesc(gf.it)))
            .map((gf) => Object.assign({}, gf, {
              _isLk: !!(likeInfo.key && (gf.it && (gf.it.loai === likeInfo.key || gf.cat === likeInfo.key)))
            }));
          renderGiftCatChips(rawGifts);
          const gifts = rawGifts.filter((gf) => matchGiftCat(gf, UI_STATE.giftCat));
          if (gifts.length === 0) {
            gList.innerHTML = '<div style="padding:10px;text-align:center;color:#64748b;font-size:12px;">Túi đồ không có đan/quà nào khớp nhóm đang chọn. Chuyển sang <b>🔍 Tìm đồ hợp ý (Toàn kho)</b> để lấy nhanh!</div>';
          } else {
            gifts.slice(0, 40).forEach((gf) => {
              const r = document.createElement('div');
              r.className = 'kbvk-item';
              const left = document.createElement('div');
              left.style.cursor = 'help';
              left.innerHTML = `<b style="color:${GRADE_COLORS[gf.pham] || '#f1f5f9'}">${gf.ten}</b>${gf._isLk ? ' <span class="kbvk-fit-tag">Hợp ý</span>' : ''} <span class="kbvk-item-meta">×${gf.qty} · ${TYPE_LABELS[gf.cat] || gf.cat} · Tu vi +${fmtNumVi(gf.tv, true)} · HC +${gf.aff}</span>`;
              bindItemTooltip(left, { id: gf.rawKey, it: gf.it, ten: gf.ten, pham: gf.pham, elems: getObjElements(gf.it).length ? getObjElements(gf.it) : ['vo_sac'], cat: gf.cat }, nv, ctx);
              const bSend = document.createElement('button');
              bSend.className = 'kbvk-add-one'; bSend.textContent = '🎁 Tặng 1';
              bSend.onclick = () => {
                const res = giveBagItemToNpc(ctx, nv, gId, gObj, gf);
                showToast(res.msg);
                renderModal();
              };
              r.append(left, bSend);
              gList.appendChild(r);
            });
          }
        } else {
          const allCands = findBestGiftsForNpc(ctx, run, gObj, 9999, UI_STATE.giftSearch, gId).map((gf) => Object.assign({}, gf, {
            _isLk: !!gf.isLiked
          }));
          renderGiftCatChips(allCands);
          const cands = allCands.filter((gf) => matchGiftCat(gf, UI_STATE.giftCat)).slice(0, 45);
          if (cands.length === 0) {
            gList.innerHTML = '<div style="padding:10px;text-align:center;color:#64748b;font-size:12px;">Không tìm thấy món hợp ý nào khớp nhóm hoặc từ khóa.</div>';
          } else {
            cands.forEach((gf) => {
              const r = document.createElement('div');
              r.className = 'kbvk-item';
              const left = document.createElement('div');
              left.style.cursor = 'help';
              left.innerHTML = `<b style="color:${GRADE_COLORS[gf.pham] || '#f1f5f9'}">${gf.ten}</b> <span class="kbvk-item-meta">· ${gf.note}</span>`;
              bindItemTooltip(left, gf, nv, ctx);
              const acts = document.createElement('div');
              acts.className = 'kbvk-item-actions';
              const bAdd = document.createElement('button');
              bAdd.className = 'kbvk-qbtn'; bAdd.textContent = '+ Túi';
              bAdd.onclick = () => {
                addSingleItem(nv, gf.id, 1, 'add', '');
                showToast(`🎒 Đã thêm ${gf.ten} (×1) vào túi!`);
              };
              const bGive = document.createElement('button');
              bGive.className = 'kbvk-add-one'; bGive.textContent = '🎁 Thêm & Tặng';
              bGive.onclick = () => {
                addSingleItem(nv, gf.id, 1, 'add', '');
                const res = giveBagItemToNpc(ctx, nv, gId, gObj, { rawKey: gf.id, base: idGoc(gf.id), qty: 1, it: gf.it, ten: gf.ten, pham: gf.pham, tv: gf.tv, aff: gf.aff });
                showToast(res.msg);
                renderModal();
              };
              acts.append(bAdd, bGive);
              r.append(left, acts);
              gList.appendChild(r);
            });
          }
        }
      }
      inpGS.oninput = () => { UI_STATE.giftSearch = inpGS.value; refreshGiftBox(); };
      refreshGiftBox();
      gBox.appendChild(gList);
      body.appendChild(gBox);
    }
    const listBox = document.createElement('div');
    listBox.className = 'kbvk-list'; listBox.style.maxHeight = '280px';
    const countNote = document.createElement('div');
    countNote.className = 'kbvk-note';
    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
    const btnReviveAll = document.createElement('button');
    btnReviveAll.className = 'kbvk-qbtn';
    const btnClearDrugAll = document.createElement('button');
    btnClearDrugAll.className = 'kbvk-qbtn';
    const btnRejuvAll = document.createElement('button');
    btnRejuvAll.className = 'kbvk-qbtn';
    const btnMaxAllHc = document.createElement('button');
    btnMaxAllHc.className = 'kbvk-btn-primary';
    btnGroup.append(btnReviveAll, btnClearDrugAll, btnRejuvAll, btnMaxAllHc);

    function getFilteredKin() {
      const arr = [];
      Object.keys(npcMap).forEach((id) => {
        const n = npcMap[id];
        if (!n || typeof n !== 'object') return;
        if (!KIN_ROLES.has(n.danhPhan)) return;
        if (UI_STATE.kinFilter === 'con_ruot' && !(n.danhPhan === 'con' && !isAdoptedChild(n))) return;
        if (UI_STATE.kinFilter === 'con_nuoi' && !isAdoptedChild(n)) return;
        if (UI_STATE.kinFilter === 'chau' && n.danhPhan !== 'chau') return;
        if (UI_STATE.kinFilter === 'de_tu' && n.danhPhan !== 'de_tu') return;
        if (UI_STATE.kinFilter === 'dao_lu' && n.danhPhan !== 'dao_lu' && n.danhPhan !== 'concubine') return;
        const ten = String(n.ten || n.name || id);
        if (!matchSearch(UI_STATE.kinSearch, ten, id, n.danhPhan)) return;
        arr.push({ id, n, ten, hc: Number(n.haoCam) || 0, cg: Number(n.canhGioi) || 0, alive: n.song !== false });
      });
      arr.sort((a, b) => (b.alive - a.alive) || (b.cg - a.cg) || (b.hc - a.hc) || a.ten.localeCompare(b.ten, 'vi'));
      return arr;
    }

    function refreshKinList() {
      const list = getFilteredKin();
      listBox.innerHTML = '';
      if (list.length === 0) {
        listBox.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12.5px;">Chưa có thành viên nào trong nhóm này.</div>';
      } else {
        list.slice(0, UI_STATE.kinLimit).forEach((entry) => {
          const { id, n, ten, alive } = entry;
          const row = document.createElement('div');
          row.className = 'kbvk-item';
          const rName = REALM_LABELS[entry.cg] || ('CG ' + entry.cg);
          const age = getNpcAge(run, n);
          const ageTxt = age !== null ? ` · ${age}t` : '';
          const warnBadge = alive && isLifespanWarning(run, n) ? ' <span style="color:#f87171;font-weight:700;">[⚠ Sắp hết thọ]</span>' : '';
          const slot = alive ? ((locFn ? safe(() => locFn(ctx, n), null) : null) || safe(() => TT_REF.game.relationInfo(id)?.place?.slot, null)) : null;
          const placeTxt = slot ? ` · 📍 ${resolvePlaceName(run, ctx, slot)}` : '';
          const lc = n.linhCan && Array.isArray(n.linhCan.he) ? `${n.linhCan.pham || ''} (${n.linhCan.he.join('/')})` : 'Chưa rõ căn';
          const tc = n.theChat ? ` · ${n.theChat.replace('the_chat.', '')}` : '';
          const lk = getNpcGiftLikeInfo(ctx, n, id);
          const lkTxt = lk.label ? ` · 💖 Thích: ${lk.label}` : '';

          const left = document.createElement('div');
          left.innerHTML = `<div><b>${ten}</b> <span style="color:#38bdf8">[${roleLabel(n)}]</span>${!alive ? ' <span style="color:#f87171">[Đã mất]</span>' : ''}${warnBadge} <span class="kbvk-item-meta">· ${rName}${ageTxt} · HC <b style="color:#f472b6">${entry.hc}</b>${placeTxt}</span></div>`
            + `<div class="kbvk-item-desc">🧬 Linh căn: ${lc}${tc}${lkTxt}</div>`;

          const acts = document.createElement('div');
          acts.className = 'kbvk-item-actions';

          if (!alive) {
            const btnRev = document.createElement('button');
            btnRev.className = 'kbvk-add-one'; btnRev.textContent = '✨ Hồi sinh';
            btnRev.onclick = () => { n.song = true; delete n.namMat; showToast(`✨ Đã hồi sinh ${ten}!`); refreshKinList(); };
            acts.appendChild(btnRev);
          } else {
            const btnRealmUp = document.createElement('button');
            btnRealmUp.className = 'kbvk-qbtn'; btnRealmUp.textContent = '⬆ +1 CG';
            btnRealmUp.onclick = () => { n.canhGioi = Math.min(5, (Number(n.canhGioi) || 0) + 1); n.tieuCanhGioi = 0; showToast(`🌟 ${ten} lên ${REALM_LABELS[n.canhGioi]}!`); refreshKinList(); };

            const btnSync = document.createElement('button');
            btnSync.className = 'kbvk-qbtn'; btnSync.textContent = '⚡ Đồng bộ & Chữa';
            btnSync.title = 'Đồng bộ sát cảnh giới nhân vật chính (Đại viên mãn), chữa thương & sạch tâm ma';
            btnSync.onclick = () => {
              n.canhGioi = Math.max(Number(n.canhGioi) || 0, Number(nv.canhGioi) || 0);
              n.tieuCanhGioi = 3;
              n.thuongThe = 0;
              if (n.chiSo && typeof n.chiSo === 'object') n.chiSo.tam_ma = 0;
              showToast(`⚡ ${ten} đã đạt ${REALM_LABELS[n.canhGioi]} Đại viên mãn & sạch thương/tâm ma!`);
              refreshKinList();
            };

            const btnRoot = document.createElement('button');
            btnRoot.className = 'kbvk-qbtn'; btnRoot.textContent = '🧬 Tẩy căn';
            btnRoot.onclick = () => { n.linhCan = { pham: 'thien', he: [selRootHe.value] }; showToast(`🧬 Đã tẩy Thiên linh căn (${selRootHe.value}) cho ${ten}!`); refreshKinList(); };

            const btnPhys = document.createElement('button');
            btnPhys.className = 'kbvk-qbtn'; btnPhys.textContent = '✨ Đổi thể';
            btnPhys.onclick = () => { n.theChat = selKinPhys.value; showToast(`✨ Đã đổi thể chất cho ${ten}!`); refreshKinList(); };

            const btnGift = document.createElement('button');
            btnGift.className = 'kbvk-qbtn'; btnGift.textContent = '🎁 Quà hợp ý';
            btnGift.title = 'Mở danh sách đan/quà đang có trong túi để tặng trực tiếp 1 chạm';
            btnGift.onclick = () => { UI_STATE.giftTargetId = UI_STATE.giftTargetId === id ? null : id; UI_STATE.giftCat = 'all'; renderModal(); };

            const btnClrDrug = document.createElement('button');
            btnClrDrug.className = 'kbvk-qbtn'; btnClrDrug.textContent = '💊 Xóa kháng';
            btnClrDrug.title = 'Xóa kháng đan (dược kháng) cho thành viên này';
            btnClrDrug.onclick = () => {
              const c = clearNpcDrugResistance(n);
              showToast(c > 0 ? `💊 Đã xóa ${c} mục kháng đan cho ${ten}!` : `💊 Đã làm sạch kháng đan cho ${ten}!`);
              refreshKinList();
            };

            const btnRejuv = document.createElement('button');
            btnRejuv.className = 'kbvk-qbtn'; btnRejuv.textContent = '🌿 20t';
            btnRejuv.onclick = () => { rejuvenateNpc(run, n, 20); showToast(`🌿 Đã trẻ hóa ${ten} về 20 tuổi!`); refreshKinList(); };

            if (slot) {
              const btnGo = document.createElement('button');
              btnGo.className = 'kbvk-qbtn'; btnGo.textContent = '📍';
              btnGo.onclick = () => focusSlotOnGameMap(slot, resolvePlaceName(run, ctx, slot));
              acts.appendChild(btnGo);
            }

            const btnHc = document.createElement('button');
            btnHc.className = 'kbvk-add-one'; btnHc.textContent = '💖 100';
            btnHc.onclick = () => { n.haoCam = 100; showToast(`💖 Hảo cảm ${ten} = 100!`); refreshKinList(); };

            acts.append(btnRealmUp, btnSync, btnRoot, btnPhys, btnGift, btnClrDrug, btnRejuv, btnHc);
          }

          row.append(left, acts);
          listBox.appendChild(row);
        });
        if (list.length > UI_STATE.kinLimit) {
          const moreBtn = document.createElement('button');
          moreBtn.className = 'kbvk-more-btn';
          moreBtn.textContent = `▾ Xem thêm 80 người (đang hiện ${UI_STATE.kinLimit}/${list.length})`;
          moreBtn.onclick = () => { UI_STATE.kinLimit += 80; refreshKinList(); };
          listBox.appendChild(moreBtn);
        }
      }
      const aliveList = list.filter((e) => e.alive);
      const deadList = list.filter((e) => !e.alive);
      countNote.textContent = `Tìm thấy ${list.length} thành viên (${aliveList.length} còn sống).`;
      btnReviveAll.style.display = deadList.length > 0 ? '' : 'none';
      btnReviveAll.textContent = `✨ Hồi sinh tất cả (${deadList.length})`;
      btnReviveAll.onclick = () => {
        deadList.forEach((e) => { e.n.song = true; delete e.n.namMat; });
        showToast(`✨ Đã hồi sinh ${deadList.length} thành viên!`);
        refreshKinList();
      };
      btnClearDrugAll.textContent = `💊 Xóa kháng nhóm (${aliveList.length})`;
      btnClearDrugAll.disabled = aliveList.length === 0;
      btnClearDrugAll.onclick = () => {
        let tot = 0;
        aliveList.forEach((e) => { tot += clearNpcDrugResistance(e.n); });
        showToast(`💊 Đã xóa kháng đan cho ${aliveList.length} thành viên (${tot} mục)!`);
        refreshKinList();
      };

      btnRejuvAll.textContent = `🌿 Trẻ hóa nhóm (${aliveList.length})`;
      btnRejuvAll.disabled = aliveList.length === 0;
      btnRejuvAll.onclick = () => { aliveList.forEach((e) => rejuvenateNpc(run, e.n, 20)); showToast(`🌿 Đã trẻ hóa ${aliveList.length} thành viên về 20 tuổi!`); refreshKinList(); };

      btnMaxAllHc.textContent = `💖 Max 100 nhóm (${aliveList.length})`;
      btnMaxAllHc.disabled = aliveList.length === 0;
      btnMaxAllHc.onclick = () => { aliveList.forEach((e) => { e.n.haoCam = 100; }); showToast(`💖 Đã kéo hảo cảm 100 cho ${aliveList.length} thành viên!`); refreshKinList(); };
    }

    inpKin.oninput = () => { UI_STATE.kinSearch = inpKin.value; UI_STATE.kinLimit = 80; refreshKinList(); };
    body.appendChild(listBox);
    footer.append(countNote, btnGroup);
    refreshKinList();
  }

  // ==================== TAB: ĐỘNG PHỦ, TRANG VIÊN & ĐỘNG THIÊN (v3.5.0) ====================
  function getPlayerHavens(run, ctx) {
    const out = [];
    if (!run || !run.noiChon || typeof run.noiChon !== 'object') return out;
    const now = Number(run.nam) || 0;
    Object.entries(run.noiChon).forEach(([slot, v]) => {
      if (!v || typeof v !== 'object') return;
      if (v.chuNhan !== 'nguoi_choi' && !(v.dongPhu && v.dongPhu.chuNhan === 'nguoi_choi')) return;
      const dp = v.dongPhu || v.trangVien || v.estate || {};
      const herbs = Array.isArray(dp.linhDien) ? dp.linhDien : [];
      let readyHerbs = 0;
      let growingHerbs = 0;
      herbs.forEach((cr) => {
        if (!cr) return;
        if (typeof cr.chinNam === 'number' && cr.chinNam > now) growingHerbs++;
        else if (cr.item || cr.id || cr.hat || cr.loai) readyHerbs++;
      });
      const khoObj = (dp.kho && typeof dp.kho === 'object') ? dp.kho : {};
      const khoTypes = Object.values(khoObj).filter((q) => Number(q) > 0).length;
      const tran = dp.tranPhap || dp.tran || dp.formation || dp.array || null;
      out.push({
        slot,
        place: resolvePlaceName(run, ctx, slot),
        ty: getTravelYears(ctx, slot),
        raw: v,
        dp,
        herbs,
        readyHerbs,
        growingHerbs,
        khoObj,
        khoTypes,
        tran,
        isHere: run.viTri === slot
      });
    });
    out.sort((a, b) => (b.isHere - a.isHere) || ((a.ty ?? 1e9) - (b.ty ?? 1e9)));
    return out;
  }

  function boostHavenDefenses(h) {
    const dp = h && h.dp;
    if (!dp || typeof dp !== 'object') return 0;
    let changed = 0;
    if (typeof dp.cap === 'number' && dp.cap < 5) { dp.cap = 5; changed++; }
    if (typeof dp.level === 'number' && dp.level < 5) { dp.level = 5; changed++; }
    if (typeof dp.linhMach === 'number' && dp.linhMach < 5) { dp.linhMach = 5; changed++; }
    if (typeof dp.tuLinh === 'number' && dp.tuLinh < 5) { dp.tuLinh = 5; changed++; }
    const tran = dp.tranPhap || dp.tran || dp.formation || dp.array;
    if (tran && typeof tran === 'object') {
      if (typeof tran.cap === 'number' && tran.cap < 5) { tran.cap = 5; changed++; }
      if (typeof tran.level === 'number' && tran.level < 5) { tran.level = 5; changed++; }
      if (typeof tran.doBen === 'number') { tran.doBen = Math.max(100, Number(tran.doBenMax) || 100); changed++; }
      if (typeof tran.hp === 'number') { tran.hp = Math.max(100, Number(tran.maxHp) || 100); changed++; }
      if (tran.huHong) { tran.huHong = false; changed++; }
      if (tran.damaged) { tran.damaged = false; changed++; }
    }
    return changed;
  }

  function sanitizeHavenKnown(run, nv) {
    let fixed = 0;
    const cleanArr = (arr) => {
      if (!Array.isArray(arr)) return arr;
      const seen = new Set();
      const out = [];
      for (const item of arr) {
        let strId = null;
        if (typeof item === 'string' && item.trim()) strId = item;
        else if (item && typeof item === 'object' && typeof item.id === 'string' && item.id.trim()) {
          strId = item.id;
          fixed++;
        } else {
          fixed++;
          continue;
        }
        if (seen.has(strId)) { fixed++; continue; }
        seen.add(strId);
        out.push(strId);
      }
      if (out.length !== arr.length || fixed > 0) {
        arr.length = 0;
        out.forEach((x) => arr.push(x));
      }
      return arr;
    };
    if (run && Array.isArray(run.havenKnown)) cleanArr(run.havenKnown);
    if (nv && Array.isArray(nv.havenKnown)) cleanArr(nv.havenKnown);
    return fixed;
  }

  function resolveAdminDisplayName(ctx, run, key, st) {
    if (!key) return '?';
    const FN = C('world/faction_name');
    const FS = C('world/faction_state');
    const TD = C('world/tribe_data');
    const AC = C('admin/core');
    const clean = (v) => (typeof v === 'string' && v.trim() && v.trim() !== key) ? v.trim() : '';

    // 1. admin/core.infoOf
    if (AC && typeof AC.infoOf === 'function') {
      const inf = safe(() => AC.infoOf(ctx, key), null) || safe(() => AC.infoOf(run, key), null);
      const n = clean(inf && (inf.ten || inf.name || (inf.place && inf.place.ten)));
      if (n) return n;
    }

    // 2. world/faction_name.factionDisplayName
    if (FN && typeof FN.factionDisplayName === 'function') {
      const n = clean(safe(() => FN.factionDisplayName(ctx, key), ''))
        || clean(safe(() => FN.factionDisplayName(key, ctx), ''))
        || clean(safe(() => FN.factionDisplayName(run, key), ''));
      if (n) return n;
    }

    // 3. Yêu tộc (tribe:...)
    if (key.startsWith('tribe:') || (FS && typeof FS.isTribeKey === 'function' && safe(() => FS.isTribeKey(key), false))) {
      const tk = (FS && typeof FS.tribeOfKey === 'function' && safe(() => FS.tribeOfKey(key), '')) || key.replace(/^tribe:/, '');
      if (TD && typeof TD.tribeLabel === 'function') {
        const n = clean(safe(() => TD.tribeLabel(ctx, tk), '')) || clean(safe(() => TD.tribeLabel(tk), ''));
        if (n) return n;
      }
      if (TD && typeof TD.tribeDef === 'function') {
        const td = safe(() => TD.tribeDef(ctx, tk), null) || safe(() => TD.tribeDef(tk), null);
        const n = clean(td && (td.ten || td.name));
        if (n) return n;
      }
    }

    // 4. Overlay / Thế lực mới (new:...)
    if (run && run.factionOverlay && run.factionOverlay[key]) {
      const ov = run.factionOverlay[key];
      const n = clean(ov.ten || ov.name || (ov.place && ov.place.ten));
      if (n) return n;
    }
    if (FS && typeof FS.overlayPlace === 'function') {
      const op = safe(() => FS.overlayPlace(ctx, key), null) || safe(() => FS.overlayPlace(run, key), null);
      const n = clean(op && (op.ten || op.name));
      if (n) return n;
    }
    if (FS && typeof FS.factionPlace === 'function') {
      const fp = safe(() => FS.factionPlace(ctx, key), null) || safe(() => FS.factionPlace(run, key), null);
      const n = clean(fp && (fp.ten || fp.name));
      if (n) return n;
    }

    // 5. Fallback trực tiếp trên st / factionLive / resolvePlaceName
    const stName = clean(st && (st.ten || st.name));
    if (stName) return stName;
    const fl = run && run.factionLive && run.factionLive[key];
    const flName = clean(fl && (fl.ten || fl.name));
    if (flName) return flName;
    return resolvePlaceName(run, ctx, key);
  }

  function getPlayerAdminScopes(ctx, run) {
    const AC = C('admin/core');
    const FS = C('world/faction_state');
    const out = [];
    const seen = new Set();
    const pushAdmin = (raw, fallbackKey) => {
      if (!raw) return;
      const key = typeof raw === 'string' ? raw : (raw.key || raw.scopeKey || raw.slot || fallbackKey);
      if (!key || seen.has(key)) return;
      const st = (typeof raw === 'object' && raw.st) ? raw.st : (run && run.admin && run.admin[key]) || (typeof raw === 'object' ? raw : null);
      if (!st || typeof st !== 'object') return;
      seen.add(key);

      const kind = (AC && typeof AC.kindOf === 'function' && (safe(() => AC.kindOf(ctx, key), '') || safe(() => AC.kindOf(key), ''))) || '';
      const isTribe = key.startsWith('tribe:') || kind === 'tribe' || (FS && typeof FS.isTribeKey === 'function' && safe(() => FS.isTribeKey(key), false));
      const isClan = !isTribe && (kind === 'clan' || (AC && typeof AC.isClanKey === 'function' && safe(() => AC.isClanKey(key), false)) || /clan|gia_toc|manor|trang_vien/i.test(key));
      const prefix = isClan ? '🏡 Gia tộc' : (isTribe ? '🐺 Yêu tộc' : '🏯 Tông môn');
      const name = resolveAdminDisplayName(ctx, run, key, st);
      out.push({ key, st, isClan, isTribe, label: `${prefix}: ${name}` });
    };
    if (AC) {
      if (typeof AC.clanAdmin === 'function') pushAdmin(safe(() => AC.clanAdmin(ctx), null));
      if (typeof AC.ownAdmin === 'function') pushAdmin(safe(() => AC.ownAdmin(ctx), null));
      if (typeof AC.headAdmin === 'function') pushAdmin(safe(() => AC.headAdmin(ctx), null));
      if (typeof AC.allAdmins === 'function') {
        const all = safe(() => AC.allAdmins(ctx), null);
        if (Array.isArray(all)) all.forEach((a) => pushAdmin(a));
      }
    }
    if (run && run.admin && typeof run.admin === 'object') {
      Object.entries(run.admin).forEach(([k, v]) => {
        if (v && typeof v === 'object') pushAdmin({ key: k, st: v }, k);
      });
    }
    out.sort((a, b) => (b.isClan - a.isClan) || (a.isTribe - b.isTribe));
    return out;
  }
  function renderTabHaven(body, footer, ctx, run, nv, meta) {
    const havens = getPlayerHavens(run, ctx);
    const PE = C('progress/estate');
    const WH = C('world/haven');
    const CD = C('progress/cave_dwelling');
    const FM = C('progress/formation');
    const adminScopes = getPlayerAdminScopes(ctx, run);

    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'overview', label: `🏡 Động Phủ (${havens.length})` },
      { id: 'manor', label: `🏛 Quản Trị Nhà (${adminScopes.length})` },
      { id: 'estate', label: '🌾 Trang Viên' },
      { id: 'heaven', label: '🌌 Động Thiên' },
      { id: 'storage', label: '📦 Kho Phủ' }
    ].forEach((s) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (UI_STATE.havenSub === s.id ? ' active' : '');
      b.textContent = s.label;
      b.onclick = () => { UI_STATE.havenSub = s.id; renderModal(); };
      rowSub.appendChild(b);
    });
    body.appendChild(rowSub);

    // ===== SUB-TAB 1: ĐỘNG PHỦ, LINH ĐIỀN & TRẬN PHÁP (Nhóm 4) =====
    if (UI_STATE.havenSub === 'overview') {
      if (havens.length === 0) {
        const ban = document.createElement('div');
        ban.className = 'kbvk-banner warn';
        ban.innerHTML = '<div><b>🏡 Chưa sở hữu Động Phủ riêng nào.</b><br>Khi bạn mua/khai mở Động Phủ trên bản đồ, danh sách Linh điền, Kho chứa và Trận pháp hộ phủ sẽ hiện tại đây. Bạn có thể chuyển sang tab <b>🏛 Quản Trị Nhà</b>, <b>🌾 Trang Viên</b> hoặc <b>🌌 Động Thiên</b> ở trên.</div>';
        body.appendChild(ban);
        footer.innerHTML = '<div class="kbvk-note">Hỗ trợ Động phủ (progress/cave_dwelling), Quản trị nhà (admin/*), Trang viên (progress/estate) & Động thiên (world/haven).</div>';
        return;
      }

      const totalReady = havens.reduce((s, h) => s + h.readyHerbs, 0);
      const totalGrow = havens.reduce((s, h) => s + h.growingHerbs, 0);
      const totalKho = havens.reduce((s, h) => s + h.khoTypes, 0);

      const pills = document.createElement('div');
      pills.className = 'kbvk-km-pills';
      pills.innerHTML = `
        <div class="kbvk-km-pill"><span>🏡 Sở hữu</span><b>${havens.length} Động phủ</b></div>
        <div class="kbvk-km-pill"><span>🌾 Linh điền</span><b>${totalReady} chín · ${totalGrow} đang lớn</b></div>
        <div class="kbvk-km-pill"><span>📦 Kho chứa</span><b>${totalKho} loại đồ</b></div>`;
      body.appendChild(pills);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '300px';
      havens.forEach((h) => {
        const row = document.createElement('div');
        row.className = 'kbvk-item';
        const hereBadge = h.isHere ? ' <b style="color:#4ade80">[Đang đứng đây]</b>' : '';
        const tyTxt = h.ty !== null ? ` · 🚶 ${fmtYears(h.ty)}` : '';
        const capTxt = h.dp.cap != null ? ` · Cấp ${h.dp.cap}` : (h.dp.level != null ? ` · Cấp ${h.dp.level}` : '');
        const left = document.createElement('div');
        left.innerHTML = `<div><b>${h.place}</b>${hereBadge} <span class="kbvk-item-meta">${capTxt}${tyTxt}</span></div>`
          + `<div class="kbvk-item-desc">🌾 Linh điền: ${h.readyHerbs} chín / ${h.growingHerbs} đang trồng · 📦 Kho: ${h.khoTypes} loại</div>`;

        const acts = document.createElement('div');
        acts.className = 'kbvk-item-actions';

        if (CD && typeof CD.sowAllBeds === 'function') {
          const btnSow = document.createElement('button');
          btnSow.className = 'kbvk-qbtn'; btnSow.textContent = '🌱 Gieo kín';
          btnSow.title = 'Gieo hạt kín tất cả ô Linh điền trống (progress/cave_dwelling.sowAllBeds)';
          btnSow.onclick = () => {
            let ok = false;
            const tries = [() => CD.sowAllBeds(ctx, h.slot), () => CD.sowAllBeds(ctx)];
            for (const t of tries) { try { const r = t(); if (r !== false && typeof r !== 'string') { ok = true; break; } } catch (_) {} }
            showToast(ok ? `🌱 Đã gieo kín Linh điền tại ${h.place}!` : `⚠ Cần đứng tại ${h.place} hoặc có hạt linh dược trong túi để gieo kín.`);
            renderModal();
          };
          acts.appendChild(btnSow);
        }

        const btnRipenOne = document.createElement('button');
        btnRipenOne.className = 'kbvk-qbtn'; btnRipenOne.textContent = '🌾 Thúc chín';
        btnRipenOne.onclick = () => {
          let c = 0;
          h.herbs.forEach((cr) => { if (cr && cr.chinNam > run.nam) { cr.chinNam = run.nam; c++; } });
          showToast(c > 0 ? `🌾 Đã thúc chín ${c} ô linh dược tại ${h.place}!` : `🌾 Không có cây đang chờ chín tại ${h.place}.`);
          renderModal();
        };

        if (h.isHere && ((TT_REF && TT_REF.game && typeof TT_REF.game.harvestHerbs === 'function') || (CD && typeof CD.harvest === 'function'))) {
          const btnHarv = document.createElement('button');
          btnHarv.className = 'kbvk-add-one'; btnHarv.textContent = '🧺 Thu hoạch';
          btnHarv.onclick = () => {
            try {
              if (TT_REF && TT_REF.game && typeof TT_REF.game.harvestHerbs === 'function') TT_REF.game.harvestHerbs();
              else CD.harvest(ctx, h.slot);
              showToast(`🧺 Đã thu hoạch linh điền tại ${h.place}!`);
              renderModal();
            } catch (e) { showToast('❌ Lỗi thu hoạch: ' + e.message); }
          };
          acts.appendChild(btnHarv);
        }

        const btnUpgrade = document.createElement('button');
        btnUpgrade.className = 'kbvk-qbtn'; btnUpgrade.textContent = '⬆ Nâng Phủ';
        btnUpgrade.onclick = () => {
          let apiOk = false;
          if (CD && typeof CD.upgradeCaveDwelling === 'function') {
            ['field', 'storage', 'linh_dien', 'kho'].forEach((k) => {
              try { const r = CD.upgradeCaveDwelling(ctx, h.slot, k); if (r !== false && typeof r !== 'string') apiOk = true; } catch (_) {}
            });
          }
          const chg = boostHavenDefenses(h);
          showToast((apiOk || chg > 0) ? `⬆ Đã nâng cấp & gia cố ${h.place}!` : `ℹ ${h.place} đã ở mức tối đa.`);
          renderModal();
        };

        if (FM && typeof FM.fundFormations === 'function') {
          const btnFund = document.createElement('button');
          btnFund.className = 'kbvk-qbtn'; btnFund.textContent = '🛡 Nạp Trận';
          btnFund.title = 'Nạp linh thạch duy trì Trận pháp hộ phủ (progress/formation.fundFormations)';
          btnFund.onclick = () => {
            let ok = false;
            const tries = [() => FM.fundFormations(ctx, h.slot), () => FM.fundFormations(ctx, h.slot, 10), () => FM.fundFormations(ctx)];
            for (const t of tries) { try { const r = t(); if (r !== false && typeof r !== 'string') { ok = true; break; } } catch (_) {} }
            showToast(ok ? `🛡 Đã nạp duy trì Trận pháp tại ${h.place}!` : `⚠ Chưa có Trận pháp cần nạp hoặc không đủ điều kiện tại ${h.place}.`);
            renderModal();
          };
          acts.appendChild(btnFund);
        }

        const btnOpenKho = document.createElement('button');
        btnOpenKho.className = 'kbvk-qbtn'; btnOpenKho.textContent = '📦 Kho';
        btnOpenKho.onclick = () => { UI_STATE.havenSub = 'storage'; UI_STATE.havenSelectedSlot = h.slot; renderModal(); };

        const btnGo = document.createElement('button');
        btnGo.className = 'kbvk-qbtn'; btnGo.textContent = '📍 Bay tới';
        btnGo.onclick = () => focusSlotOnGameMap(h.slot, h.place);

        acts.append(btnRipenOne, btnUpgrade, btnOpenKho, btnGo);
        row.append(left, acts);
        listBox.appendChild(row);
      });
      body.appendChild(listBox);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Tổng ${havens.length} Động phủ · Đứng tại Động phủ để dùng nút Thu hoạch tại chỗ.`;
      const fActs = document.createElement('div');
      fActs.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      if (CD && typeof CD.sowAllBeds === 'function') {
        const btnSowAll = document.createElement('button');
        btnSowAll.className = 'kbvk-qbtn';
        btnSowAll.textContent = '🌱 Gieo kín tất cả';
        btnSowAll.onclick = () => {
          let ok = 0;
          havens.forEach((h) => {
            try { const r = CD.sowAllBeds(ctx, h.slot); if (r !== false && typeof r !== 'string') ok++; } catch (_) {}
          });
          showToast(ok > 0 ? `🌱 Đã gieo kín cho ${ok} Động phủ!` : '⚠ Cần đứng tại Động phủ hoặc chuẩn bị hạt giống trong túi.');
          renderModal();
        };
        fActs.appendChild(btnSowAll);
      }
      const btnRipenAll = document.createElement('button');
      btnRipenAll.className = 'kbvk-btn-primary';
      btnRipenAll.textContent = `🌾 Thúc chín tất cả (${totalGrow} ô)`;
      btnRipenAll.disabled = totalGrow === 0;
      btnRipenAll.onclick = () => {
        let c = 0;
        havens.forEach((h) => h.herbs.forEach((cr) => { if (cr && cr.chinNam > run.nam) { cr.chinNam = run.nam; c++; } }));
        showToast(`🌾 Đã thúc chín toàn bộ ${c} ô linh dược!`);
        renderModal();
      };
      fActs.appendChild(btnRipenAll);
      footer.append(note, fActs);
      return;
    }

    // ===== SUB-TAB 2: QUẢN TRỊ NHÀ / GIA TỘC — CHỈ SỐ, XÂY DỰNG, KINH DOANH & NHÂN SỰ (Nhóm 1, 2, 3) =====
    if (UI_STATE.havenSub === 'manor') {
      if (adminScopes.length === 0) {
        const ban = document.createElement('div');
        ban.className = 'kbvk-banner warn';
        ban.innerHTML = '<div><b>🏛 Chưa có Trang Viên Gia Tộc / Thế Lực tự quản (run.admin trống).</b><br>Khi bạn lập Gia Tộc (mua Trang Viên) hoặc nắm quyền Chưởng Môn, toàn bộ bảng tăng chỉ số nhà, xây nhanh, công xưởng, phân điếm, mời người & chiêu mộ khách khanh sẽ mở tại đây.</div>';
        body.appendChild(ban);
        footer.innerHTML = '<div class="kbvk-note">Dùng API gốc admin/stats, admin/works, admin/manor, admin/guest, admin/workshop, admin/branch.</div>';
        return;
      }

      if (!UI_STATE.havenAdminKey || !adminScopes.some((a) => a.key === UI_STATE.havenAdminKey)) {
        UI_STATE.havenAdminKey = adminScopes[0].key;
      }
      const curAdm = adminScopes.find((a) => a.key === UI_STATE.havenAdminKey) || adminScopes[0];
      const admKey = curAdm.key;
      const admSt = curAdm.st;

      const AS = C('admin/stats');
      const AW = C('admin/works');
      const AF = C('admin/focus');
      const AP = C('admin/policy');
      const AMN = C('admin/manor');
      const AG = C('admin/guest');
      const AO = C('admin/office');
      const AWS = C('admin/workshop');
      const AGD = C('admin/goods');
      const AB = C('admin/branch');
      const AH = C('admin/holding');

      if (adminScopes.length > 1) {
        const rowScope = document.createElement('div');
        rowScope.className = 'kbvk-row';
        rowScope.innerHTML = '<div class="kbvk-label">Đang quản:</div>';
        adminScopes.forEach((sc) => {
          const b = document.createElement('button');
          b.className = 'kbvk-chip' + (sc.key === admKey ? ' active' : '');
          b.textContent = sc.label;
          b.onclick = () => { UI_STATE.havenAdminKey = sc.key; renderModal(); };
          rowScope.appendChild(b);
        });
        body.appendChild(rowScope);
      }

      // 1. Ngân khố & Chỉ số nhà (admin/stats)
      const treasuryVal = (AS && typeof AS.wealthOf === 'function' ? safe(() => AS.wealthOf(ctx, admKey), null) : null)
        ?? (typeof admSt.treasury === 'number' ? admSt.treasury : (typeof admSt.nganKho === 'number' ? admSt.nganKho : 0));

      const secStats = document.createElement('div');
      secStats.className = 'kbvk-sec-title';
      secStats.textContent = `📊 Chỉ Số Nhà & Ngân Khố (${curAdm.label})`;
      body.appendChild(secStats);

      const treBan = document.createElement('div');
      treBan.className = 'kbvk-banner ok';
      treBan.innerHTML = `<div><b>💰 Ngân khố hiện tại:</b> ${fmtNumVi(treasuryVal)} Linh thạch</div>`;
      const btnPumpTre = document.createElement('button');
      btnPumpTre.className = 'kbvk-add-one';
      btnPumpTre.textContent = '💰 +100.000 Ngân khố';
      btnPumpTre.onclick = () => {
        let ok = false;
        if (AS && typeof AS.depositTreasury === 'function') {
          try { const r = AS.depositTreasury(ctx, admKey, 100000); if (r !== false && typeof r !== 'string') ok = true; } catch (_) {}
        }
        if (!ok) {
          if (typeof admSt.treasury === 'number') { admSt.treasury += 100000; ok = true; }
          else if (typeof admSt.nganKho === 'number') { admSt.nganKho += 100000; ok = true; }
          else { admSt.treasury = (Number(admSt.treasury) || 0) + 100000; ok = true; }
        }
        if (AS && typeof AS.syncAdmin === 'function') safe(() => AS.syncAdmin(ctx, admKey));
        showToast('💰 Đã bơm +100.000 Linh thạch vào Ngân khố nhà!');
        renderModal();
      };
      treBan.appendChild(btnPumpTre);
      body.appendChild(treBan);

      const STAT_LABELS = {
        defense: 'Phòng thủ', order: 'Trật tự', stability: 'Ổn định', prestige: 'Uy danh',
        morale: 'Sĩ khí', wealth: 'Tài lực', power: 'Thực lực', harmony: 'Hòa thuận',
        prosperity: 'Hưng thịnh', loyalty: 'Trung thành', renown: 'Danh vọng', people: 'Nhân khí'
      };
      const statKeys = (AS && Array.isArray(AS.CORE_STATS) && AS.CORE_STATS.length)
        ? AS.CORE_STATS
        : (admSt.stats && typeof admSt.stats === 'object' ? Object.keys(admSt.stats) : ['defense', 'stability', 'prestige', 'morale']);

      const stGrid = document.createElement('div');
      stGrid.className = 'kbvk-grid';
      statKeys.forEach((sk) => {
        const curV = (AS && typeof AS.statValue === 'function' ? safe(() => AS.statValue(ctx, admKey, sk), null) : null)
          ?? (admSt.stats && typeof admSt.stats[sk] === 'number' ? admSt.stats[sk] : (typeof admSt[sk] === 'number' ? admSt[sk] : 0));
        const card = document.createElement('div');
        card.className = 'kbvk-card';
        card.innerHTML = `<div class="kbvk-card-title"><span>${STAT_LABELS[sk] || sk}</span><b>${Math.round(Number(curV) || 0)}</b></div>`;
        const r = document.createElement('div');
        r.className = 'kbvk-card-row';
        const bumpStat = (delta, setMax) => {
          let ok = false;
          if (AS && typeof AS.bumpAdminStat === 'function') {
            try {
              const d = setMax ? Math.max(0, 100 - (Number(curV) || 0)) : delta;
              AS.bumpAdminStat(ctx, admKey, sk, d);
              ok = true;
            } catch (_) {}
          }
          if (!ok) {
            if (!admSt.stats || typeof admSt.stats !== 'object') admSt.stats = {};
            admSt.stats[sk] = setMax ? 100 : Math.min(100, (Number(admSt.stats[sk] ?? curV) || 0) + delta);
          }
          if (AS && typeof AS.syncAdmin === 'function') safe(() => AS.syncAdmin(ctx, admKey));
          showToast(`📊 Đã tăng ${STAT_LABELS[sk] || sk}!`);
          renderModal();
        };
        const b10 = document.createElement('button');
        b10.className = 'kbvk-qbtn'; b10.style.flex = '1'; b10.textContent = '+10';
        b10.onclick = () => bumpStat(10, false);
        const bMax = document.createElement('button');
        bMax.className = 'kbvk-add-one'; bMax.style.flex = '1'; bMax.textContent = 'Max 100';
        bMax.onclick = () => bumpStat(0, true);
        r.append(b10, bMax);
        card.appendChild(r);
        stGrid.appendChild(card);
      });
      body.appendChild(stGrid);

      // 2. Xây dựng tức thì, Trọng tâm, Chính sách & Kinh doanh
      const secOps = document.createElement('div');
      secOps.className = 'kbvk-sec-title';
      secOps.textContent = '⚡ Xây Dựng, Chính Sách & Kinh Doanh 1 Chạm';
      body.appendChild(secOps);

      const rowOps = document.createElement('div');
      rowOps.className = 'kbvk-row';

      const tryAdminCall = (mod, fnName, label) => {
        if (!mod || typeof mod[fnName] !== 'function') { showToast(`⚠ Game không mở hàm ${fnName}.`); return; }
        let ok = false;
        const tries = [() => mod[fnName](ctx, admKey), () => mod[fnName](ctx, admSt), () => mod[fnName](ctx)];
        for (const t of tries) { try { const r = t(); if (r !== false && typeof r !== 'string') { ok = true; break; } } catch (_) {} }
        showToast(ok ? `✅ Đã thực hiện: ${label}!` : `⚠ Chưa có mục đang chờ cho: ${label}.`);
        renderModal();
      };

      const btnWorks = document.createElement('button');
      btnWorks.className = 'kbvk-add-one'; btnWorks.textContent = '⚡ Xây Xong Công Trình Ngay';
      btnWorks.onclick = () => {
        if (admSt.building && typeof admSt.building === 'object') admSt.building.doneYear = Number(run.nam) || 0;
        if (Array.isArray(admSt.works)) admSt.works.forEach((w) => { if (w && w.doneYear) w.doneYear = Number(run.nam) || 0; });
        tryAdminCall(AW, 'completeWorks', 'Hoàn thành công trình');
      };

      const btnFocus = document.createElement('button');
      btnFocus.className = 'kbvk-qbtn'; btnFocus.textContent = '🎯 Xong Đổi Trọng Tâm';
      btnFocus.onclick = () => tryAdminCall(AF, 'completeRefocus', 'Hoàn thành đổi Trọng tâm');

      const btnOffices = document.createElement('button');
      btnOffices.className = 'kbvk-qbtn'; btnOffices.textContent = '👥 Tự Xếp Chức Vụ';
      btnOffices.onclick = () => tryAdminCall(AO, 'autoAssignOffices', 'Tự động bổ nhiệm chức vụ');

      const btnWorkshops = document.createElement('button');
      btnWorkshops.className = 'kbvk-qbtn'; btnWorkshops.textContent = '⚒ Chạy & Xong Công Xưởng';
      btnWorkshops.onclick = () => {
        if (AWS && typeof AWS.runWorkshops === 'function') safe(() => AWS.runWorkshops(ctx, admKey));
        tryAdminCall(AWS, 'finishWorkshops', 'Hoàn thành Công xưởng');
      };

      const btnGoods = document.createElement('button');
      btnGoods.className = 'kbvk-qbtn'; btnGoods.textContent = '📦 Sản Xuất & Bán Sạch Hàng';
      btnGoods.onclick = () => {
        if (AGD && typeof AGD.produceGoods === 'function') safe(() => AGD.produceGoods(ctx, admKey));
        tryAdminCall(AGD, 'sellAllGoods', 'Bán sạch Hàng hóa tồn kho');
      };

      const btnBranches = document.createElement('button');
      btnBranches.className = 'kbvk-qbtn'; btnBranches.textContent = '🏪 Xong Phân Điếm & Sản Nghiệp';
      btnBranches.onclick = () => {
        let ran = false;
        if (AB && typeof AB.completeBranches === 'function') { safe(() => { AB.completeBranches(ctx, admKey); ran = true; }); }
        if (AH && typeof AH.completeClaims === 'function') { safe(() => { AH.completeClaims(ctx, admKey); ran = true; }); }
        showToast(ran ? '🏪 Đã kích hoạt hoàn thành Phân điếm & Sản nghiệp!' : '⚠ Không có Phân điếm/Sản nghiệp đang chờ.');
        renderModal();
      };

      rowOps.append(btnWorks, btnFocus, btnOffices, btnWorkshops, btnGoods, btnBranches);
      body.appendChild(rowOps);

      // 3. Mời người vào Trang Viên / Gia Tộc (admin/manor.inviteToClan)
      const npcMap = (run && run.npc) || {};
      const secInv = document.createElement('div');
      secInv.className = 'kbvk-sec-title';
      secInv.textContent = '➕ Mời Thêm Người Vào Nhà (admin/manor) & Chiêu Mộ Khách Khanh (admin/guest)';
      body.appendChild(secInv);

      const rowInv = document.createElement('div');
      rowInv.className = 'kbvk-row';
      const inpInv = document.createElement('input');
      inpInv.type = 'text'; inpInv.className = 'kbvk-input'; inpInv.style.flex = '1';
      inpInv.placeholder = 'Tìm NPC ngoài thế giới để mời vào nhà hoặc mời làm Khách khanh...';
      inpInv.value = UI_STATE.havenInviteSearch;
      rowInv.appendChild(inpInv);
      body.appendChild(rowInv);

      const curGuests = AG && typeof AG.guestsOf === 'function' ? (safe(() => AG.guestsOf(ctx, admKey), []) || []) : [];
      if (Array.isArray(curGuests) && curGuests.length > 0) {
        const gNote = document.createElement('div');
        gNote.className = 'kbvk-note';
        gNote.innerHTML = `<b>⚔ Khách khanh hiện tại (${curGuests.length}):</b> ${curGuests.map((g) => resolveNpcName(run, ctx, typeof g === 'string' ? g : (g.id || g.npcId))).join(', ')}`;
        body.appendChild(gNote);
      }

      const invList = document.createElement('div');
      invList.className = 'kbvk-list'; invList.style.maxHeight = '175px';

      function refreshInvList() {
        invList.innerHTML = '';
        const arr = [];
        Object.keys(npcMap).forEach((id) => {
          const n = npcMap[id];
          if (!n || n.song === false) return;
          if (n.theLuc === admKey || n.tongMon === admKey) return;
          const ten = String(n.ten || n.name || id);
          if (!matchSearch(UI_STATE.havenInviteSearch, ten, id, n.theChat)) return;
          arr.push({ id, n, ten, cg: Number(n.canhGioi) || 0, hc: Number(n.haoCam) || 0 });
        });
        arr.sort((a, b) => (b.cg - a.cg) || (b.hc - a.hc) || a.ten.localeCompare(b.ten, 'vi'));
        if (arr.length === 0) {
          invList.innerHTML = '<div style="padding:10px;text-align:center;color:#64748b;font-size:12px;">Không tìm thấy NPC phù hợp.</div>';
        } else {
          arr.slice(0, 40).forEach((c) => {
            const r = document.createElement('div');
            r.className = 'kbvk-item';
            r.innerHTML = `<div><b>${c.ten}</b> <span class="kbvk-item-meta">· ${REALM_LABELS[c.cg] || ('CG ' + c.cg)} · HC ${c.hc}</span></div>`;
            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';

            const bClan = document.createElement('button');
            bClan.className = 'kbvk-qbtn'; bClan.textContent = '➕ Mời vào nhà';
            bClan.onclick = () => {
              let ok = false;
              if (AMN && typeof AMN.inviteToClan === 'function') {
                const tries = [() => AMN.inviteToClan(ctx, admKey, c.id), () => AMN.inviteToClan(ctx, c.id), () => AMN.inviteToClan(ctx, admKey, c.n)];
                for (const t of tries) { try { const res = t(); if (res !== false && typeof res !== 'string') { ok = true; break; } } catch (_) {} }
              }
              if (!ok) {
                c.n.theLuc = admKey;
                c.n.haoCam = Math.max(80, Number(c.n.haoCam) || 0);
                ok = true;
              }
              showToast(`🏡 Đã mời ${c.ten} gia nhập ${curAdm.label}!`);
              refreshInvList();
            };

            const bGuest = document.createElement('button');
            bGuest.className = 'kbvk-add-one'; bGuest.textContent = '⚔ Mời Khách khanh';
            bGuest.onclick = () => {
              let ok = false;
              if (AG && typeof AG.inviteGuest === 'function') {
                const tries = [() => AG.inviteGuest(ctx, admKey, c.id), () => AG.inviteGuest(ctx, c.id), () => AG.inviteGuest(ctx, admKey, c.n)];
                for (const t of tries) { try { const res = t(); if (res !== false && typeof res !== 'string') { ok = true; break; } } catch (_) {} }
              }
              showToast(ok ? `⚔ Đã mời ${c.ten} làm Khách khanh!` : `⚠ Game từ chối mời Khách khanh (có thể chưa đủ cảnh giới hoặc đã đầy ghế).`);
              renderModal();
            };

            acts.append(bClan, bGuest);
            r.append(acts);
            invList.appendChild(r);
          });
        }
      }
      inpInv.oninput = () => { UI_STATE.havenInviteSearch = inpInv.value; refreshInvList(); };
      refreshInvList();
      body.appendChild(invList);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Đang quản trị: ${curAdm.label} (${admKey}) · Nhớ lưu tiến trình game.`;
      const btnMaxAllStats = document.createElement('button');
      btnMaxAllStats.className = 'kbvk-btn-primary';
      btnMaxAllStats.textContent = '🚀 Max Tất Cả Chỉ Số Nhà';
      btnMaxAllStats.onclick = () => {
        statKeys.forEach((sk) => {
          let ok = false;
          if (AS && typeof AS.bumpAdminStat === 'function') {
            try { AS.bumpAdminStat(ctx, admKey, sk, 100); ok = true; } catch (_) {}
          }
          if (!ok) {
            if (!admSt.stats || typeof admSt.stats !== 'object') admSt.stats = {};
            admSt.stats[sk] = 100;
          }
        });
        if (AS && typeof AS.syncAdmin === 'function') safe(() => AS.syncAdmin(ctx, admKey));
        showToast('🚀 Đã đẩy toàn bộ chỉ số nhà lên 100!');
        renderModal();
      };
      footer.append(note, btnMaxAllStats);
      return;
    }

    // ===== SUB-TAB 3: TRANG VIÊN (progress/estate CHUẨN GAME — THÊM CHUỒNG/AO & Ủ RƯỢU) =====
    if (UI_STATE.havenSub === 'estate') {
      const hasEstateApi = !!(PE && (typeof PE.estateReady === 'function' || typeof PE.collectEstate === 'function' || typeof PE.estateZoneOpen === 'function'));
      if (!hasEstateApi) {
        body.innerHTML += '<div class="kbvk-banner warn">⚠ Không tìm thấy module progress/estate trong bản game này.</div>';
        return;
      }

      const readyInfo = typeof PE.estateReady === 'function' ? safe(() => PE.estateReady(ctx), null) : null;
      const chores = typeof PE.choresOf === 'function' ? (safe(() => PE.choresOf(ctx), []) || []) : [];
      const leftovers = typeof PE.estateLeftovers === 'function' ? (safe(() => PE.estateLeftovers(ctx), null)) : null;

      const secAct = document.createElement('div');
      secAct.className = 'kbvk-sec-title';
      secAct.textContent = '🌾 Điều Hành Trang Viên 1 Chạm (progress/estate)';
      body.appendChild(secAct);

      const rowAct = document.createElement('div');
      rowAct.className = 'kbvk-row';

      const btnCollectAll = document.createElement('button');
      btnCollectAll.className = 'kbvk-add-one';
      btnCollectAll.textContent = '🧺 Thu Hoạch Toàn Bộ Trang Viên';
      btnCollectAll.onclick = () => {
        if (typeof PE.collectEstate !== 'function') { showToast('❌ Thiếu hàm collectEstate.'); return; }
        try {
          PE.collectEstate(ctx);
          showToast('🧺 Đã thu hoạch toàn bộ sản vật sẵn sàng trong Trang Viên!');
          renderModal();
        } catch (e) { showToast('❌ Lỗi thu hoạch: ' + (e.message || e)); }
      };

      const btnPen = document.createElement('button');
      btnPen.className = 'kbvk-qbtn';
      btnPen.textContent = '🐟 Thúc & Thu Chuồng/Ao';
      btnPen.onclick = () => {
        let ok = false;
        if (typeof PE.advancePen === 'function') { safe(() => { PE.advancePen(ctx, 10); ok = true; }); }
        if (typeof PE.collectPen === 'function') { safe(() => { PE.collectPen(ctx); ok = true; }); }
        showToast(ok ? '🐟 Đã thúc lớn & thu hoạch Chuồng/Ao Trang Viên!' : '⚠ Chưa có Chuồng/Ao sẵn sàng thu hoạch.');
        renderModal();
      };

      const btnBrew = document.createElement('button');
      btnBrew.className = 'kbvk-qbtn';
      btnBrew.textContent = '🍷 Thu Rượu Ủ';
      btnBrew.onclick = () => {
        if (typeof PE.collectBrew === 'function') {
          try { PE.collectBrew(ctx); showToast('🍷 Đã thu hoạch Rượu ủ Trang Viên!'); renderModal(); }
          catch (e) { showToast('⚠ Chưa có chum rượu nào chín: ' + (e.message || e)); }
        } else showToast('⚠ Không có hàm collectBrew.');
      };

      const btnRefreshChores = document.createElement('button');
      btnRefreshChores.className = 'kbvk-qbtn';
      btnRefreshChores.textContent = '🔄 Làm Mới Việc Vặt';
      btnRefreshChores.onclick = () => {
        let ok = false;
        if (typeof PE.refreshChores === 'function') { safe(() => { PE.refreshChores(ctx); ok = true; }); }
        if (!ok && typeof PE.rollChores === 'function') { safe(() => { PE.rollChores(ctx); ok = true; }); }
        showToast(ok ? '🔄 Đã làm mới danh sách việc vặt Trang Viên!' : '⚠ Không gọi được refreshChores.');
        renderModal();
      };

      const btnTend = document.createElement('button');
      btnTend.className = 'kbvk-qbtn';
      btnTend.textContent = '🌱 Chăm Sóc Ruộng';
      btnTend.onclick = () => {
        if (typeof PE.tendSeatField === 'function') {
          try { PE.tendSeatField(ctx); showToast('🌱 Đã chăm sóc ruộng Trang Viên!'); renderModal(); }
          catch (e) { showToast('❌ Lỗi chăm sóc: ' + (e.message || e)); }
        } else showToast('⚠ Không có hàm tendSeatField.');
      };

      rowAct.append(btnCollectAll, btnPen, btnBrew, btnRefreshChores, btnTend);
      body.appendChild(rowAct);

      // Hiển thị trạng thái sẵn sàng & việc vặt
      const stBan = document.createElement('div');
      stBan.className = 'kbvk-banner ' + (readyInfo ? 'ok' : 'warn');
      const readyStr = typeof readyInfo === 'object' && readyInfo !== null ? JSON.stringify(readyInfo).slice(0, 180) : String(readyInfo ?? 'Chưa có sản vật chín');
      stBan.innerHTML = `<div><b>Trạng thái Trang Viên:</b> ${readyStr}${Array.isArray(chores) ? ` · Việc vặt: <b>${chores.length}</b>` : ''}</div>`;
      body.appendChild(stBan);

      // Danh sách việc vặt (choresOf) & làm nhanh 1 chạm
      if (Array.isArray(chores) && chores.length > 0) {
        const secCh = document.createElement('div');
        secCh.className = 'kbvk-sec-title';
        secCh.textContent = `📋 Việc Vặt Hiện Có (${chores.length})`;
        body.appendChild(secCh);

        const chBox = document.createElement('div');
        chBox.className = 'kbvk-list'; chBox.style.maxHeight = '140px';
        chores.forEach((ch, idx) => {
          const r = document.createElement('div');
          r.className = 'kbvk-item';
          const label = typeof ch === 'string' ? ch : (ch.ten || ch.name || ch.id || ('Việc #' + (idx + 1)));
          r.innerHTML = `<div><b>${label}</b></div>`;
          if (typeof PE.doChore === 'function') {
            const bDo = document.createElement('button');
            bDo.className = 'kbvk-add-one'; bDo.textContent = '✓ Làm ngay';
            bDo.onclick = () => {
              try {
                PE.doChore(ctx, typeof ch === 'object' ? (ch.id ?? idx) : ch);
                showToast(`✓ Đã hoàn thành: ${label}!`);
                renderModal();
              } catch (e) { showToast('❌ Lỗi làm việc vặt: ' + (e.message || e)); }
            };
            r.appendChild(bDo);
          }
          chBox.appendChild(r);
        });
        body.appendChild(chBox);
      }

      // Danh sách khu vực Trang Viên
      const secZ = document.createElement('div');
      secZ.className = 'kbvk-sec-title';
      secZ.textContent = '🏗 Mở Khóa Khu Vực Trang Viên';
      body.appendChild(secZ);

      const zoneIds = ['field', 'garden', 'pond', 'pen', 'brewery', 'brew', 'orchard', 'pasture', 'herb', 'linh_dien', 'ao_ca', 'chuong', 'tuu_phong'];
      const zBox = document.createElement('div');
      zBox.className = 'kbvk-list'; zBox.style.maxHeight = '155px';
      let foundZones = 0;
      zoneIds.forEach((zid) => {
        const zName = typeof PE.estateZoneName === 'function' ? safe(() => PE.estateZoneName(zid), null) : null;
        if (!zName || zName === zid) return;
        foundZones++;
        const isOpen = typeof PE.estateZoneOpen === 'function' ? !!safe(() => PE.estateZoneOpen(ctx, zid), false) : false;
        const cost = typeof PE.estateZoneCost === 'function' ? safe(() => PE.estateZoneCost(ctx, zid), null) : null;
        const r = document.createElement('div');
        r.className = 'kbvk-item';
        r.innerHTML = `<div><b>${zName}</b> <span class="kbvk-item-meta">· ${isOpen ? '<span style="color:#4ade80">Đã mở</span>' : 'Chưa mở'}${cost != null ? ` · Phí: ${fmtNumVi(cost)}` : ''}</span></div>`;
        if (!isOpen && typeof PE.openEstateZone === 'function') {
          const bOpen = document.createElement('button');
          bOpen.className = 'kbvk-add-one'; bOpen.textContent = '🔓 Mở khu';
          bOpen.onclick = () => {
            try { PE.openEstateZone(ctx, zid); showToast(`🔓 Đã mở khu ${zName}!`); renderModal(); }
            catch (e) { showToast('❌ Không mở được: ' + (e.message || e)); }
          };
          r.appendChild(bOpen);
        }
        zBox.appendChild(r);
      });
      if (foundZones === 0) {
        zBox.innerHTML = '<div style="padding:10px;text-align:center;color:#64748b;font-size:12px;">Khu vực Trang Viên sẽ tự hiện khi bạn đã mở Trang Viên trong game.</div>';
      }
      body.appendChild(zBox);

      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = leftovers ? `Còn dư: ${JSON.stringify(leftovers).slice(0, 90)}` : 'Dùng API gốc progress/estate (v0.3.7b).';
      footer.append(note);
      return;
    }

    // ===== SUB-TAB 4: ĐỘNG THIÊN PHÚC ĐỊA (world/haven + encounter/haven CHUẨN GAME) =====
    if (UI_STATE.havenSub === 'heaven') {
      const EH = C('encounter/haven');
      const curH = WH && typeof WH.currentHaven === 'function' ? safe(() => WH.currentHaven(ctx), null) : null;
      const nearestUnk = WH && typeof WH.nearestUnknownHaven === 'function' ? safe(() => WH.nearestUnknownHaven(ctx), null) : null;
      const havensMap = ctx && ctx.content && (ctx.content.havens || ctx.content.dongThien);

      const extractSlotId = (val) => {
        if (!val) return null;
        if (typeof val === 'string') return val;
        if (typeof val === 'object') return val.slot || val.slotId || val.port || val.id || null;
        return null;
      };

      const resolveHavenPort = (id, hv) => {
        if (WH && typeof WH.havenAnchorPort === 'function') {
          const tries = [
            () => WH.havenAnchorPort(ctx, id),
            () => WH.havenAnchorPort(ctx, hv),
            () => WH.havenAnchorPort(ctx.world, id),
            () => WH.havenAnchorPort(ctx.world, hv),
            () => WH.havenAnchorPort(hv, ctx),
            () => WH.havenAnchorPort(id, ctx)
          ];
          for (const t of tries) {
            const s = extractSlotId(safe(t, null));
            if (s) return s;
          }
        }
        if (hv && typeof hv === 'object') {
          const direct = extractSlotId(hv.anchorPort || hv.port || hv.anchor || hv.slot || hv.entry || hv.cang);
          if (direct) return direct;
        }
        if (WH && typeof WH.havensFrom === 'function' && ctx && ctx.world && Array.isArray(ctx.world.slots)) {
          for (const sl of ctx.world.slots) {
            if (!sl || !sl.id) continue;
            const list = safe(() => WH.havensFrom(ctx, sl.id), null) || safe(() => WH.havensFrom(ctx.world, sl.id), null);
            if (Array.isArray(list) && list.some((x) => x === id || (x && (x.id === id || x.havenId === id)))) {
              return sl.id;
            }
          }
        }
        return null;
      };

      sanitizeHavenKnown(run, nv);

      const isHavenKnown = (id) => {
        if (typeof id !== 'string' || !id) return false;
        if (run && Array.isArray(run.havenKnown) && run.havenKnown.includes(id)) return true;
        if (nv && Array.isArray(nv.havenKnown) && nv.havenKnown.includes(id)) return true;
        if (WH && typeof WH.havenKnownTo === 'function') {
          return !!(safe(() => WH.havenKnownTo(ctx, id), false) || safe(() => WH.havenKnownTo(run, id), false));
        }
        return false;
      };

      const tryLearnHaven = (id) => {
        if (typeof id !== 'string' || !id) return false;
        if (isHavenKnown(id)) return true;
        if (WH && typeof WH.learnHaven === 'function') {
          safe(() => WH.learnHaven(ctx, id));
          sanitizeHavenKnown(run, nv);
          if (isHavenKnown(id)) return true;
          safe(() => WH.learnHaven(run, id));
          sanitizeHavenKnown(run, nv);
          if (isHavenKnown(id)) return true;
        }
        if (run) {
          if (!Array.isArray(run.havenKnown)) run.havenKnown = [];
          if (!run.havenKnown.includes(id)) run.havenKnown.push(id);
          sanitizeHavenKnown(run, nv);
          return true;
        }
        return false;
      };

      const curBan = document.createElement('div');
      curBan.className = 'kbvk-banner ' + (curH ? 'ok' : 'warn');
      curBan.innerHTML = `<div><b>🌌 Động Thiên hiện tại:</b> ${curH ? (curH.ten || curH.id || JSON.stringify(curH)) : 'Đang ở thế giới chính (không ở trong Động Thiên)'}</div>`;
      if (curH && EH && typeof EH.exitHaven === 'function') {
        const bExit = document.createElement('button');
        bExit.className = 'kbvk-qbtn'; bExit.textContent = '🚪 Rời Động Thiên';
        bExit.onclick = () => {
          try { EH.exitHaven(ctx); showToast('🚪 Đã rời khỏi Động Thiên!'); closeModal(); }
          catch (e) { showToast('❌ Lỗi: ' + (e.message || e)); }
        };
        curBan.appendChild(bExit);
      }
      body.appendChild(curBan);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '310px';
      const rows = [];
      if (havensMap && typeof havensMap.forEach === 'function') {
        havensMap.forEach((hv, id) => {
          if (!id || !hv) return;
          const known = isHavenKnown(id);
          const slot = resolveHavenPort(id, hv);
          rows.push({ id, hv, ten: hv.ten || hv.name || id, known, slot });
        });
      }
      if (rows.length === 0 && nearestUnk) {
        const nid = typeof nearestUnk === 'string' ? nearestUnk : (nearestUnk.id || nearestUnk.havenId);
        if (nid) rows.push({ id: nid, hv: nearestUnk, ten: nearestUnk.ten || nid, known: false, slot: resolveHavenPort(nid, nearestUnk) });
      }

      if (rows.length === 0) {
        listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy danh sách Động Thiên trong ctx.content.</div>';
      } else {
        rows.forEach((r) => {
          const row = document.createElement('div');
          row.className = 'kbvk-item';
          const stTxt = r.known ? '<span style="color:#4ade80">[Đã biết]</span>' : '<span style="color:#fbbf24">[Chưa khám phá]</span>';
          const pTxt = r.slot ? ` · 📍 Cổng: ${resolvePlaceName(run, ctx, r.slot)}` : '';
          row.innerHTML = `<div><b>${r.ten}</b> ${stTxt} <span class="kbvk-item-meta">${pTxt}</span></div>`;

          const acts = document.createElement('div');
          acts.className = 'kbvk-item-actions';
          if (!r.known && WH && typeof WH.learnHaven === 'function') {
            const bLearn = document.createElement('button');
            bLearn.className = 'kbvk-add-one'; bLearn.textContent = '✨ Mở Biết Ngay';
            bLearn.onclick = () => {
              const ok = tryLearnHaven(r.id);
              showToast(ok ? `✨ Đã khám phá tọa độ ${r.ten}!` : `⚠ Game chưa nhận lệnh mở biết cho ${r.ten}.`);
              renderModal();
            };
            acts.appendChild(bLearn);
          }
          if (r.slot) {
            const bGo = document.createElement('button');
            bGo.className = 'kbvk-qbtn'; bGo.textContent = '📍 Bay tới cổng';
            bGo.onclick = () => focusSlotOnGameMap(r.slot, resolvePlaceName(run, ctx, r.slot));
            acts.appendChild(bGo);
          }
          if (EH && typeof EH.enterHaven === 'function') {
            const bEnter = document.createElement('button');
            bEnter.className = 'kbvk-add-one'; bEnter.style.background = '#0f766e';
            bEnter.textContent = '🚪 Vào ngay';
            bEnter.onclick = () => {
              let ok = false;
              const tries = [() => EH.enterHaven(ctx, r.id), () => EH.enterHaven(ctx, r.hv)];
              for (const t of tries) {
                try { const res = t(); if (res !== false) { ok = true; break; } } catch (_) {}
              }
              showToast(ok ? `🚪 Đang tiến vào ${r.ten}!` : `⚠ Cần đứng đúng cổng hoặc đủ điều kiện để vào ${r.ten}.`);
              if (ok) closeModal();
            };
            acts.appendChild(bEnter);
          }
          row.append(acts);
          listBox.appendChild(row);
        });
      }
      body.appendChild(listBox);

      const unkList = rows.filter((r) => !r.known);
      const note = document.createElement('div');
      note.className = 'kbvk-note';
      note.textContent = `Tổng ${rows.length} Động Thiên (${unkList.length} chưa khám phá) · Dùng API gốc world/haven.`;
      const btnLearnAll = document.createElement('button');
      btnLearnAll.className = 'kbvk-btn-primary';
      btnLearnAll.textContent = `✨ Khám phá hết Động Thiên (${unkList.length})`;
      btnLearnAll.disabled = unkList.length === 0 || !(WH && typeof WH.learnHaven === 'function');
      btnLearnAll.onclick = () => {
        let ok = 0;
        unkList.forEach((r) => { if (tryLearnHaven(r.id)) ok++; });
        showToast(ok > 0 ? `✨ Đã mở tọa độ cho ${ok} Động Thiên!` : '⚠ Không mở được thêm Động Thiên nào.');
        renderModal();
      };
      footer.append(note, btnLearnAll);
      return;
    }

    // ===== SUB-TAB 5: KHO ĐỘNG PHỦ & TRẬN BÀN =====
    const rowSel = document.createElement('div');
    rowSel.className = 'kbvk-row';
    const selH = document.createElement('select');
    selH.className = 'kbvk-select';
    const optAll = document.createElement('option');
    optAll.value = 'all'; optAll.textContent = `Tất cả Động phủ (${havens.length})`;
    if (UI_STATE.havenSelectedSlot === 'all') optAll.selected = true;
    selH.appendChild(optAll);
    havens.forEach((h) => {
      const o = document.createElement('option');
      o.value = h.slot; o.textContent = `${h.place} (${h.khoTypes} loại)`;
      if (UI_STATE.havenSelectedSlot === h.slot) o.selected = true;
      selH.appendChild(o);
    });
    selH.onchange = () => { UI_STATE.havenSelectedSlot = selH.value; renderModal(); };

    const inpS = document.createElement('input');
    inpS.type = 'text'; inpS.className = 'kbvk-input'; inpS.style.flex = '1';
    inpS.placeholder = 'Tìm vật phẩm trong kho động phủ...';
    inpS.value = UI_STATE.havenStorageSearch;
    rowSel.append(selH, inpS);
    body.appendChild(rowSel);

    const listBox = document.createElement('div');
    listBox.className = 'kbvk-list'; listBox.style.maxHeight = '290px';
    const note = document.createElement('div');
    note.className = 'kbvk-note';
    const itemsMap = ctx && ctx.content && ctx.content.items;

    function refreshKho() {
      listBox.innerHTML = '';
      const rows = [];
      havens.forEach((h) => {
        if (UI_STATE.havenSelectedSlot !== 'all' && h.slot !== UI_STATE.havenSelectedSlot) return;
        Object.entries(h.khoObj).forEach(([rawKey, qty]) => {
          const q = Number(qty) || 0;
          if (q <= 0) return;
          const base = idGoc(rawKey);
          const it = itemsMap && itemsMap.get(base);
          const ten = (it && it.ten) || rawKey;
          if (!matchSearch(UI_STATE.havenStorageSearch, ten, rawKey, h.place)) return;
          const pham = it ? (Number(it.pham_cap ?? it.pham) || 1) : 1;
          const elems = getObjElements(it);
          rows.push({ h, rawKey, base, qty: q, it, ten, pham, elems: elems.length ? elems : ['vo_sac'], cat: getItemCategory(base, it) });
        });
      });
      rows.sort((a, b) => (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
      if (rows.length === 0) {
        listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Kho Động Phủ trống hoặc chưa có Động Phủ nào.</div>';
      } else {
        rows.slice(0, 120).forEach((entry) => {
          const row = document.createElement('div');
          row.className = 'kbvk-item';
          const left = document.createElement('div');
          left.style.cssText = 'min-width:0;display:flex;align-items:center;gap:8px;cursor:help;';
          const thumb = createItemImgEl(entry.rawKey, entry.it, 26, GRADE_COLORS[entry.pham] || '#334155');
          if (thumb) left.appendChild(thumb);
          const txtWrap = document.createElement('div');
          txtWrap.innerHTML = `<div><b style="color:${GRADE_COLORS[entry.pham] || '#f1f5f9'}">${entry.ten}</b> <span class="kbvk-item-meta">×${entry.qty} · P${entry.pham} · 📍 ${entry.h.place}</span></div>`;
          left.appendChild(txtWrap);
          bindItemTooltip(left, { id: entry.rawKey, it: entry.it, ten: entry.ten, pham: entry.pham, elems: entry.elems, cat: entry.cat }, nv, ctx);

          const acts = document.createElement('div');
          acts.className = 'kbvk-item-actions';
          const btnTake1 = document.createElement('button');
          btnTake1.className = 'kbvk-qbtn'; btnTake1.textContent = '⬅ Rút 1';
          btnTake1.onclick = () => {
            entry.h.khoObj[entry.rawKey] = entry.qty - 1;
            if (entry.h.khoObj[entry.rawKey] <= 0) delete entry.h.khoObj[entry.rawKey];
            nv.tuiDo[entry.rawKey] = (Number(nv.tuiDo[entry.rawKey]) || 0) + 1;
            showToast(`⬅ Đã rút 1 ${entry.ten} về túi đồ!`);
            refreshKho();
          };
          const btnTakeAll = document.createElement('button');
          btnTakeAll.className = 'kbvk-add-one'; btnTakeAll.textContent = '⬅ Rút hết';
          btnTakeAll.onclick = () => {
            delete entry.h.khoObj[entry.rawKey];
            nv.tuiDo[entry.rawKey] = (Number(nv.tuiDo[entry.rawKey]) || 0) + entry.qty;
            showToast(`⬅ Đã rút ${entry.qty} ${entry.ten} về túi đồ!`);
            refreshKho();
          };
          acts.append(btnTake1, btnTakeAll);
          row.append(left, acts);
          listBox.appendChild(row);
        });
      }
      note.textContent = `Hiển thị ${Math.min(120, rows.length)}/${rows.length} món trong kho Động phủ · Rút trực tiếp về túi đồ không cần chạy về.`;
    }
    inpS.oninput = () => { UI_STATE.havenStorageSearch = inpS.value; refreshKho(); };
    body.appendChild(listBox);
    footer.append(note);
    refreshKho();
  }
  // ==================== TAB 6: TÔNG MÔN CHUYÊN SÂU (PHÁT TRIỂN · NHÂN SỰ · NGOẠI GIAO · KHO TÔNG) ====================
  function renderTabSect(body, footer, ctx, run, nv, meta) {
    const tm = run && run.tongMon;
    if (!tm || !tm.slot) {
      const ban = document.createElement('div');
      ban.className = 'kbvk-banner warn';
      ban.innerHTML = '<div><b>🏯 Chưa gia nhập Tông Môn nào.</b><br>Hãy vào một tông môn hoặc tự lập tông trước, rồi quay lại đây quản trị & phát triển.</div>';
      const btnFind = document.createElement('button');
      btnFind.className = 'kbvk-add-one';
      btnFind.textContent = '🧭 Tìm Tông Môn';
      btnFind.onclick = () => { UI_STATE.tab = 'radar_npc'; UI_STATE.radarSub = 'sects'; renderModal(); };
      ban.appendChild(btnFind);
      body.appendChild(ban);
      footer.innerHTML = '<div class="kbvk-note">Hỗ trợ cả đệ tử lẫn Chưởng môn / Tự lập tông.</div>';
      return;
    }

    const slot = tm.slot;
    const sectName = resolvePlaceName(run, ctx, slot);
    const fLive = (run.factionLive && run.factionLive[slot]) || null;
    const FL = C('world/faction_life');
    const FS = C('world/faction_state');
    const PS = C('progress/sect');
    const SL = C('progress/sect_law');
    const SS = C('admin/self_sect');
    const WF = C('world/faction');
    const FR = C('world/faction_rel');
    const WP = C('admin/war_power');
    const WE = C('admin/war_end');
    const AWAR = C('admin/war');
    const AV = C('admin/vassal');
    const AC = C('admin/core');
    const AS = C('admin/stats');
    const AW = C('admin/works');
    const AO = C('admin/office');
    const AWS = C('admin/workshop');
    const AGD = C('admin/goods');
    const AB = C('admin/branch');
    const AH = C('admin/holding');
    const ACN = C('admin/council');
    const AFEST = C('admin/festival');
    const AG = C('admin/guest');
    const SR = C('progress/sect_realm');
    const PSTOR = C('progress/sect_storage');

    // Tìm khóa quản trị (admin key) của Tông Môn nếu người chơi đang nắm quyền
    const sectAdmSt = (run.admin && run.admin[slot]) || null;
    const ownAdm = AC && typeof AC.ownAdmin === 'function' ? safe(() => AC.ownAdmin(ctx), null) : null;
    const headAdm = AC && typeof AC.headAdmin === 'function' ? safe(() => AC.headAdmin(ctx), null) : null;
    const admKey = sectAdmSt ? slot : ((ownAdm && (ownAdm.key === slot || ownAdm === slot)) ? slot : ((headAdm && (headAdm.key === slot || headAdm === slot)) ? slot : null));
    const admObj = admKey ? ((run.admin && run.admin[admKey]) || (ownAdm && ownAdm.st) || (headAdm && headAdm.st) || {}) : null;

    const getSectStorageObj = () => {
      if (tm.storage && typeof tm.storage === 'object') return tm.storage;
      if (PSTOR && typeof PSTOR.sectStorageAt === 'function') {
        const s = safe(() => PSTOR.sectStorageAt(ctx, slot), null);
        if (s && typeof s === 'object') return s;
      }
      return {};
    };
    const stoCount = Object.values(getSectStorageObj()).filter((q) => Number(q) > 0).length;

    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'overview', label: '🏛 Phát Triển & Nội Vụ' },
      { id: 'members', label: '👥 Nhân Sự & Chiêu Mộ' },
      { id: 'diplomacy', label: '🕊 Ngoại Giao & Chư Hầu' },
      { id: 'storage', label: `📦 Kho Tông (${stoCount})` }
    ].forEach((s) => {
      const b = document.createElement('button');
      b.className = 'kbvk-chip' + (UI_STATE.sectSub === s.id ? ' active' : '');
      b.textContent = s.label;
      b.onclick = () => { UI_STATE.sectSub = s.id; renderModal(); };
      rowSub.appendChild(b);
    });
    const btnGoHome = document.createElement('button');
    btnGoHome.className = 'kbvk-qbtn';
    btnGoHome.style.marginLeft = 'auto';
    btnGoHome.textContent = '📍 Bay về Tông';
    btnGoHome.onclick = () => focusSlotOnGameMap(slot, sectName);
    rowSub.appendChild(btnGoHome);
    body.appendChild(rowSub);

    // ==================== SUB-TAB 1: PHÁT TRIỂN & NỘI VỤ ====================
    if (UI_STATE.sectSub === 'overview') {
      const siSelf = WF && typeof WF.sectInfo === 'function' ? safe(() => WF.sectInfo(ctx, slot), null) : null;
      const wInfoSelf = safe(() => ctx && ctx.world && ctx.world.info(slot), null);
      const curTier = (FS && typeof FS.currentTier === 'function' && (safe(() => FS.currentTier(ctx, slot), null) ?? safe(() => FS.currentTier(ctx.world, slot), null)))
        ?? (fLive && (fLive.tier ?? fLive.bac))
        ?? (siSelf && (siSelf.tier ?? siSelf.bac ?? (siSelf.place && (siSelf.place.tier ?? siSelf.place.bac))))
        ?? (wInfoSelf && (wInfoSelf.tier ?? wInfoSelf.bac))
        ?? null;
      const rawTierLbl = (FL && typeof FL.tierName === 'function' && curTier != null) ? safe(() => FL.tierName(curTier), null) : null;
      const tierLbl = rawTierLbl || (typeof curTier === 'number' ? `Bậc ${curTier}` : (curTier || (wInfoSelf && wInfoSelf.loai) || 'Tông môn'));
      const curP = fLive ? Math.round(Number(fLive.p) || 0) : 0;
      const pName = (FL && typeof FL.prosperityName === 'function') ? safe(() => FL.prosperityName(curP), '') : '';

      const rawGuilt = (SL && typeof SL.guiltOf === 'function') ? safe(() => SL.guiltOf(ctx), 0) : 0;
      let guiltNum = 0;
      let guiltLabel = '0 (Trong sạch)';
      if (typeof rawGuilt === 'number') {
        guiltNum = rawGuilt;
        guiltLabel = guiltNum > 0 ? String(guiltNum) : '0 (Trong sạch)';
      } else if (rawGuilt && typeof rawGuilt === 'object') {
        const gPts = rawGuilt.points ?? rawGuilt.total ?? rawGuilt.score ?? rawGuilt.guilt ?? rawGuilt.diem ?? rawGuilt.count ?? rawGuilt.muc;
        if (typeof gPts === 'number') guiltNum = gPts;
        else if (Array.isArray(rawGuilt.list)) guiltNum = rawGuilt.list.length;
        else if (Array.isArray(rawGuilt.items)) guiltNum = rawGuilt.items.length;
        else {
          guiltNum = Object.values(rawGuilt).reduce((acc, v) => acc + (typeof v === 'number' ? v : 0), 0);
        }
        const gName = rawGuilt.ten || rawGuilt.label || rawGuilt.name || rawGuilt.levelName || '';
        guiltLabel = guiltNum > 0 ? `${guiltNum}${gName ? ' (' + gName + ')' : ''}` : (gName || '0 (Trong sạch)');
      } else if (typeof rawGuilt === 'string' && rawGuilt.trim()) {
        guiltLabel = rawGuilt.trim();
        guiltNum = 1;
      }
      const yrsExpel = (PS && typeof PS.yearsUntilExpelled === 'function') ? safe(() => PS.yearsUntilExpelled(ctx), null) : null;

      const pills = document.createElement('div');
      pills.className = 'kbvk-km-pills';
      pills.innerHTML = `
        <div class="kbvk-km-pill"><span>🏯 ${sectName}</span><b>${tierLbl}</b></div>
        <div class="kbvk-km-pill"><span>📈 Phồn thịnh</span><b>${curP}${pName ? ' · ' + pName : ''}</b></div>
        <div class="kbvk-km-pill"><span>👑 Cấp bậc · Công tích</span><b>Bậc ${tm.capBac ?? 0} · ${fmtNumVi(tm.congTich || 0)}</b></div>`;
      body.appendChild(pills);

      const statusBan = document.createElement('div');
      statusBan.className = 'kbvk-banner ' + ((guiltNum > 0 || tm.daCanhBao) ? 'warn' : 'ok');
      const expTxt = typeof yrsExpel === 'number' ? `Hạn vắng mặt còn ~${yrsExpel.toFixed(1)} năm` : 'Không giới hạn vắng mặt';
      statusBan.innerHTML = `<div><b>Trạng thái cá nhân:</b> Cống hiến ${fmtNumVi(nv.congHien || 0)} · Tội lỗi: <b>${guiltLabel}</b>${tm.daCanhBao ? ' (Đã cảnh báo)' : ''} · ${expTxt}</div>`;
      body.appendChild(statusBan);

      const secSelf = document.createElement('div');
      secSelf.className = 'kbvk-sec-title';
      secSelf.textContent = '⚡ Thao Tác Nhanh Cho Bản Thân';
      body.appendChild(secSelf);

      const rowSelf = document.createElement('div');
      rowSelf.className = 'kbvk-row';

      const btnMaxSelf = document.createElement('button');
      btnMaxSelf.className = 'kbvk-add-one';
      btnMaxSelf.textContent = '👑 Max Cấp Bậc & +100k Công Tích';
      btnMaxSelf.onclick = () => {
        saveUndoSnapshot(nv, meta, 'Max cấp bậc & công tích tông môn', run);
        tm.capBac = Math.max(4, Number(tm.capBac) || 0);
        if (PS && typeof PS.changeContribution === 'function') {
          safe(() => PS.changeContribution(ctx, 100000));
        } else {
          tm.congTich = (Number(tm.congTich) || 0) + 100000;
        }
        nv.congHien = (Number(nv.congHien) || 0) + 100000;
        showToast('👑 Đã nâng bậc 4, +100k công tích & +100k cống hiến!');
        renderModal();
      };

      const btnClearGuilt = document.createElement('button');
      btnClearGuilt.className = 'kbvk-qbtn';
      btnClearGuilt.textContent = '🕊 Xóa Tội Lỗi & Hạn Vắng Mặt';
      btnClearGuilt.onclick = () => {
        tm.daCanhBao = false;
        tm.guiltYear = 0;
        if ('guilt' in tm) tm.guilt = 0;
        if (Array.isArray(tm.guiltLog)) tm.guiltLog = [];
        if (typeof run.nam === 'number') tm.namVe = run.nam;
        showToast('🕊 Đã xóa sạch tội lỗi, cảnh báo & gia hạn ngày về tông!');
        renderModal();
      };

      const btnResetCd = document.createElement('button');
      btnResetCd.className = 'kbvk-qbtn';
      btnResetCd.textContent = '♻ Reset Hồi Chiêu Bổng Lộc / Tiến Cử / Nhiệm Vụ';
      btnResetCd.onclick = () => {
        tm.namBongLoc = 0;
        tm.recommendYear = 0;
        tm.dutyNext = 0;
        tm.incidentYear = 0;
        showToast('♻ Đã reset hồi chiêu Bổng lộc, Tiến cử & Nhiệm vụ tông!');
        renderModal();
      };

      rowSelf.append(btnMaxSelf, btnClearGuilt, btnResetCd);
      body.appendChild(rowSelf);

      const secBoost = document.createElement('div');
      secBoost.className = 'kbvk-sec-title';
      secBoost.textContent = '🏛 Phát Triển, Bí Cảnh & Đại Hội Tông Môn';
      body.appendChild(secBoost);

      const rowBoost = document.createElement('div');
      rowBoost.className = 'kbvk-row';

      const btnBump20 = document.createElement('button');
      btnBump20.className = 'kbvk-add-one';
      btnBump20.textContent = '📈 +20 Phồn Thịnh';
      btnBump20.onclick = () => {
        let ok = false;
        if (FL && typeof FL.bumpProsperity === 'function') {
          try { FL.bumpProsperity(ctx, slot, 20); ok = true; } catch (_) {}
        }
        if (!ok && fLive) { fLive.p = Math.min(100, (Number(fLive.p) || 0) + 20); ok = true; }
        showToast(ok ? '📈 Đã tăng +20 độ phồn thịnh cho tông môn!' : '❌ Không thể cập nhật độ phồn thịnh.');
        renderModal();
      };

      const btnMaxP = document.createElement('button');
      btnMaxP.className = 'kbvk-add-one';
      btnMaxP.textContent = '🔥 Max Phồn Thịnh (100)';
      btnMaxP.onclick = () => {
        if (fLive) {
          const delta = Math.max(0, 100 - (Number(fLive.p) || 0));
          if (FL && typeof FL.bumpProsperity === 'function' && delta > 0) safe(() => FL.bumpProsperity(ctx, slot, delta));
          fLive.p = Math.max(100, Number(fLive.p) || 0);
          showToast('🔥 Đã đẩy Phồn thịnh tông môn lên 100!');
          renderModal();
        } else showToast('❌ Không tìm thấy dữ liệu factionLive của tông.');
      };

      const btnTierUp = document.createElement('button');
      btnTierUp.className = 'kbvk-qbtn';
      btnTierUp.textContent = '⬆ Thăng Bậc Tông Môn';
      btnTierUp.onclick = () => {
        if (!FL || typeof FL.changeTier !== 'function' || !FL.tierLadder) {
          showToast('❌ Game không mở hàm changeTier cho tông này.');
          return;
        }
        const ladder = typeof FL.tierLadder === 'function' ? safe(() => FL.tierLadder(ctx, slot), null) : FL.tierLadder;
        if (Array.isArray(ladder) && curTier != null) {
          const idx = ladder.indexOf(curTier);
          if (idx >= 0 && idx < ladder.length - 1) {
            try {
              FL.changeTier(ctx, slot, ladder[idx + 1]);
              showToast(`⬆ Đã thăng bậc tông môn lên ${FL.tierName ? FL.tierName(ladder[idx + 1]) : ladder[idx + 1]}!`);
              renderModal();
              return;
            } catch (e) { showToast('❌ Lỗi thăng bậc: ' + e.message); return; }
          }
          showToast('🏆 Tông môn đã ở bậc cao nhất trong nhánh!');
        } else {
          showToast('⚠ Không xác định được bậc kế tiếp của tông này.');
        }
      };

      const btnFillSeats = document.createElement('button');
      btnFillSeats.className = 'kbvk-qbtn';
      btnFillSeats.textContent = '👥 Lấp Đầy Ghế Trống';
      btnFillSeats.onclick = () => {
        let ran = false;
        if (SS && typeof SS.fillToGrowth === 'function') { safe(() => { SS.fillToGrowth(ctx, slot); ran = true; }); }
        if (WF && typeof WF.refillSeats === 'function') { safe(() => { WF.refillSeats(ctx, slot); ran = true; }); }
        showToast(ran ? '👥 Đã kích hoạt lấp đầy ghế trưởng lão & đệ tử trống!' : '⚠ Không gọi được hàm lấp ghế.');
        renderModal();
      };

      if (SR && typeof SR.enterSectRealm === 'function') {
        const btnRealm = document.createElement('button');
        btnRealm.className = 'kbvk-qbtn';
        btnRealm.textContent = '🌌 Vào Bí Cảnh Tông';
        btnRealm.onclick = () => {
          const blk = typeof SR.sectRealmBlock === 'function' ? safe(() => SR.sectRealmBlock(ctx), null) : null;
          if (typeof blk === 'string' && blk.trim()) {
            showToast('⚠ Bí cảnh tông: ' + blk);
            return;
          }
          try { SR.enterSectRealm(ctx); showToast('🌌 Đã tiến vào Bí cảnh tông môn!'); closeModal(); }
          catch (e) { showToast('⚠ Chưa mở hoặc không đủ điều kiện vào Bí cảnh: ' + (e.message || e)); }
        };
        rowBoost.appendChild(btnRealm);
      }

      if (AFEST && typeof AFEST.openFestival === 'function' && admKey) {
        const btnFest = document.createElement('button');
        btnFest.className = 'kbvk-qbtn';
        btnFest.textContent = '🎪 Mở Đại Hội Tông';
        btnFest.onclick = () => {
          const blk = typeof AFEST.festivalBlock === 'function' ? safe(() => AFEST.festivalBlock(ctx, admKey), null) : null;
          if (typeof blk === 'string' && blk.trim()) { showToast('⚠ Đại hội: ' + blk); return; }
          try { AFEST.openFestival(ctx, admKey); showToast('🎪 Đã mở Đại hội tông môn!'); renderModal(); }
          catch (e) { showToast('⚠ Không mở được Đại hội: ' + (e.message || e)); }
        };
        rowBoost.appendChild(btnFest);
      }

      rowBoost.append(btnBump20, btnMaxP, btnTierUp, btnFillSeats);
      body.appendChild(rowBoost);

      // ===== NỘI VỤ CHƯỞNG MÔN (NGÂN KHỐ · CÔNG TRÌNH · CÔNG XƯỞNG · HỘI NGHỊ) =====
      if (admKey && admObj) {
        const treasuryVal = (AS && typeof AS.wealthOf === 'function' ? safe(() => AS.wealthOf(ctx, admKey), null) : null)
          ?? (typeof admObj.treasury === 'number' ? admObj.treasury : (typeof admObj.nganKho === 'number' ? admObj.nganKho : 0));

        const secAdm = document.createElement('div');
        secAdm.className = 'kbvk-sec-title';
        secAdm.textContent = '👑 Nội Vụ Chưởng Môn (Ngân Khố, Công Trình, Công Xưởng & Hội Nghị)';
        body.appendChild(secAdm);

        const treBan = document.createElement('div');
        treBan.className = 'kbvk-banner ok';
        const openMatters = ACN && typeof ACN.openMatters === 'function' ? (safe(() => ACN.openMatters(ctx, admKey), []) || []) : [];
        const matterCnt = Array.isArray(openMatters) ? openMatters.length : 0;
        treBan.innerHTML = `<div><b>💰 Ngân khố tông:</b> ${fmtNumVi(treasuryVal)} Linh thạch · <b>📜 Sự vụ chờ duyệt:</b> ${matterCnt}</div>`;

        const btnPump = document.createElement('button');
        btnPump.className = 'kbvk-add-one';
        btnPump.textContent = '💰 +100.000 Ngân khố';
        btnPump.onclick = () => {
          let ok = false;
          if (AS && typeof AS.depositTreasury === 'function') {
            try { const r = AS.depositTreasury(ctx, admKey, 100000); if (r !== false && typeof r !== 'string') ok = true; } catch (_) {}
          }
          if (!ok) {
            if (typeof admObj.treasury === 'number') admObj.treasury += 100000;
            else if (typeof admObj.nganKho === 'number') admObj.nganKho += 100000;
            else admObj.treasury = (Number(admObj.treasury) || 0) + 100000;
          }
          if (AS && typeof AS.syncAdmin === 'function') safe(() => AS.syncAdmin(ctx, admKey));
          showToast('💰 Đã bơm +100.000 Linh thạch vào Ngân khố tông môn!');
          renderModal();
        };
        treBan.appendChild(btnPump);
        body.appendChild(treBan);

        const rowAdm = document.createElement('div');
        rowAdm.className = 'kbvk-row';
        const trySectAdm = (mod, fnName, label) => {
          if (!mod || typeof mod[fnName] !== 'function') { showToast(`⚠ Thiếu hàm ${fnName}.`); return; }
          let ok = false;
          for (const t of [() => mod[fnName](ctx, admKey), () => mod[fnName](ctx, admObj), () => mod[fnName](ctx)]) {
            try { const r = t(); if (r !== false && typeof r !== 'string') { ok = true; break; } } catch (_) {}
          }
          showToast(ok ? `✅ Đã thực hiện: ${label}!` : `⚠ Chưa có mục đang chờ cho: ${label}.`);
          renderModal();
        };

        const bWorks = document.createElement('button');
        bWorks.className = 'kbvk-qbtn'; bWorks.textContent = '⚡ Xây Xong Công Trình';
        bWorks.onclick = () => {
          if (admObj.building && typeof admObj.building === 'object') admObj.building.doneYear = Number(run.nam) || 0;
          if (Array.isArray(admObj.works)) admObj.works.forEach((w) => { if (w && w.doneYear) w.doneYear = Number(run.nam) || 0; });
          trySectAdm(AW, 'completeWorks', 'Hoàn thành công trình tông');
        };

        const bOff = document.createElement('button');
        bOff.className = 'kbvk-qbtn'; bOff.textContent = '👥 Tự Xếp Chức Vụ';
        bOff.onclick = () => trySectAdm(AO, 'autoAssignOffices', 'Tự bổ nhiệm chức vụ');

        const bWs = document.createElement('button');
        bWs.className = 'kbvk-qbtn'; bWs.textContent = '⚒ Xong Công Xưởng';
        bWs.onclick = () => {
          if (AWS && typeof AWS.runWorkshops === 'function') safe(() => AWS.runWorkshops(ctx, admKey));
          trySectAdm(AWS, 'finishWorkshops', 'Hoàn thành Công xưởng');
        };

        const bGoods = document.createElement('button');
        bGoods.className = 'kbvk-qbtn'; bGoods.textContent = '📦 Bán Sạch Hàng Tồn';
        bGoods.onclick = () => {
          if (AGD && typeof AGD.produceGoods === 'function') safe(() => AGD.produceGoods(ctx, admKey));
          trySectAdm(AGD, 'sellAllGoods', 'Bán sạch Hàng hóa tồn kho');
        };

        const bBr = document.createElement('button');
        bBr.className = 'kbvk-qbtn'; bBr.textContent = '🏪 Xong Phân Điếm & Sản Nghiệp';
        bBr.onclick = () => {
          let ran = false;
          if (AB && typeof AB.completeBranches === 'function') safe(() => { AB.completeBranches(ctx, admKey); ran = true; });
          if (AH && typeof AH.completeClaims === 'function') safe(() => { AH.completeClaims(ctx, admKey); ran = true; });
          showToast(ran ? '🏪 Đã hoàn thành Phân điếm & Sản nghiệp!' : '⚠ Không có mục đang chờ.');
          renderModal();
        };

        const bCouncil = document.createElement('button');
        bCouncil.className = 'kbvk-add-one'; bCouncil.textContent = `📜 Tự Duyệt Hội Nghị (${matterCnt})`;
        bCouncil.disabled = matterCnt === 0 || !(ACN && typeof ACN.autoResolveMatter === 'function');
        bCouncil.onclick = () => {
          let done = 0;
          openMatters.forEach((m) => {
            try {
              const mid = typeof m === 'string' ? m : (m && (m.id || m.key));
              if (mid) { ACN.autoResolveMatter(ctx, admKey, mid); done++; }
            } catch (_) {}
          });
          showToast(done > 0 ? `📜 Đã tự duyệt ${done} sự vụ Hội nghị!` : '⚠ Không duyệt được sự vụ nào.');
          renderModal();
        };

        rowAdm.append(bWorks, bOff, bWs, bGoods, bBr, bCouncil);
        body.appendChild(rowAdm);
      }

      footer.innerHTML = `<div class="kbvk-note">Tông môn hiện tại: <b>${sectName}</b> (${slot})${admKey ? ' · Đang nắm quyền Chưởng môn' : ''} · Nhớ bấm Lưu tiến trình game.</div>`;
    }

    // ==================== SUB-TAB 2: NHÂN SỰ & CHIÊU MỘ THIÊN KIÊU ====================
    else if (UI_STATE.sectSub === 'members') {
      const npcMap = (run.npc && typeof run.npc === 'object') ? run.npc : {};
      const locFn = fn('character/npc_place', 'npcLocation');

      const rowMode = document.createElement('div');
      rowMode.className = 'kbvk-row';
      [
        { id: 'in', label: '👥 Thành Viên Trong Tông' },
        { id: 'recruit', label: '✨ Chiêu Mộ Thiên Kiêu Ngoài Thế Giới' }
      ].forEach((m) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.sectMemberMode === m.id ? ' active' : '');
        b.textContent = m.label;
        b.onclick = () => { UI_STATE.sectMemberMode = m.id; renderModal(); };
        rowMode.appendChild(b);
      });
      body.appendChild(rowMode);

      if (UI_STATE.sectMemberMode === 'recruit') {
        const rowRS = document.createElement('div');
        rowRS.className = 'kbvk-row';
        rowRS.innerHTML = '<div class="kbvk-label">Tìm nhân tài:</div>';
        const inpR = document.createElement('input');
        inpR.type = 'text'; inpR.className = 'kbvk-input'; inpR.style.flex = '1';
        inpR.placeholder = 'Tìm NPC ngoài tông (tự ưu tiên Thiên linh căn, Thể chất hiếm, Cảnh giới cao)...';
        inpR.value = UI_STATE.sectRecruitSearch;
        rowRS.appendChild(inpR);
        body.appendChild(rowRS);

        const recList = document.createElement('div');
        recList.className = 'kbvk-list'; recList.style.maxHeight = '290px';
        const note = document.createElement('div');
        note.className = 'kbvk-note';

        function refreshRecruit() {
          recList.innerHTML = '';
          const arr = [];
          Object.keys(npcMap).forEach((id) => {
            const n = npcMap[id];
            if (!n || n.song === false) return;
            if (n.tongMon === slot || n.faction === slot || n.sect === slot || n.theLuc === slot) return;
            const ten = String(n.ten || n.name || id);
            if (!matchSearch(UI_STATE.sectRecruitSearch, ten, id, n.theChat)) return;
            const cg = Number(n.canhGioi) || 0;
            const rootScore = (n.linhCan && n.linhCan.pham === 'thien' ? 35 : (n.linhCan && n.linhCan.pham === 'bien_di' ? 22 : 0)) + (isRarePhysique(n.theChat) ? 25 : 0);
            arr.push({ id, n, ten, cg, age: getNpcAge(run, n), score: rootScore + cg * 15 });
          });
          arr.sort((a, b) => (b.score - a.score) || (b.cg - a.cg) || a.ten.localeCompare(b.ten, 'vi'));
          if (arr.length === 0) {
            recList.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy NPC phù hợp.</div>';
          } else {
            arr.slice(0, 50).forEach((c) => {
              const r = document.createElement('div');
              r.className = 'kbvk-item';
              const lc = c.n.linhCan && Array.isArray(c.n.linhCan.he) ? `${c.n.linhCan.pham || ''} (${c.n.linhCan.he.join('/')})` : 'Chưa rõ';
              const tc = c.n.theChat ? ` · ${c.n.theChat.replace('the_chat.', '')}` : '';
              r.innerHTML = `<div><b>${c.ten}</b> <span class="kbvk-item-meta">· ${REALM_LABELS[c.cg] || ('CG ' + c.cg)}${c.age !== null ? ' · ' + c.age + 't' : ''} · ${lc}${tc}</span></div>`;

              const acts = document.createElement('div');
              acts.className = 'kbvk-item-actions';

              const bRec = document.createElement('button');
              bRec.className = 'kbvk-add-one'; bRec.textContent = '➕ Chiêu mộ';
              bRec.onclick = () => {
                let ok = false;
                if (SS && typeof SS.inviteMember === 'function') {
                  for (const t of [() => SS.inviteMember(ctx, slot, c.id), () => SS.inviteMember(ctx, c.id), () => SS.inviteMember(ctx, slot, c.n)]) {
                    try { const res = t(); if (res !== false && typeof res !== 'string') { ok = true; break; } } catch (_) {}
                  }
                }
                if (!ok) {
                  c.n.tongMon = slot;
                  c.n.theLuc = slot;
                  c.n.haoCam = Math.max(85, Number(c.n.haoCam) || 0);
                  c.n.chuaGap = false;
                }
                showToast(`🏯 Đã chiêu mộ ${c.ten} gia nhập ${sectName}!`);
                refreshRecruit();
              };

              if (AG && typeof AG.inviteGuest === 'function' && admKey) {
                const bGuest = document.createElement('button');
                bGuest.className = 'kbvk-qbtn'; bGuest.textContent = '⚔ Khách khanh';
                bGuest.onclick = () => {
                  let ok = false;
                  for (const t of [() => AG.inviteGuest(ctx, admKey, c.id), () => AG.inviteGuest(ctx, c.id)]) {
                    try { const res = t(); if (res !== false && typeof res !== 'string') { ok = true; break; } } catch (_) {}
                  }
                  showToast(ok ? `⚔ Đã mời ${c.ten} làm Khách khanh!` : `⚠ Game từ chối mời Khách khanh (chưa đủ cảnh giới hoặc đầy ghế).`);
                  refreshRecruit();
                };
                acts.appendChild(bGuest);
              }
              acts.appendChild(bRec);
              r.append(acts);
              recList.appendChild(r);
            });
          }
          note.textContent = `Hiển thị top ${Math.min(50, arr.length)}/${arr.length} nhân tài ngoài tông · Ưu tiên Thiên linh căn & Thể chất hiếm.`;
        }
        inpR.oninput = () => { UI_STATE.sectRecruitSearch = inpR.value; refreshRecruit(); };
        body.appendChild(recList);
        footer.append(note);
        refreshRecruit();
        return;
      }

      const rowS = document.createElement('div');
      rowS.className = 'kbvk-row';
      rowS.innerHTML = '<div class="kbvk-label">Tìm thành viên:</div>';
      const inpM = document.createElement('input');
      inpM.type = 'text'; inpM.className = 'kbvk-input'; inpM.style.flex = '1';
      inpM.placeholder = 'Gõ tên trưởng lão, đệ tử trong tông...';
      inpM.value = UI_STATE.sectMemberSearch;
      rowS.appendChild(inpM);
      body.appendChild(rowS);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '275px';
      const countNote = document.createElement('div');
      countNote.className = 'kbvk-note';
      const btnGroup = document.createElement('div');
      btnGroup.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      const btnRejuvSect = document.createElement('button');
      btnRejuvSect.className = 'kbvk-qbtn';
      const btnHcSect = document.createElement('button');
      btnHcSect.className = 'kbvk-btn-primary';
      btnGroup.append(btnRejuvSect, btnHcSect);

      function getSectMembers() {
        const seen = new Set();
        const out = [];
        const addNpc = (id, n) => {
          if (!id || !n || typeof n !== 'object' || seen.has(id) || n.song === false) return;
          seen.add(id);
          const ten = String(n.ten || n.name || id);
          if (!matchSearch(UI_STATE.sectMemberSearch, ten, id, n.danhPhan)) return;
          out.push({ id, n, ten, cg: Number(n.canhGioi) || 0, hc: Number(n.haoCam) || 0 });
        };
        if (WF && typeof WF.factionMembers === 'function') {
          const fm = safe(() => WF.factionMembers(ctx, slot), null);
          if (Array.isArray(fm)) {
            fm.forEach((m) => {
              const mid = typeof m === 'string' ? m : (m && (m.id || m.npcId));
              const mObj = (mid && npcMap[mid]) || (typeof m === 'object' ? m : null);
              if (mid && mObj) addNpc(mid, mObj);
            });
          }
        }
        Object.keys(npcMap).forEach((id) => {
          const n = npcMap[id];
          if (!n || typeof n !== 'object') return;
          if (n.tongMon === slot || n.faction === slot || n.sect === slot || n.theLuc === slot) addNpc(id, n);
        });
        out.sort((a, b) => (b.cg - a.cg) || (b.hc - a.hc) || a.ten.localeCompare(b.ten, 'vi'));
        return out;
      }

      function refreshMembers() {
        const list = getSectMembers();
        listBox.innerHTML = '';
        if (list.length === 0) {
          listBox.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12.5px;">Chưa tìm thấy thành viên thực thể nào trong tông (hoặc hãy thử bấm Lấp Đầy Ghế Trống).</div>';
        } else {
          list.slice(0, UI_STATE.sectMemberLimit).forEach((entry) => {
            const { id, n, ten } = entry;
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const rName = REALM_LABELS[entry.cg] || ('CG ' + entry.cg);
            const age = getNpcAge(run, n);
            const ageTxt = age !== null ? ` · ${age}t` : '';
            const nSlot = locFn ? safe(() => locFn(ctx, n), null) : null;
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${ten}</b> <span class="kbvk-item-meta">· ${rName}${ageTxt} · HC <b style="color:#f472b6">${entry.hc}</b>${nSlot ? ' · 📍 ' + resolvePlaceName(run, ctx, nSlot) : ''}</span></div>`;

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            const btnUp = document.createElement('button');
            btnUp.className = 'kbvk-qbtn'; btnUp.textContent = '⬆ +1 CG';
            btnUp.onclick = () => { n.canhGioi = Math.min(5, (Number(n.canhGioi) || 0) + 1); n.tieuCanhGioi = 0; showToast(`🌟 ${ten} lên ${REALM_LABELS[n.canhGioi]}!`); refreshMembers(); };

            const btnHeal = document.createElement('button');
            btnHeal.className = 'kbvk-qbtn'; btnHeal.textContent = '💊 Chữa';
            btnHeal.title = 'Chữa thương, xóa tâm ma & xóa kháng đan';
            btnHeal.onclick = () => {
              n.thuongThe = 0;
              if (n.chiSo && typeof n.chiSo === 'object') n.chiSo.tam_ma = 0;
              clearNpcDrugResistance(n);
              showToast(`💊 Đã chữa thương & sạch kháng đan cho ${ten}!`);
              refreshMembers();
            };

            const btnRej = document.createElement('button');
            btnRej.className = 'kbvk-qbtn'; btnRej.textContent = '🌿 20t';
            btnRej.onclick = () => { rejuvenateNpc(run, n, 20); showToast(`🌿 Đã trẻ hóa ${ten} về 20 tuổi!`); refreshMembers(); };

            if (nSlot) {
              const btnGo = document.createElement('button');
              btnGo.className = 'kbvk-qbtn'; btnGo.textContent = '📍';
              btnGo.onclick = () => focusSlotOnGameMap(nSlot, resolvePlaceName(run, ctx, nSlot));
              acts.appendChild(btnGo);
            }

            const btnHc = document.createElement('button');
            btnHc.className = 'kbvk-add-one'; btnHc.textContent = '💖 100';
            btnHc.onclick = () => { n.haoCam = 100; showToast(`💖 Hảo cảm ${ten} = 100!`); refreshMembers(); };

            acts.append(btnUp, btnHeal, btnRej, btnHc);
            row.append(left, acts);
            listBox.appendChild(row);
          });
          if (list.length > UI_STATE.sectMemberLimit) {
            const moreBtn = document.createElement('button');
            moreBtn.className = 'kbvk-more-btn';
            moreBtn.textContent = `▾ Xem thêm 80 thành viên (${UI_STATE.sectMemberLimit}/${list.length})`;
            moreBtn.onclick = () => { UI_STATE.sectMemberLimit += 80; refreshMembers(); };
            listBox.appendChild(moreBtn);
          }
        }
        countNote.textContent = `Tìm thấy ${list.length} thành viên còn sống trong ${sectName}.`;
        btnRejuvSect.textContent = `🌿 Trẻ hóa cả tông (${list.length})`;
        btnRejuvSect.disabled = list.length === 0;
        btnRejuvSect.onclick = () => { list.forEach((e) => rejuvenateNpc(run, e.n, 20)); showToast(`🌿 Đã trẻ hóa ${list.length} thành viên về 20 tuổi!`); refreshMembers(); };

        btnHcSect.textContent = `💖 Max 100 cả tông (${list.length})`;
        btnHcSect.disabled = list.length === 0;
        btnHcSect.onclick = () => { list.forEach((e) => { e.n.haoCam = 100; }); showToast(`💖 Đã kéo hảo cảm 100 cho ${list.length} thành viên!`); refreshMembers(); };
      }

      inpM.oninput = () => { UI_STATE.sectMemberSearch = inpM.value; UI_STATE.sectMemberLimit = 80; refreshMembers(); };
      body.appendChild(listBox);
      footer.append(countNote, btnGroup);
      refreshMembers();
    }

    // ==================== SUB-TAB 3: NGOẠI GIAO, CHƯ HẦU & CHIẾN SỰ ====================
    else if (UI_STATE.sectSub === 'diplomacy') {
      const activeWar = WP && typeof WP.warOf === 'function' ? safe(() => WP.warOf(ctx, slot), null) : null;
      if (activeWar) {
        const warBan = document.createElement('div');
        warBan.className = 'kbvk-banner err';
        warBan.innerHTML = '<div><b>⚔ Tông môn đang có chiến tranh!</b> Bạn có thể ký hòa ước hoặc kết thúc thắng nhanh.</div>';
        const wActs = document.createElement('div');
        wActs.style.cssText = 'display:flex;gap:6px;flex-shrink:0;';
        if (WE && typeof WE.signPeace === 'function') {
          const btnPeace = document.createElement('button');
          btnPeace.className = 'kbvk-qbtn'; btnPeace.textContent = '🕊 Ký Hòa Ước';
          btnPeace.onclick = () => {
            try { WE.signPeace(ctx, activeWar); showToast('🕊 Đã ký hòa ước kết thúc chiến tranh!'); renderModal(); }
            catch (e) { showToast('❌ Lỗi ký hòa ước: ' + e.message); }
          };
          wActs.appendChild(btnPeace);
        }
        if (WE && typeof WE.winWar === 'function') {
          const btnWin = document.createElement('button');
          btnWin.className = 'kbvk-add-one'; btnWin.textContent = '🏆 Thắng Nhanh';
          btnWin.onclick = () => {
            try { WE.winWar(ctx, activeWar); showToast('🏆 Đã xử thắng chiến tranh!'); renderModal(); }
            catch (e) { showToast('❌ Lỗi xử thắng: ' + e.message); }
          };
          wActs.appendChild(btnWin);
        }
        warBan.appendChild(wActs);
        body.appendChild(warBan);
      }

      // Thanh quản lý Chư hầu nhanh (admin/vassal)
      const vassals = (AV && typeof AV.liveVassals === 'function' ? safe(() => AV.liveVassals(ctx, slot), null) : null)
        || (FR && typeof FR.vassalsOf === 'function' ? safe(() => FR.vassalsOf(ctx, slot), null) : null)
        || [];
      if (Array.isArray(vassals) && vassals.length > 0) {
        const vBan = document.createElement('div');
        vBan.className = 'kbvk-banner ok';
        vBan.innerHTML = `<div><b>🛡 Chư hầu hiện tại (${vassals.length}):</b> Quản lý trung thành & triều cống 1 chạm.</div>`;
        const btnMaxLoy = document.createElement('button');
        btnMaxLoy.className = 'kbvk-add-one';
        btnMaxLoy.textContent = '💖 Max Trung Thành Tất Cả';
        btnMaxLoy.onclick = () => {
          let ok = false;
          if (AV && typeof AV.bumpAllLoyalty === 'function') {
            try { AV.bumpAllLoyalty(ctx, slot, 100); ok = true; } catch (_) {}
          }
          if (!ok && AV && typeof AV.bumpLoyalty === 'function') {
            vassals.forEach((v) => {
              const vk = typeof v === 'string' ? v : (v && (v.key || v.id));
              if (vk) safe(() => { AV.bumpLoyalty(ctx, slot, vk, 100); ok = true; });
            });
          }
          showToast(ok ? `💖 Đã đẩy trung thành tối đa cho ${vassals.length} chư hầu!` : '⚠ Game không mở hàm tăng trung thành cho chư hầu này.');
          renderModal();
        };
        vBan.appendChild(btnMaxLoy);
        body.appendChild(vBan);
      }

      const rowF = document.createElement('div');
      rowF.className = 'kbvk-row';
      [
        { id: 'all', label: 'Tất cả quan hệ' },
        { id: 'enemy', label: '⚔ Thù địch' },
        { id: 'ally', label: '🤝 Đồng minh' },
        { id: 'vassal', label: '🛡 Chư hầu' }
      ].forEach((f) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.sectDipFilter === f.id ? ' active' : '');
        b.textContent = f.label;
        b.onclick = () => { UI_STATE.sectDipFilter = f.id; renderModal(); };
        rowF.appendChild(b);
      });
      const inpD = document.createElement('input');
      inpD.type = 'text'; inpD.className = 'kbvk-input'; inpD.style.flex = '1';
      inpD.placeholder = 'Tìm tên tông môn...';
      inpD.value = UI_STATE.sectDipSearch;
      rowF.appendChild(inpD);
      body.appendChild(rowF);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '275px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';

      const slotByFactionId = new Map();
      if (ctx && ctx.world && Array.isArray(ctx.world.slots)) {
        ctx.world.slots.forEach((sl) => {
          if (!sl || !sl.id) return;
          const info = safe(() => ctx.world.info(sl.id), null);
          const fId = (info && (info.faction || info.tongMon || info.theLuc || info.sect || info.id)) || sl.faction || sl.tongMon;
          if (fId && !slotByFactionId.has(fId)) slotByFactionId.set(fId, { slot: sl.id, ten: (info && info.ten) || sl.ten || '' });
        });
      }

      const resolveFactionDisplay = (other) => {
        const fo = run.factionLive && run.factionLive[other];
        const si = WF && typeof WF.sectInfo === 'function' ? safe(() => WF.sectInfo(ctx, other), null) : null;
        let mapSlot = (fo && (fo.slot || fo.home || fo.place))
          || (si && (si.slot || (si.place && si.place.slot)))
          || (slotByFactionId.get(other) && slotByFactionId.get(other).slot)
          || (safe(() => ctx && ctx.world && ctx.world.info(other), null) ? other : null);

        let name = (si && ((si.place && si.place.ten) || si.ten || si.name))
          || (fo && (fo.ten || fo.name))
          || (mapSlot ? resolvePlaceName(run, ctx, mapSlot) : '')
          || (slotByFactionId.get(other) && slotByFactionId.get(other).ten)
          || (run.noiChon && run.noiChon[other] && run.noiChon[other].ten)
          || (ctx && ctx.content && ctx.content.factions && safe(() => ctx.content.factions.get(other)?.ten, null))
          || '';

        if (!name || name === other) {
          const headName = fo && fo.head ? resolveNpcName(run, ctx, fo.head) : '';
          if (headName && headName !== 'Chưa rõ') {
            name = /gia_toc/i.test(other) ? `Gia tộc của ${headName}` : `Thế lực của ${headName}`;
          } else {
            name = other;
          }
        }
        return { name, mapSlot };
      };

      const relToVi = (relStr) => {
        if (/enemy|thu|foe|hostile|war/.test(relStr)) return 'Thù địch';
        if (/ally|dong_minh/.test(relStr)) return 'Đồng minh';
        if (/vassal|chu_hau/.test(relStr)) return 'Chư hầu';
        if (/lord|tong_chu|suzerain/.test(relStr)) return 'Tông chủ';
        if (/neutral|trung_lap/.test(relStr)) return 'Trung lập';
        return relStr;
      };

      function getDipList() {
        const out = [];
        const allKeys = Object.keys(run.factionLive || {}).filter((k) => k !== slot);
        allKeys.forEach((other) => {
          const rel = FR && typeof FR.getRel === 'function' ? safe(() => FR.getRel(ctx, slot, other), null) : null;
          const relStr = String(rel || 'neutral').toLowerCase();
          if (UI_STATE.sectDipFilter === 'enemy' && !/enemy|thu|foe|hostile/.test(relStr)) return;
          if (UI_STATE.sectDipFilter === 'ally' && !/ally|dong_minh/.test(relStr)) return;
          if (UI_STATE.sectDipFilter === 'vassal' && !/vassal|chu_hau|lord/.test(relStr)) return;
          const { name, mapSlot } = resolveFactionDisplay(other);
          const relVi = relToVi(relStr);
          if (!matchSearch(UI_STATE.sectDipSearch, name, other, relStr, relVi)) return;
          const p = Math.round(Number(run.factionLive[other] && run.factionLive[other].p) || 0);
          out.push({ other, name, mapSlot, rel: relStr, relVi, p });
        });
        out.sort((a, b) => ((a.rel !== 'neutral') - (b.rel !== 'neutral')) || (b.p - a.p));
        return out;
      }

      function refreshDip() {
        const list = getDipList();
        listBox.innerHTML = '';
        if (list.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không có tông môn nào khớp bộ lọc.</div>';
        } else {
          list.slice(0, 80).forEach((d) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const relColor = /enemy|thu|foe/.test(d.rel) ? '#f87171' : (/ally|dong_minh/.test(d.rel) ? '#4ade80' : (/vassal|chu_hau/.test(d.rel) ? '#38bdf8' : '#94a3b8'));
            const left = document.createElement('div');
            left.innerHTML = `<div><b>${d.name}</b> <span style="color:${relColor};font-weight:600;">[${d.relVi}]</span> <span class="kbvk-item-meta">· Lực ${d.p}</span></div>`;

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            if (FR && typeof FR.setRel === 'function') {
              const btnNeu = document.createElement('button');
              btnNeu.className = 'kbvk-qbtn'; btnNeu.textContent = '🕊 Trung lập';
              btnNeu.onclick = () => { safe(() => FR.setRel(ctx, slot, d.other, null)); showToast(`🕊 Đã đưa quan hệ với ${d.name} về Trung lập.`); refreshDip(); };

              const btnAlly = document.createElement('button');
              btnAlly.className = 'kbvk-add-one'; btnAlly.textContent = '🤝 Đồng minh';
              btnAlly.onclick = () => { safe(() => FR.setRel(ctx, slot, d.other, 'ally')); showToast(`🤝 Đã kết Đồng minh với ${d.name}!`); refreshDip(); };

              const btnVas = document.createElement('button');
              btnVas.className = 'kbvk-qbtn'; btnVas.textContent = '🛡 Chư hầu';
              btnVas.title = 'Thu phục làm Chư hầu (admin/vassal.addVassal / setRel)';
              btnVas.onclick = () => {
                let ok = false;
                if (AV && typeof AV.addVassal === 'function') {
                  try { AV.addVassal(ctx, slot, d.other); ok = true; } catch (_) {}
                }
                if (!ok) safe(() => { FR.setRel(ctx, slot, d.other, 'vassal'); ok = true; });
                showToast(`🛡 Đã thu ${d.name} làm Chư hầu!`);
                renderModal();
              };

              const btnWar = document.createElement('button');
              btnWar.className = 'kbvk-btn-del'; btnWar.textContent = '⚔ Chiến';
              btnWar.title = 'Tuyên chiến trực tiếp với thế lực này';
              btnWar.onclick = () => {
                if (!confirm(`Tuyên chiến với ${d.name}?`)) return;
                let ok = false;
                if (AWAR && typeof AWAR.declareWar === 'function') {
                  try { AWAR.declareWar(ctx, slot, d.other); ok = true; } catch (_) {}
                }
                if (!ok) safe(() => { FR.setRel(ctx, slot, d.other, 'enemy'); ok = true; });
                showToast(`⚔ Đã phát động chiến sự / thù địch với ${d.name}!`);
                renderModal();
              };

              acts.append(btnNeu, btnAlly, btnVas, btnWar);
            }
            if (d.mapSlot) {
              const btnGo = document.createElement('button');
              btnGo.className = 'kbvk-qbtn'; btnGo.textContent = '📍';
              btnGo.onclick = () => focusSlotOnGameMap(d.mapSlot, d.name);
              acts.appendChild(btnGo);
            }

            row.append(left, acts);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Hiển thị ${Math.min(80, list.length)}/${list.length} thế lực · Dùng world/faction_rel & admin/vassal chuẩn game.`;
      }

      inpD.oninput = () => { UI_STATE.sectDipSearch = inpD.value; refreshDip(); };
      body.appendChild(listBox);
      footer.append(note);
      refreshDip();
    }

    // ==================== SUB-TAB 4: KHO TÔNG MÔN TỪ XA ====================
    else {
      const stoObj = getSectStorageObj();
      const itemsMap = ctx && ctx.content && ctx.content.items;

      const rowS = document.createElement('div');
      rowS.className = 'kbvk-row';
      rowS.innerHTML = '<div class="kbvk-label">Tìm trong kho:</div>';
      const inpSt = document.createElement('input');
      inpSt.type = 'text'; inpSt.className = 'kbvk-input'; inpSt.style.flex = '1';
      inpSt.placeholder = 'Gõ tên vật phẩm trong kho tông môn...';
      inpSt.value = UI_STATE.sectStorageSearch;
      rowS.appendChild(inpSt);
      body.appendChild(rowS);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '295px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';
      const btnTakeAllFiltered = document.createElement('button');
      btnTakeAllFiltered.className = 'kbvk-btn-primary';

      function refreshSectStorage() {
        listBox.innerHTML = '';
        const rows = [];
        Object.entries(stoObj).forEach(([rawKey, qty]) => {
          const q = Number(qty) || 0;
          if (q <= 0) return;
          const base = idGoc(rawKey);
          const it = itemsMap && itemsMap.get(base);
          const ten = (it && it.ten) || rawKey;
          if (!matchSearch(UI_STATE.sectStorageSearch, ten, rawKey)) return;
          const pham = it ? (Number(it.pham_cap ?? it.pham) || 1) : 1;
          const elems = getObjElements(it);
          rows.push({ rawKey, base, qty: q, it, ten, pham, elems: elems.length ? elems : ['vo_sac'], cat: getItemCategory(base, it) });
        });
        rows.sort((a, b) => (b.pham - a.pham) || a.ten.localeCompare(b.ten, 'vi'));
        if (rows.length === 0) {
          listBox.innerHTML = '<div style="padding:16px;text-align:center;color:#64748b;font-size:12.5px;">Kho Tông Môn hiện đang trống hoặc không có món khớp từ khóa.</div>';
        } else {
          rows.slice(0, 120).forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const left = document.createElement('div');
            left.style.cssText = 'min-width:0;display:flex;align-items:center;gap:8px;cursor:help;';
            const thumb = createItemImgEl(entry.rawKey, entry.it, 26, GRADE_COLORS[entry.pham] || '#334155');
            if (thumb) left.appendChild(thumb);
            const txtWrap = document.createElement('div');
            txtWrap.innerHTML = `<div><b style="color:${GRADE_COLORS[entry.pham] || '#f1f5f9'}">${entry.ten}</b> <span class="kbvk-item-meta">×${entry.qty} · P${entry.pham} · ${TYPE_LABELS[entry.cat] || entry.cat}</span></div>`;
            left.appendChild(txtWrap);
            bindItemTooltip(left, { id: entry.rawKey, it: entry.it, ten: entry.ten, pham: entry.pham, elems: entry.elems, cat: entry.cat }, nv, ctx);

            const acts = document.createElement('div');
            acts.className = 'kbvk-item-actions';
            const b1 = document.createElement('button');
            b1.className = 'kbvk-qbtn'; b1.textContent = '⬅ Rút 1';
            b1.onclick = () => {
              stoObj[entry.rawKey] = entry.qty - 1;
              if (stoObj[entry.rawKey] <= 0) delete stoObj[entry.rawKey];
              nv.tuiDo[entry.rawKey] = (Number(nv.tuiDo[entry.rawKey]) || 0) + 1;
              showToast(`⬅ Đã rút 1 ${entry.ten} từ kho tông về túi!`);
              refreshSectStorage();
            };
            const bAll = document.createElement('button');
            bAll.className = 'kbvk-add-one'; bAll.textContent = '⬅ Rút hết';
            bAll.onclick = () => {
              delete stoObj[entry.rawKey];
              nv.tuiDo[entry.rawKey] = (Number(nv.tuiDo[entry.rawKey]) || 0) + entry.qty;
              showToast(`⬅ Đã rút ${entry.qty} ${entry.ten} từ kho tông về túi!`);
              refreshSectStorage();
            };
            acts.append(b1, bAll);
            row.append(left, acts);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Hiển thị ${Math.min(120, rows.length)}/${rows.length} loại đồ trong kho ${sectName}.`;
        btnTakeAllFiltered.textContent = `⬅ Rút tất cả (${rows.length} loại)`;
        btnTakeAllFiltered.disabled = rows.length === 0;
        btnTakeAllFiltered.onclick = () => {
          saveUndoSnapshot(nv, meta, `Rút ${rows.length} loại đồ từ kho tông`);
          rows.forEach((e) => {
            delete stoObj[e.rawKey];
            nv.tuiDo[e.rawKey] = (Number(nv.tuiDo[e.rawKey]) || 0) + e.qty;
          });
          showToast(`⬅ Đã rút toàn bộ ${rows.length} loại đồ từ kho tông về túi!`);
          renderModal();
        };
      }

      inpSt.oninput = () => { UI_STATE.sectStorageSearch = inpSt.value; refreshSectStorage(); };
      body.appendChild(listBox);
      footer.append(note, btnTakeAllFiltered);
      refreshSectStorage();
    }
  }

    // ==================== TAB 5: RADAR, ĐẠO LỮ & NPC ====================
  function renderTabRadarNpc(body, footer, ctx, run, nv) {
    const rowSub = document.createElement('div');
    rowSub.className = 'kbvk-row';
    [
      { id: 'events', label: '🗺 Sự Kiện & Đấu Giá' },
      { id: 'spots', label: '🐾 Bãi Quái & Dược' },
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
    } else if (UI_STATE.radarSub === 'spots') {
      const ES = C('world/enemy_spots');
      const rowMode = document.createElement('div');
      rowMode.className = 'kbvk-row';
      [
        { id: 'enemy', label: '👹 Bãi Yêu Thú / Quái' },
        { id: 'herb', label: '🌿 Bãi Linh Dược' }
      ].forEach((m) => {
        const b = document.createElement('button');
        b.className = 'kbvk-chip' + (UI_STATE.spotMode === m.id ? ' active' : '');
        b.textContent = m.label;
        b.onclick = () => { UI_STATE.spotMode = m.id; renderModal(); };
        rowMode.appendChild(b);
      });
      const inpSp = document.createElement('input');
      inpSp.type = 'text'; inpSp.className = 'kbvk-input'; inpSp.style.flex = '1';
      inpSp.placeholder = UI_STATE.spotMode === 'enemy' ? 'Tìm tên yêu thú / kẻ địch...' : 'Tìm tên linh dược / thảo mộc...';
      inpSp.value = UI_STATE.spotSearch;
      rowMode.appendChild(inpSp);
      body.appendChild(rowMode);

      const listBox = document.createElement('div');
      listBox.className = 'kbvk-list'; listBox.style.maxHeight = '315px';
      const note = document.createElement('div');
      note.className = 'kbvk-note';

      function resolveSpotSlot(res) {
        if (!res) return null;
        if (typeof res === 'string') return res;
        if (typeof res === 'object') return res.slot || res.slotId || res.id || (res.place && res.place.slot) || null;
        return null;
      }

      function refreshSpots() {
        listBox.innerHTML = '';
        const rows = [];
        if (UI_STATE.spotMode === 'enemy') {
          const enemiesMap = ctx && ctx.content && ctx.content.enemies;
          if (enemiesMap) {
            enemiesMap.forEach((en, id) => {
              if (!id || !en) return;
              const ten = String(en.ten || id);
              if (!matchSearch(UI_STATE.spotSearch, ten, id)) return;
              const raw = ES && typeof ES.enemySpot === 'function' ? safe(() => ES.enemySpot(ctx, id), null) : null;
              const slot = resolveSpotSlot(raw) || (ES && typeof ES.nearestHunt === 'function' ? resolveSpotSlot(safe(() => ES.nearestHunt(ctx, id), null)) : null);
              if (!slot) return;
              const cg = Number(en.canh_gioi ?? en.canhGioi ?? en.realm ?? 0);
              rows.push({ id, ten, slot, place: resolvePlaceName(run, ctx, slot), ty: getTravelYears(ctx, slot), meta: REALM_LABELS[cg] || ('CG ' + cg) });
            });
          }
        } else {
          const itemsMap = ctx && ctx.content && ctx.content.items;
          if (itemsMap) {
            itemsMap.forEach((it, id) => {
              if (!id || !it || (it.loai !== 'linh_duoc' && it.loai !== 'linh_qua')) return;
              const ten = String(it.ten || id);
              if (!matchSearch(UI_STATE.spotSearch, ten, id)) return;
              const raw = ES && typeof ES.herbSpot === 'function' ? safe(() => ES.herbSpot(ctx, id), null) : null;
              const slot = resolveSpotSlot(raw);
              if (!slot) return;
              const pham = Number(it.pham_cap ?? it.pham) || 1;
              rows.push({ id, ten, slot, place: resolvePlaceName(run, ctx, slot), ty: getTravelYears(ctx, slot), meta: `P${pham} ${GRADE_NAMES[pham] || ''}` });
            });
          }
        }
        rows.sort((a, b) => (a.ty ?? 1e9) - (b.ty ?? 1e9) || a.ten.localeCompare(b.ten, 'vi'));
        if (rows.length === 0) {
          listBox.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12.5px;">Không tìm thấy bãi phù hợp (thử gõ tên ngắn gọn hơn).</div>';
        } else {
          rows.slice(0, 80).forEach((r) => {
            const row = document.createElement('div');
            row.className = 'kbvk-item';
            const tyTxt = r.ty !== null ? ` · 🚶 ${fmtYears(r.ty)}` : '';
            row.innerHTML = `<div><b>${r.ten}</b> <span class="kbvk-item-meta">· ${r.meta} · 📍 ${r.place}${tyTxt}</span></div>`;
            const btnGo = document.createElement('button');
            btnGo.className = 'kbvk-add-one'; btnGo.textContent = '📍 Đi tới';
            btnGo.onclick = () => focusSlotOnGameMap(r.slot, r.place);
            row.appendChild(btnGo);
            listBox.appendChild(row);
          });
        }
        note.textContent = `Tìm thấy ${rows.length} điểm gần nhất qua world/enemy_spots (0.3.6h) · Sắp theo thời gian đi ngắn nhất.`;
      }
      inpSp.oninput = () => { UI_STATE.spotSearch = inpSp.value; refreshSpots(); };
      body.appendChild(listBox);
      footer.append(note);
      refreshSpots();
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
    const btnSoiFull = document.createElement('button');
    btnSoiFull.className = 'kbvk-qbtn'; btnSoiFull.textContent = '🔬 Soi Full API';
    btnSoiFull.title = 'Xuất toàn bộ danh sách module TT.core, run, nhanVat, meta để thiết kế tính năng mới';
    btnSoiFull.onclick = async () => {
      const st = TT_REF && typeof TT_REF.state === 'function' ? safe(() => TT_REF.state(), {}) : {};
      const r = st.run || {};
      const n = r.nhanVat || {};
      const m = st.meta || {};
      const lines = [
        `=== FULL API DUMP · Game ${(TT_REF && (TT_REF.gameVersion || TT_REF.version)) || '?'} ===`,
        'META KEYS: ' + Object.keys(m).join(', '),
        'RUN KEYS: ' + Object.keys(r).join(', '),
        'NHANVAT KEYS: ' + Object.keys(n).join(', '),
        'TT.game KEYS: ' + (TT_REF && TT_REF.game ? Object.keys(TT_REF.game).join(', ') : 'N/A'),
        '--- ALL TT.core MODULES ---'
      ];
      if (TT_REF && TT_REF.core) {
        Object.keys(TT_REF.core).sort().forEach((k) => {
          const mod = TT_REF.core[k];
          if (mod && typeof mod === 'object') lines.push(`${k}: ${Object.keys(mod).join(', ')}`);
        });
      }
      const txt = lines.join('\n');
      try { await navigator.clipboard.writeText(txt); showToast(`🔬 Đã copy ${Object.keys((TT_REF && TT_REF.core) || {}).length} module API!`); }
      catch (_) { prompt('Copy Full API:', txt); }
    };
    const btnCopyDiag = document.createElement('button');
    btnCopyDiag.className = 'kbvk-add-one'; btnCopyDiag.textContent = '📋 Copy báo lỗi API';
    btnCopyDiag.onclick = async () => {
      const txt = buildDiagnosticText();
      try { await navigator.clipboard.writeText(txt); showToast('📋 Đã chép báo lỗi API!'); }
      catch (_) { prompt('Copy đoạn báo lỗi API:', txt); }
    };
    rowApiBtns.append(btnRescan, btnCopyDiag, btnSoiFull);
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
          if (cfg.grandchildMult && cfg.grandchildMult > 1) applyGrandchildFactor(cfg.grandchildMult);
          const curCtx = getContext();
          if (curCtx.run || curCtx.nv) {
            const fixedCnt = sanitizeHavenKnown(curCtx.run, curCtx.nv);
            if (fixedCnt > 0) showToast(`🛠 Đã tự động sửa ${fixedCnt} mục lỗi havenKnown trong dữ liệu lưu!`);
          }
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

