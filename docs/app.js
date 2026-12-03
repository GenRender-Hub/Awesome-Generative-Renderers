(() => {
  const I18N = window.GR_I18N;
  let CATALOG = null;
  let activeMatrixTier = "all";
  let matrixQuery = "";
  let activeTrack = "all";
  let activeYear = "all";
  let rtOnly = false;
  let libQuery = "";
  let libSort = "newest";
  let visibleCount = 30;
  let activePathway = null;
  let currentTier = "T3a";
  let activeWd = "director";
  let activeVMode = "wipe";

  const TIER_INFO = {
    T0: {
      color: "#1e5246",
      badge: "TIER 0 · TEXT SPECIFICATION",
      auth: "AUTHORITY · GENERATOR INTERPRETS",
      pct: 14,
      kicker: "Tier 0 · Text Specification — Two Fighters in a Courtyard (0:04)",
      A: [["Identity", "described"], ["Appearance", "described"], ["Voice", "described"], ["Style", "described"]],
      S: [["Layout", "described"], ["Motion", "described"], ["Camera", "described"], ["Events", "described"]],
      up: "Text prompt",
      syn: "Faces, choreography, timing, camera",
      fail: "Wrong fighter falls or spontaneously stands back up",
    },
    T1: {
      color: "#ad803b",
      badge: "TIER 1 · APPEARANCE ANCHORING",
      auth: "AUTHORITY · GENERATOR INTERPRETS",
      pct: 34,
      kicker: "Tier 1 · Appearance Anchoring — Two Fighters in a Courtyard (0:04)",
      A: [["Identity", "exemplified"], ["Appearance", "exemplified"], ["Voice", "open"], ["Style", "described"]],
      S: [["Layout", "open"], ["Motion", "described"], ["Camera", "described"], ["Events", "described"]],
      up: "One reference portrait per fighter + prompt",
      syn: "Choreography, timing, camera, courtyard background",
      fail: "Portrait poses, lighting, and studio backgrounds copied verbatim",
    },
    T2: {
      color: "#a75246",
      badge: "TIER 2 · COMPOSITIONAL SPEC",
      auth: "AUTHORITY · MODEL ROUTES REFS",
      pct: 56,
      kicker: "Tier 2 · Compositional Specification — Two Fighters in a Courtyard (0:04)",
      A: [["Identity", "exemplified"], ["Appearance", "exemplified"], ["Voice", "exemplified"], ["Style", "exemplified"]],
      S: [["Layout", "open"], ["Motion", "exemplified"], ["Camera", "exemplified"], ["Events", "exemplified"]],
      up: "Portraits + fight clip + '0:04 red falls' + audio",
      syn: "Exact 3D layout, contact timing, entity routing",
      fail: "Outfits swap between fighters; original actors from clip leak in",
    },
    T3a: {
      color: "#785c84",
      badge: "TIER 3A · PRE-FIXED STRUCTURE",
      auth: "AUTHORITY · EXTERNAL CLIP SPEC",
      pct: 82,
      kicker: "Tier 3a · Pre-Fixed External Structure — Two Fighters in a Courtyard (0:04)",
      A: [["Identity", "exemplified"], ["Appearance", "exemplified"], ["Voice", "exemplified"], ["Style", "described"]],
      S: [["Layout", "aligned"], ["Motion", "aligned"], ["Camera", "aligned"], ["Events", "aligned"]],
      up: "Pre-fixed clay clip with skeletons + portraits",
      syn: "Materials, lighting, secondary cloth & fine motion detail",
      fail: "Stiff placeholder keyframing or grey shading copied verbatim",
    },
    T3b: {
      color: "#4e6e91",
      badge: "TIER 3B · CAUSAL STATE STREAM",
      auth: "AUTHORITY · LIVE EVOLVING STATE",
      pct: 100,
      kicker: "Tier 3b · Causal Evolving-State Stream — Two Fighters in a Courtyard (0:04)",
      A: [["Identity", "exemplified"], ["Appearance", "exemplified"], ["Voice", "exemplified"], ["Style", "described"]],
      S: [["Layout", "aligned"], ["Motion", "aligned"], ["Camera", "aligned"], ["Events", "aligned"]],
      up: "Live engine state streamed chunk by chunk",
      syn: "Surface continuity via visual memory subordinate to state",
      fail: "Cached visual memory revives the fallen red fighter or delays the fall",
    },
  };

  const TRACK_ORDER_EN = [
    ["all", "All Cited Works"],
    ["T3b", "Tier 3b · Streamed & Stateful"],
    ["T3a", "Tier 3a · Pre-Fixed Structure"],
    ["T1-2", "Tiers 1–2 · Reference Lineage"],
    ["Benchmark", "Evaluation & Benchmarks"],
    ["Systems & Training", "Streaming, Codecs & Distillation"],
    ["World Models & Surveys", "World Models & Surveys"],
    ["Foundations & Context", "Foundations & Context"],
  ];

  const esc = (s) =>
    String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  async function copyText(text, btn) {
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    const orig = btn.textContent;
    btn.textContent = I18N.t("copied");
    setTimeout(() => (btn.textContent = orig), 1400);
  }

  /* ---- Pure-Code Interactive Architectural Blueprint per Tier ---- */
  function buildTierBlueprint(tier) {
    const isZh = I18N.lang === "zh";
    const B = I18N.BLUEPRINT_ZH;
    const timingMap = isZh ? B.timing : {
      T0: "INPUT-DEPENDENT · TEXT ONLY",
      T1: "INPUT-DEPENDENT · PORTRAIT ANCHORS",
      T2: "INPUT-DEPENDENT · MULTIMODAL BUNDLE",
      T3a: "S(1:T) PRE-FIXED BEFORE SAMPLING",
      T3b: "CAUSAL STREAM · CHUNK k → k+1",
    };
    const ACCENT = { T0: "#63b8a0", T1: "#dcae5c", T2: "#e3907f", T3a: "#b893cc", T3b: "#82abd6" };
    const ac = ACCENT[tier] || "#9fb0aa";
    const RED = "#e5735f", BLUE = "#6fa2d4", GOLD = "#f2c45f", MINT = "#86d8bf";
    const INK = "#e8eeeb", MUTE = "rgba(232,238,235,0.58)", FAINT = "rgba(232,238,235,0.13)";
    const SANS = "Inter, PingFang SC, Noto Sans SC, system-ui, -apple-system, sans-serif";
    const MONO = isZh ? SANS : "JetBrains Mono, ui-monospace, monospace";
    const GROUND = 204;

    const txt = (x, y, s, o = {}) =>
      `<text x="${x}" y="${y}" font-family="${o.mono ? MONO : SANS}" font-size="${o.size || 12}" font-weight="${o.w || 500}" fill="${o.fill || INK}"` +
      `${o.anchor ? ` text-anchor="${o.anchor}"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}${o.op ? ` opacity="${o.op}"` : ""}${o.cls ? ` class="${o.cls}"` : ""}>${s}</text>`;
    const pill = (x, y, label, color) => {
      const textW = Array.from(label).reduce((acc, ch) => acc + (ch.charCodeAt(0) > 255 ? 11.8 : 6.2), 0);
      const w = Math.round(textW + 24);
      return `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.5"/>` +
        txt(x + w / 2, y + 15, label, { size: 11, w: 600, fill: color, anchor: "middle" });
    };

    const POSES = {
      stand: { head: [0, -82], neck: [0, -68], hip: [0, -36], legs: [[[-7, -18], [-11, 0]], [[7, -18], [12, 0]]], arms: [[[-13, -55], [-6, -67]], [[13, -54], [19, -64]]] },
      punch: { head: [-3, -81], neck: [0, -68], hip: [3, -36], legs: [[[-9, -18], [-16, 0]], [[10, -17], [15, 0]]], arms: [[[-18, -63], [-38, -66]], [[12, -55], [5, -65]]] },
      fall: { head: [-30, -64], neck: [-22, -54], hip: [-2, -30], legs: [[[6, -15], [12, 0]], [[-8, -14], [-8, 0]]], arms: [[[-34, -44], [-44, -36]], [[-12, -50], [-4, -60]]] },
      down: { head: [-46, -10], neck: [-33, -10], hip: [0, -9], legs: [[[17, -14], [35, -7]], [[16, -5], [37, -3]]], arms: [[[-25, -24], [-14, -29]], [[-41, -1], [-53, -3]]] },
    };
    const fighter = (x, y, pose, color, o = {}) => {
      const p = POSES[pose];
      const P = ([a, b]) => `${(x + a).toFixed(1)} ${(y + b).toFixed(1)}`;
      const limb = (from, [mid, end]) => `M${P(from)} L${P(mid)} L${P(end)}`;
      const d = [`M${P(p.neck)} L${P(p.hip)}`, ...p.legs.map((l) => limb(p.hip, l)), ...p.arms.map((a) => limb(p.neck, a))].join(" ");
      const ghost = !!o.ghost;
      const head = ghost
        ? `<circle cx="${x + p.head[0]}" cy="${y + p.head[1]}" r="9.5" stroke="${color}" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round"/>`
        : `<circle cx="${x + p.head[0]}" cy="${y + p.head[1]}" r="10" fill="${color}"/>`;
      return `<g opacity="${o.op ?? 1}"${o.cls ? ` class="${o.cls}"` : ""}>` +
        `<path d="${d}" stroke="${color}" stroke-width="${ghost ? 2.6 : 7}" stroke-linecap="round" stroke-linejoin="round"${ghost ? ` stroke-dasharray="0.5 6"` : ""}/>` +
        head + `</g>`;
    };
    const headRing = (x, y, pose, color) => {
      const [a, b] = POSES[pose].head;
      return `<circle cx="${x + a}" cy="${y + b}" r="10" fill="${color}"/>` +
        `<circle cx="${x + a}" cy="${y + b}" r="16" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="3 3"/>`;
    };
    const box = (x, y, w, h, color, tag) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" stroke="${color}" stroke-width="1.4" stroke-dasharray="5 4" fill="${color}" fill-opacity="0.06"/>` +
      (tag ? txt(x, y - 7, tag, { mono: true, size: 10, w: 600, fill: color, ls: isZh ? 0.2 : 0.4 }) : "");
    const arrow = (x1, x2, y, color, o = {}) =>
      `<path d="M${x1} ${y} H${x2 - 8}" stroke="${color}" stroke-width="2"${o.dashed ? ` class="lbp-flow"` : ""}/>` +
      `<path d="M${x2 - 9} ${y - 5} L${x2} ${y} L${x2 - 9} ${y + 5}" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

    const left = {
      T0: isZh ? (
        txt(40, 60, B.t0_h, { size: 14, w: 600 }) +
        `<rect x="40" y="76" width="204" height="104" rx="9" fill="rgba(0,0,0,0.24)" stroke="${FAINT}"/>` +
        txt(52, 106, B.t0_l1, { size: 12.5, fill: INK }) +
        `<text x="52" y="132" font-family="${SANS}" font-size="12.5" font-weight="500" fill="${INK}">${B.t0_l2}<tspan fill="${GOLD}" font-weight="600">${B.t0_l2_gold}</tspan>”</text>` +
        `<rect x="192" y="144" width="7" height="14" rx="1" fill="${ac}" class="lbp-blink"/>` +
        txt(40, 204, B.t0_l3, { size: 11.2, fill: MUTE }) +
        txt(40, 222, B.t0_l4, { size: 11.2, fill: MUTE })
      ) : (
        txt(40, 60, "Text prompt", { size: 14, w: 600 }) +
        `<rect x="40" y="76" width="204" height="104" rx="9" fill="rgba(0,0,0,0.24)" stroke="${FAINT}"/>` +
        txt(54, 102, "“Two fighters duel in a", { size: 12.5, fill: INK }) +
        txt(54, 122, "stone courtyard; the red", { size: 12.5, fill: INK }) +
        `<text x="54" y="142" font-family="${SANS}" font-size="12.5" font-weight="500" fill="${INK}">fighter <tspan fill="${GOLD}" font-weight="600">falls at 0:04.</tspan>”</text>` +
        `<rect x="178" y="153" width="7" height="14" rx="1" fill="${ac}" class="lbp-blink"/>` +
        txt(40, 206, "Rewriters add detail,", { size: 11.5, fill: MUTE }) +
        txt(40, 223, "never geometry or timing.", { size: 11.5, fill: MUTE })
      ),
      T1:
        txt(40, 60, isZh ? B.t1_h : "Subject portraits", { size: 14, w: 600 }) +
        [[40, RED, isZh ? B.t1_red : "Red fighter"], [148, BLUE, isZh ? B.t1_blue : "Blue fighter"]].map(([x, c, name]) =>
          `<rect x="${x}" y="76" width="96" height="100" rx="10" fill="${c}" fill-opacity="0.1" stroke="${c}" stroke-opacity="0.6"/>` +
          `<circle cx="${x + 48}" cy="110" r="15" fill="${c}"/>` +
          `<path d="M${x + 18} 172 C${x + 20} 144 ${x + 76} 144 ${x + 78} 172 Z" fill="${c}" fill-opacity="0.55"/>` +
          txt(x + 48, 195, name, { size: 11.5, anchor: "middle" })).join("") +
        txt(40, 223, isZh ? B.t1_foot : "+ text · motion left open", { size: 11.5, fill: MUTE }),
      T2:
        txt(40, 60, isZh ? B.t2_h : "Multimodal bundle", { size: 14, w: 600 }) +
        `<rect x="40" y="74" width="204" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="${FAINT}"/>` +
        `<circle cx="58" cy="91" r="7" fill="${RED}"/><circle cx="76" cy="91" r="7" fill="${BLUE}"/>` +
        txt(94, 95, isZh ? B.t2_r1 : "Portraits", { size: 12 }) +
        `<rect x="40" y="114" width="204" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="${FAINT}"/>` +
        [0, 1, 2, 3].map((i) => `<rect x="${50 + i * 22}" y="122" width="18" height="18" rx="3" stroke="${ac}" stroke-opacity="${0.45 + i * 0.15}" fill="${ac}" fill-opacity="${0.06 + i * 0.05}"/>`).join("") +
        `<path d="M54 137 l5 -9 4 5 M76 137 l4 -10 5 6 M98 137 l6 -8 4 4 M118 136 l10 -2" stroke="${ac}" stroke-width="1.4" stroke-linecap="round"/>` +
        txt(144, 135, isZh ? B.t2_r2 : "Driving clip", { size: 11.8 }) +
        `<rect x="40" y="154" width="204" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="${FAINT}"/>` +
        `<path d="M50 171 h8 l3 -8 4 15 4 -12 4 10 3 -6 4 9 4 -13 4 11 3 -5 4 7 h22" stroke="${GOLD}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` +
        txt(144, 175, isZh ? B.t2_r3 : "Audio + script", { size: 11.8 }) +
        pill(40, 202, isZh ? B.t2_cue : "cue · fall at 0:04", GOLD),
      T3a:
        txt(40, 60, isZh ? B.t3a_h : "Pre-fixed 3D clip", { size: 14, w: 600 }) +
        `<rect x="40" y="74" width="204" height="108" rx="9" fill="rgba(0,0,0,0.24)" stroke="${FAINT}"/>` +
        `<path d="M54 168 L104 140 L232 142 L184 172 Z" fill="${ac}" fill-opacity="0.08" stroke="${ac}" stroke-opacity="0.35"/>` +
        `<g transform="translate(124 163) scale(0.5)">${fighter(0, 0, "down", "#d9c7e3")}</g>` +
        `<g transform="translate(196 160) scale(0.5)">${fighter(0, 0, "punch", "#d9c7e3")}</g>` +
        `<rect x="52" y="86" width="16" height="11" rx="2" stroke="${ac}" stroke-width="1.4"/><path d="M68 89 l7 -3 v11 l-7 -3" stroke="${ac}" stroke-width="1.4" stroke-linejoin="round"/>` +
        `<path d="M80 92 Q150 74 226 96" stroke="${ac}" stroke-width="1.4" stroke-dasharray="4 4"/>` +
        `<line x1="48" y1="204" x2="236" y2="204" stroke="${FAINT}" stroke-width="2"/>` +
        [48, 95, 189, 236].map((x) => `<line x1="${x}" y1="199" x2="${x}" y2="209" stroke="${MUTE}" stroke-width="1.2"/>`).join("") +
        `<rect x="137" y="199" width="10" height="10" rx="1.5" transform="rotate(45 142 204)" fill="${GOLD}"/>` +
        txt(48, 226, "0:00", { mono: true, size: 10, fill: MUTE }) +
        txt(142, 226, isZh ? B.t3a_fix : "0:04 fixed", { mono: true, size: 10, w: 600, fill: GOLD, anchor: "middle" }) +
        txt(236, 226, "0:08", { mono: true, size: 10, fill: MUTE, anchor: "end" }),
      T3b:
        txt(40, 60, isZh ? B.t3b_h : "Live engine state s(t)", { size: 14, w: 600 }) +
        `<rect x="40" y="74" width="204" height="78" rx="9" fill="rgba(0,0,0,0.3)" stroke="${FAINT}"/>` +
        txt(54, 98, "red.state  = DOWN", { mono: false, size: 11, fill: MINT }) +
        txt(54, 117, "blue.pose  = PIVOT", { mono: false, size: 11, fill: "#a9cbee" }) +
        txt(54, 136, "tick = 0:04 · chunk k", { mono: false, size: 11, fill: GOLD }) +
        `<rect x="40" y="166" width="58" height="26" rx="6" stroke="${FAINT}" fill="rgba(255,255,255,0.03)"/>` +
        txt(69, 183, "k−1", { mono: true, size: 10.5, fill: MUTE, anchor: "middle" }) +
        `<rect x="106" y="166" width="72" height="26" rx="6" stroke="${ac}" stroke-width="1.5" fill="${ac}" fill-opacity="0.28"/>` +
        txt(142, 183, isZh ? B.t3b_live : "k · live", { mono: true, size: 10.5, w: 700, anchor: "middle" }) +
        `<rect x="186" y="166" width="58" height="26" rx="6" stroke="${FAINT}" stroke-dasharray="3 3"/>` +
        txt(215, 183, "k+1", { mono: true, size: 10.5, fill: MUTE, anchor: "middle" }) +
        txt(40, 222, isZh ? B.t3b_foot : "Visual memory yields to s(t).", { size: 11.3, fill: MUTE }),
    };

    const mid = {
      T0: arrow(268, 336, 134, ac, { dashed: true }) + txt(302, 122, isZh ? B.t0_mid : "described", { mono: true, size: 10, fill: ac, anchor: "middle" }),
      T1: arrow(268, 336, 120, GOLD) + txt(302, 108, isZh ? B.t1_mid1 : "identity", { mono: true, size: 10, fill: GOLD, anchor: "middle" }) +
        `<path d="M268 160 H330" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/>` +
        txt(302, 178, isZh ? B.t1_mid2 : "motion open", { mono: true, size: 9.5, fill: MUTE, anchor: "middle" }),
      T2: [91, 131, 171].map((y) => `<path d="M262 ${y} C292 ${y} 300 134 328 134" stroke="${ac}" stroke-opacity="0.75" stroke-width="1.8" class="lbp-flow"/>`).join("") +
        `<path d="M327 129 L336 134 L327 139" stroke="${ac}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
        txt(302, 206, isZh ? B.t2_mid : "routed", { mono: true, size: 10, fill: ac, anchor: "middle" }),
      T3a: arrow(268, 336, 134, ac) + txt(302, 122, isZh ? B.t3a_mid1 : "frame-", { mono: true, size: 10, fill: ac, anchor: "middle" }) +
        txt(302, 152, isZh ? B.t3a_mid2 : "aligned", { mono: true, size: 10, fill: ac, anchor: "middle" }),
      T3b: arrow(268, 336, 120, ac, { dashed: true }) + txt(302, 108, isZh ? B.t3b_mid1 : "chunk k", { mono: true, size: 10, fill: ac, anchor: "middle" }) +
        `<path d="M336 166 C320 192 284 192 270 170" stroke="${MINT}" stroke-width="1.6" stroke-dasharray="4 4"/>` +
        `<path d="M266 178 L270 169 L278 175" stroke="${MINT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` +
        txt(302, 206, isZh ? B.t3b_mid2 : "next action", { mono: true, size: 9.5, fill: MINT, anchor: "middle" }),
    };

    const R = 448, B_X = 566;
    const stage = {
      T0:
        pill(356, 44, isZh ? B.t0_pill : "Who falls, where, when: invented", ac) +
        fighter(R - 14, GROUND, "stand", RED, { ghost: true, op: 0.75, cls: "lbp-drift" }) +
        fighter(R + 8, GROUND, "fall", RED, { ghost: true, op: 0.45 }) +
        fighter(B_X + 12, GROUND, "stand", BLUE, { ghost: true, op: 0.75 }) +
        fighter(B_X - 14, GROUND, "punch", BLUE, { ghost: true, op: 0.4, cls: "lbp-drift" }) +
        txt(R - 14, 108, "?", { size: 15, w: 600, fill: MUTE, anchor: "middle" }) +
        txt(B_X + 12, 108, "?", { size: 15, w: 600, fill: MUTE, anchor: "middle" }),
      T1:
        pill(356, 44, isZh ? B.t1_pill : "Faces fixed · motion invented", GOLD) +
        fighter(R - 10, GROUND, "stand", RED, { ghost: true, op: 0.7 }) +
        fighter(R + 10, GROUND, "fall", RED, { ghost: true, op: 0.38, cls: "lbp-drift" }) +
        headRing(R - 10, GROUND, "stand", RED) +
        fighter(B_X, GROUND, "punch", BLUE, { ghost: true, op: 0.7 }) +
        headRing(B_X, GROUND, "punch", BLUE),
      T2:
        pill(356, 44, isZh ? B.t2_pill : "References composed · no shared 3D", ac) +
        fighter(R + 22, GROUND, "fall", RED, { ghost: true, op: 0.35, cls: "lbp-drift" }) +
        fighter(R, GROUND, "fall", RED) +
        fighter(B_X, GROUND, "punch", BLUE) +
        `<path d="M${R - 30} 128 C${R + 10} 82 ${B_X - 30} 82 ${B_X - 3} 112" stroke="${ac}" stroke-width="1.5" stroke-dasharray="4 4"/>` +
        txt((R + B_X) / 2 - 10, 92, isZh ? B.t2_swap : "identities can swap", { mono: true, size: 9.5, fill: ac, anchor: "middle" }),
      T3a:
        pill(356, 44, isZh ? B.t3a_pill : "Pose and timing aligned", ac) +
        box(R - 64, GROUND - 30, 106, 34, ac, isZh ? B.t3a_box1 : "down · 0:04") +
        fighter(R, GROUND, "down", RED) +
        box(B_X - 46, GROUND - 100, 72, 104, ac, isZh ? B.t3a_box2 : "locked") +
        fighter(B_X, GROUND, "punch", BLUE),
      T3b:
        pill(356, 44, isZh ? B.t3b_pill : "Live state overrides memory", ac) +
        box(R - 84, GROUND - 30, 106, 34, ac, isZh ? B.t3b_box1 : "ID 01 · down") +
        fighter(R - 20, GROUND, "down", RED) +
        fighter(R + 36, GROUND, "stand", RED, { ghost: true, op: 0.5 }) +
        `<path d="M${R + 26} ${GROUND - 92} l20 20 M${R + 46} ${GROUND - 92} l-20 20" stroke="${RED}" stroke-width="2" stroke-linecap="round" opacity="0.85"/>` +
        txt(R + 36, GROUND - 100, isZh ? B.t3b_stale : "stale memory", { mono: true, size: 9.5, fill: MUTE, anchor: "middle" }) +
        box(B_X - 32, GROUND - 100, 72, 104, ac, isZh ? B.t3b_box2 : "ID 02 · live") +
        `<circle cx="${B_X + 36}" cy="${GROUND - 107}" r="3.5" fill="${MINT}" class="lbp-blink"/>` +
        fighter(B_X + 14, GROUND, "punch", BLUE),
    };

    const svg = `
      <svg class="lbp-svg" viewBox="0 0 680 256" fill="none" role="img" aria-label="Courtyard knockdown at 0:04 under ${tier}">
        ${txt(22, 20, isZh ? B.hdr_left : "UPSTREAM SPECIFICATION", { mono: true, size: isZh ? 10.5 : 9.5, w: 600, fill: MUTE, ls: isZh ? 0.6 : 1.6 })}
        ${txt(342, 20, isZh ? B.hdr_right : "THE SHOT AT 0:04", { mono: true, size: isZh ? 10.5 : 9.5, w: 600, fill: MUTE, ls: isZh ? 0.6 : 1.6 })}
        <rect x="22" y="32" width="240" height="212" rx="14" fill="rgba(255,255,255,0.03)" stroke="${ac}" stroke-opacity="0.5"/>
        ${left[tier] || ""}
        ${mid[tier] || ""}
        <rect x="342" y="32" width="316" height="212" rx="14" fill="rgba(255,255,255,0.025)" stroke="${FAINT}"/>
        <g stroke="rgba(232,238,235,0.07)" stroke-width="1">
          <line x1="356" y1="${GROUND}" x2="644" y2="${GROUND}"/>
          <line x1="372" y1="184" x2="628" y2="184"/>
          <line x1="392" y1="166" x2="608" y2="166"/>
          <line x1="430" y1="166" x2="386" y2="${GROUND + 10}"/>
          <line x1="500" y1="166" x2="500" y2="${GROUND + 10}"/>
          <line x1="570" y1="166" x2="614" y2="${GROUND + 10}"/>
        </g>
        ${stage[tier] || ""}
        <line x1="360" y1="228" x2="640" y2="228" stroke="${FAINT}" stroke-width="1.5"/>
        <circle cx="500" cy="228" r="4" fill="${GOLD}"/>
        ${txt(360, 240, "0:00", { mono: true, size: 9.5, fill: MUTE })}
        ${txt(500, 241, "0:04", { mono: true, size: 10, w: 700, fill: GOLD, anchor: "middle" })}
        ${txt(640, 240, "0:08", { mono: true, size: 9.5, fill: MUTE, anchor: "end" })}
      </svg>
    `;
    return { svg, timing: timingMap[tier] || "" };
  }

  /* ---- Perspective Ladder Live Inspector ---- */
  function setActiveTier(tier) {
    currentTier = tier;
    const dict = I18N.lang === "zh" ? I18N.TIER_INFO_ZH : TIER_INFO;
    const d = dict[tier];
    if (!d) return;
    document.querySelectorAll("#ladder-paths .path").forEach((c) => c.classList.toggle("active", c.dataset.tier === tier));
    const bar = document.getElementById("ladder-live-bar");
    if (bar) bar.style.setProperty("--tier-accent", d.color);
    const stage = document.getElementById("ladder-blueprint-stage");
    if (stage) stage.dataset.tier = tier;
    const fill = document.getElementById("ladder-auth-fill");
    if (fill) { fill.style.width = `${d.pct}%`; fill.style.background = d.color; }
    const badgeEl = document.getElementById("ladder-frame-badge");
    if (badgeEl) { badgeEl.textContent = d.badge; badgeEl.style.borderColor = d.color; }
    const authEl = document.getElementById("ladder-frame-auth");
    if (authEl) authEl.textContent = d.auth;
    const bp = buildTierBlueprint(tier);
    const host = document.getElementById("ladder-blueprint-host");
    if (host) host.innerHTML = bp.svg;
    const tEl = document.getElementById("ladder-timing-tag");
    if (tEl) tEl.textContent = bp.timing;
    const renderRow = (id, lbl, cells) => {
      document.getElementById(id).innerHTML =
        `<span class="factor-lbl">${lbl}</span>` +
        cells.map(([n, st, sub]) => `<div class="f-cell ${st}"><strong>${n}</strong><small>${sub || (st[0].toUpperCase() + st.slice(1))}</small></div>`).join("");
    };
    renderRow("row-appearance", I18N.t("row_a_lbl"), d.A);
    renderRow("row-structure", I18N.t("row_s_lbl"), d.S);
    document.getElementById("duel-kicker").textContent = d.kicker;
    document.getElementById("duel-up").textContent = d.up;
    document.getElementById("duel-syn").textContent = d.syn;
    document.getElementById("duel-fail").textContent = d.fail;
  }

  /* ---- 1:1 Native Interactive Figure 2 Metro Evolution Map ---- */
  function updateMetroZoomLabel() {
    const scroller = document.getElementById("metro-svg-scroll");
    const zoomBtn = document.getElementById("metro-zoom-btn");
    if (!scroller || !zoomBtn) return;
    zoomBtn.textContent = scroller.classList.contains("zoomed") ? I18N.t("metro_zoom_out") : I18N.t("metro_zoom_in");
  }

  function wireExactMetro(svgText) {
    const host = document.getElementById("metro-svg-host");
    host.innerHTML = svgText;
    const svg = host.querySelector("svg");
    if (!svg) return;
    I18N.localizeMetroSvg(svg);

    document.querySelectorAll("#metro-line-pills .line-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#metro-line-pills .line-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const target = pill.dataset.mline;
        svg.querySelectorAll(".metro-track-grp").forEach((el) => {
          el.classList.toggle("dimmed", target !== "all" && el.dataset.mline !== target);
        });
      });
    });

    svg.querySelectorAll(".metro-pw-legend").forEach((leg) => {
      leg.addEventListener("click", () => {
        const pw = leg.dataset.pw;
        activePathway = activePathway === pw ? null : pw;
        svg.querySelectorAll(".metro-pw-legend").forEach((l) => l.classList.toggle("active", l.dataset.pw === activePathway));
        svg.querySelectorAll(".metro-bar-blk").forEach((b) => b.classList.toggle("dimmed", Boolean(activePathway && b.dataset.pw !== activePathway)));
        svg.querySelectorAll(".metro-tchip").forEach((c) => c.classList.toggle("dimmed", Boolean(activePathway && c.dataset.pw !== activePathway)));
      });
    });

    const scroller = document.getElementById("metro-svg-scroll");
    const zoomBtn = document.getElementById("metro-zoom-btn");
    updateMetroZoomLabel();
    zoomBtn.addEventListener("click", () => {
      scroller.classList.toggle("zoomed");
      updateMetroZoomLabel();
    });
  }

  /* ---- System Matrix ---- */
  function formatRtBadge(s) {
    const isZh = I18N.lang === "zh";
    const zhRow = isZh ? I18N.ZH_SYSTEMS[s.key] : null;
    const note = s.realtime_note || (s.realtime ? "Yes" : "No");
    if (s.realtime) {
      const clean = zhRow ? zhRow[5] : (note === "Yes" ? "Real-Time" : note.replace(/^Yes\s*\((.*)\)$/, "$1"));
      return `<span class="rt-badge fast">⚡ ${esc(clean)}</span>`;
    }
    if (/var\./i.test(note)) return `<span class="rt-badge var">${esc(zhRow ? zhRow[5] : note)}</span>`;
    if (zhRow) return `<span class="rt-badge slow">${esc(zhRow[5])}</span>`;
    if (note === "No") return `<span class="rt-badge slow">${s.tier === "T3a" ? "Pre-fixed clip" : "Sub-RT"}</span>`;
    return `<span class="rt-badge slow">${esc(note)}</span>`;
  }

  function renderMatrix() {
    if (!CATALOG) return;
    const isZh = I18N.lang === "zh";
    const tbody = document.getElementById("matrix-tbody");
    const q = matrixQuery.trim().toLowerCase();
    const rows = CATALOG.systems.filter((s) => {
      if (activeMatrixTier === "rt" && !s.realtime) return false;
      if (activeMatrixTier !== "all" && activeMatrixTier !== "rt" && s.tier !== activeMatrixTier) return false;
      if (!q) return true;
      const zhTxt = (I18N.ZH_SYSTEMS[s.key] || []).join(" ");
      return `${s.name} ${s.tier} ${s.upstream} ${s.inputs} ${s.state_owner} ${s.injection} ${s.training_data} ${s.realtime_note} ${zhTxt}`.toLowerCase().includes(q);
    });
    tbody.innerHTML = rows.length
      ? rows
          .map((s) => {
            const z = isZh ? I18N.ZH_SYSTEMS[s.key] : null;
            const nameHtml = s.url ? `<a class="sys-link" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a>` : `<span class="sys-link">${esc(s.name)}</span>`;
            const commChip = s.community ? `<span class="t-badge comm">${isZh ? "社区新增" : "post-v1"}</span>` : "";
            return `<tr>
              <td>${nameHtml}<span class="t-badge ${esc(s.tier)}">${esc(s.tier)}</span>${commChip}</td>
              <td>${esc(z ? z[0] : s.upstream)}</td><td>${esc(z ? z[1] : s.inputs)}</td><td>${esc(z ? z[2] : s.state_owner)}</td>
              <td>${esc(z ? z[3] : s.injection)}</td><td>${esc(z ? z[4] : s.training_data)}</td><td>${formatRtBadge(s)}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--muted);">${esc(I18N.t("matrix_empty"))}</td></tr>`;
  }

  /* ---- Library ---- */
  function renderTrackFilters() {
    if (!CATALOG) return;
    const box = document.getElementById("track-filters");
    const baseCounts = { all: 0 };
    const commCounts = { all: 0 };
    for (const p of CATALOG.papers) {
      if (p.community) {
        commCounts.all += 1;
        commCounts[p.track] = (commCounts[p.track] || 0) + 1;
      } else {
        baseCounts.all += 1;
        baseCounts[p.track] = (baseCounts[p.track] || 0) + 1;
      }
    }
    const order = I18N.lang === "zh" ? I18N.TRACK_ORDER_ZH : TRACK_ORDER_EN;
    box.innerHTML = order.map(([id, lbl]) => {
      const b = baseCounts[id] || 0;
      const c = commCounts[id] || 0;
      const cntTxt = c > 0 ? `${b}+${c}` : `${b}`;
      return `<button type="button" class="track-btn ${activeTrack === id ? "active" : ""}" data-track="${esc(id)}"><b>${esc(lbl)}</b><span>${cntTxt}</span></button>`;
    }).join("");
    box.querySelectorAll(".track-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeTrack = b.dataset.track; visibleCount = 30; renderTrackFilters(); renderLibrary();
      });
    });
  }

  function populateYears() {
    if (!CATALOG) return;
    const sel = document.getElementById("year-filter");
    const years = [...new Set(CATALOG.papers.map((p) => p.year).filter(Boolean))].sort((a, b) => b.localeCompare(a));
    sel.innerHTML = `<option value="all">${esc(I18N.t("lib_all_years"))}</option>` + years.map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join("");
    sel.value = activeYear;
  }

  function renderLibrary() {
    if (!CATALOG) return;
    const isZh = I18N.lang === "zh";
    const q = libQuery.trim().toLowerCase();
    let list = CATALOG.papers.filter((p) => {
      if (activeTrack !== "all" && p.track !== activeTrack) return false;
      if (activeYear !== "all" && p.year !== activeYear) return false;
      if (rtOnly && !p.realtime) return false;
      if (!q) return true;
      const zhSum = I18N.paperSummaryZh(p);
      return `${p.name} ${p.title} ${p.authors} ${p.year} ${p.eprint} ${p.track} ${p.summary} ${p.venue} ${zhSum}`.toLowerCase().includes(q);
    });
    list = [...list].sort((a, b) => {
      if (libSort === "newest") return (b.year || "0").localeCompare(a.year || "0") || a.title.localeCompare(b.title);
      if (libSort === "oldest") return (a.year || "9").localeCompare(b.year || "9") || a.title.localeCompare(b.title);
      return a.title.localeCompare(b.title);
    });
    document.getElementById("results-count").textContent = I18N.resultsCount(Math.min(visibleCount, list.length), list.length);
    const slice = list.slice(0, visibleCount);
    const el = document.getElementById("paper-list");
    el.innerHTML = slice.length
      ? slice
          .map((p, idx) => {
            const titleHtml = p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title);
            const zhSys = isZh ? I18N.ZH_SYSTEMS[p.key] : null;
            const rtLabel = zhSys ? zhSys[5] : (p.realtime_note || (isZh ? "实时交互" : "Real-Time")).replace(/^Yes\s*\((.*)\)$/, "$1");
            const rtChip = p.realtime ? `<span class="rt-badge fast">⚡ ${esc(rtLabel)}</span>` : "";
            const linkHtml = p.eprint
              ? `<a class="p-lnk" href="https://arxiv.org/abs/${esc(p.eprint)}" target="_blank" rel="noopener">arXiv:${esc(p.eprint)} ↗</a>`
              : p.url
              ? `<a class="p-lnk" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(I18N.t("paper_link"))}</a>`
              : "";
            const trackLbl = isZh ? (I18N.TRACK_BADGE_ZH[p.track] || p.track) : p.track;
            const commChip = p.community ? `<span class="t-badge comm">${isZh ? "社区新增" : "post-v1"}</span>` : "";
            const projHtml = p.project_url ? ` · <a class="p-lnk" href="${esc(p.project_url)}" target="_blank" rel="noopener">Project ↗</a>` : "";
            const sumTxt = isZh ? I18N.paperSummaryZh(p) : p.summary;
            return `<article class="paper-item">
              <div class="paper-top">
                <span class="t-badge ${esc(p.track)}">${esc(trackLbl)}</span>${commChip}
                ${p.name ? `<b style="color:var(--ink);">${esc(p.name)}</b>` : ""}
                ${p.year ? `<span>${esc(p.year)}</span>` : ""}
                ${rtChip}
              </div>
              <h3>${titleHtml}</h3>
              ${p.authors ? `<p class="p-auth">${esc(p.authors)}</p>` : ""}
              ${sumTxt ? `<p class="p-sum">${esc(sumTxt)}</p>` : ""}
              <div class="p-foot"><div>${linkHtml}${projHtml}</div>${p.bibtex ? `<button type="button" class="copy-btn" data-idx="${idx}">${esc(I18N.t("copy_bib"))}</button>` : ""}</div>
            </article>`;
          })
          .join("")
      : `<p style="padding:24px 0;color:var(--muted);">${esc(I18N.t("lib_empty"))}</p>`;

    el.querySelectorAll(".copy-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const item = slice[Number(b.dataset.idx)];
        if (item && item.bibtex) copyText(item.bibtex, b);
      });
    });

    const lm = document.getElementById("load-more");
    if (list.length > visibleCount) {
      lm.style.display = "inline-flex";
      lm.textContent = I18N.loadMoreLabel(list.length - visibleCount);
    } else {
      lm.style.display = "none";
    }
  }

  /* ---- Chapter 3 Animated Decision Loops ---- */
  const WD_DOMAINS_EN = {
    director: {
      color: "#ad803b",
      kicker: "CREATIVE PRODUCTION · THE DIRECTOR DECIDES",
      title: "Targeted Revision: Delay Impact +0.6 s on a Locked Camera",
      loopStatus: "Loop closes via director review · T1 / T2 / T3a",
      baseCompareLabel: "Baseline Render (t ≈ 2.0 s hit)",
      editCompareLabel: "Director Revision (+0.6 s delayed hit)",
      svg: () => `
        <svg viewBox="0 0 680 184" fill="none" role="img" aria-label="Creative production closed decision loop">
          <defs>
            <marker id="wd-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#ad803b"/>
            </marker>
            <marker id="wd-arr-ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#2d7868"/>
            </marker>
          </defs>
          <g font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#5e6d68" letter-spacing="0.8">
            <text x="86" y="16" text-anchor="middle">FINAL SAY</text>
            <text x="256" y="16" text-anchor="middle">SPECIFICATION</text>
            <text x="434" y="16" text-anchor="middle">RENDERS</text>
            <text x="594" y="16" text-anchor="middle">RESULT</text>
          </g>
          <rect x="200" y="25" width="112" height="26" rx="13" fill="#e8f4ef" stroke="#2d7868" stroke-width="1.3"/>
          <text x="256" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#1e5246">Agents draft</text>
          <path d="M256 51 V68" stroke="#2d7868" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-ag)"/>
          <path d="M148 102 H186" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M324 102 H370" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M496 102 H536" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#ad803b" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-d)"/>
          <rect x="250" y="154" width="180" height="22" rx="11" fill="#fdf8ee" stroke="#e4cfa5" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#8b6220">review, change one thing</text>
          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#ad803b" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#fffdf8" stroke="#ad803b" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#ad803b" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12.5" font-weight="700" fill="#182723">Director</text>
          <text x="86" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#8b6220">hit 0.5 s later</text>
          <rect x="190" y="69" width="132" height="66" rx="9" fill="#ffffff" stroke="#cfd8d3" stroke-width="1.2"/>
          <rect x="197" y="75" width="118" height="16" rx="4" fill="#fbf3e2" stroke="#d4a653" stroke-width="0.9"/>
          <text x="256" y="86.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#8a6121">T1 references</text>
          <rect x="197" y="94" width="118" height="16" rx="4" fill="#faeae7" stroke="#c86b5e" stroke-width="0.9"/>
          <text x="256" y="105.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#943f34">T2 storyboard</text>
          <rect x="197" y="113" width="118" height="16" rx="4" fill="#f3ecf7" stroke="#8b6a98" stroke-width="1.2"/>
          <text x="256" y="124.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#634570">T3a white-box clay</text>
          <rect x="374" y="78" width="122" height="48" rx="9" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.5"/>
          <text x="435" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#ffffff">Video Model</text>
          <text x="435" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#9cd0be">renders pixels</text>
          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Draft Shot</text>
          <text x="595" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">locked layout</text>
          <circle r="4.5" fill="#ad803b" stroke="#ffffff" stroke-width="1.5">
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M148 102 H594 V158 Q594 166 586 166 H94 Q86 166 86 158 V102 Z"/>
          </circle>
        </svg>`,
    },
    engine: {
      color: "#785c84",
      kicker: "INTERACTIVE WORLDS · THE ENGINE DECIDES",
      title: "Live State Intervention: Player Removes Blue Ball (Zero Memory Revival)",
      loopStatus: "Loop closes in real-time play · T3b Streamed",
      baseCompareLabel: "Baseline Render (blue ball hit)",
      editCompareLabel: "Engine State Edit (blue ball removed)",
      svg: () => `
        <svg viewBox="0 0 680 184" fill="none" role="img" aria-label="Interactive worlds closed decision loop">
          <defs>
            <marker id="wd-arr-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#785c84"/>
            </marker>
            <marker id="wd-arr-ag2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#2d7868"/>
            </marker>
          </defs>
          <g font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#5e6d68" letter-spacing="0.8">
            <text x="86" y="16" text-anchor="middle">FINAL SAY</text>
            <text x="256" y="16" text-anchor="middle">SPECIFICATION</text>
            <text x="434" y="16" text-anchor="middle">RENDERS</text>
            <text x="594" y="16" text-anchor="middle">RESULT</text>
          </g>
          <rect x="26" y="25" width="120" height="26" rx="13" fill="#e8f4ef" stroke="#2d7868" stroke-width="1.3"/>
          <text x="86" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#1e5246">Coding agent</text>
          <path d="M86 51 V75" stroke="#2d7868" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-ag2)"/>
          <text x="95" y="66" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#1e5246">rules</text>
          <path d="M148 102 H186" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M324 102 H370" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M496 102 H536" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#785c84" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-e)"/>
          <rect x="246" y="154" width="188" height="22" rx="11" fill="#f6f1fa" stroke="#d5c2df" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#634570">live player action: remove ball</text>
          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#785c84" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#fcfafe" stroke="#785c84" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#785c84" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12.5" font-weight="700" fill="#182723">Engine</text>
          <text x="86" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#634570">state &amp; rules</text>
          <rect x="190" y="78" width="132" height="48" rx="9" fill="#f3ecf7" stroke="#785c84" stroke-width="1.5"/>
          <text x="256" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#5e416b">White-Box Frames</text>
          <text x="256" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#785c84">T3b chunk stream</text>
          <rect x="374" y="78" width="122" height="48" rx="9" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.5"/>
          <text x="435" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#ffffff">Video Model</text>
          <text x="435" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#9cd0be">causal memory</text>
          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Player</text>
          <text x="595" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">interactive play</text>
          <circle r="4.5" fill="#785c84" stroke="#ffffff" stroke-width="1.5">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M148 102 H594 V158 Q594 166 586 166 H94 Q86 166 86 158 V102 Z"/>
          </circle>
        </svg>`,
    },
    robot: {
      color: "#1e5246",
      kicker: "PHYSICAL & EMBODIED · SIMULATOR & SCENE DECIDE",
      title: "Embodied Grounding: Robot Picks Up Blue Ball While Red Ball Passes",
      loopStatus: "Sim renders T3a training data · Real table closes loop",
      baseCompareLabel: "Baseline Render (blue ball blocks)",
      editCompareLabel: "Embodied Control (robot lifts ball)",
      svg: () => `
        <svg viewBox="0 0 680 184" fill="none" role="img" aria-label="Physical and embodied simulation decision loop">
          <defs>
            <marker id="wd-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#1e5246"/>
            </marker>
            <marker id="wd-arr-sim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#785c84"/>
            </marker>
          </defs>
          <g font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#5e6d68" letter-spacing="0.8">
            <text x="86" y="16" text-anchor="middle">FINAL SAY</text>
            <text x="256" y="16" text-anchor="middle">OBSERVATION / SIM</text>
            <text x="434" y="16" text-anchor="middle">ACTS / RENDERS</text>
            <text x="594" y="16" text-anchor="middle">RESULT</text>
          </g>
          <rect x="196" y="24" width="120" height="32" rx="8" fill="#f7f2fa" stroke="#785c84" stroke-width="1.8"/>
          <rect x="200" y="28" width="112" height="24" rx="5" fill="none" stroke="#785c84" stroke-width="0.8" stroke-opacity="0.5"/>
          <text x="256" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#5e416b">Simulator (T3a)</text>
          <path d="M316 40 H370" stroke="#785c84" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-sim)"/>
          <rect x="374" y="24" width="122" height="32" rx="8" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.3"/>
          <text x="435" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Video Model</text>
          <path d="M435 56 V75" stroke="#785c84" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-sim)"/>
          <text x="444" y="69" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#634570">sim2real data / rollouts</text>
          <path d="M148 102 H186" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M324 102 H370" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M496 102 H536" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#1e5246" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-r)"/>
          <rect x="242" y="154" width="196" height="22" rx="11" fill="#ebf6f1" stroke="#bdd9ce" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#1e5246">physical grasp confirms contact</text>
          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#1e5246" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#f7fcfa" stroke="#1e5246" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#1e5246" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Physical Scene</text>
          <text x="86" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#1e5246">the real table</text>
          <rect x="190" y="78" width="132" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="256" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#182723">Camera Obs.</text>
          <text x="256" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">realigns state</text>
          <rect x="374" y="78" width="122" height="48" rx="20" fill="#e8f4ef" stroke="#1e5246" stroke-width="1.6"/>
          <text x="435" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#1e5246">Planner / Policy</text>
          <text x="435" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#2d6e5e">robot control</text>
          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Robot Arm</text>
          <text x="595" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">lifts blue ball</text>
          <circle r="4.5" fill="#1e5246" stroke="#ffffff" stroke-width="1.5">
            <animateMotion dur="3.8s" repeatCount="indefinite" path="M148 102 H594 V158 Q594 166 586 166 H94 Q86 166 86 158 V102 Z"/>
          </circle>
          <circle r="3.5" fill="#785c84" stroke="#ffffff" stroke-width="1.2">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M316 40 H435 V78"/>
          </circle>
        </svg>`,
    },
  };

  function syncVideoPair(master, slave) {
    if (!master || !slave) return;
    if (master.readyState >= 2 && slave.readyState >= 2) {
      if (Math.abs(master.currentTime - slave.currentTime) > 0.06) {
        slave.currentTime = master.currentTime;
      }
      if (!master.paused && slave.paused) slave.play().catch(() => {});
      if (master.paused && !slave.paused) slave.pause();
    }
  }

  function loadSyncedVideos(vA, vB, srcA, srcB, posterB) {
    vA.pause();
    vB.pause();
    vA.src = srcA;
    vB.src = srcB;
    if (posterB) vB.poster = posterB;
    vA.currentTime = 0;
    vB.currentTime = 0;
    let readyA = false, readyB = false;
    const go = () => {
      if (readyA && readyB) {
        vA.currentTime = 0;
        vB.currentTime = 0;
        vA.play().catch(() => {});
        vB.play().catch(() => {});
      }
    };
    vA.addEventListener("canplay", () => { readyA = true; go(); }, { once: true });
    vB.addEventListener("canplay", () => { readyB = true; go(); }, { once: true });
    vA.load();
    vB.load();
  }

  let setWhoDecidesRef = null;
  let updateSoundBtnRef = null;

  /* ---- Master Bilingual Application ---- */
  function applyLanguage(lang, isToggle = false) {
    I18N.setLang(lang);
    document.querySelectorAll("#lang-switch .lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === I18N.lang);
    });

    // A key missing from the dictionary (e.g. a cached older i18n.js) keeps the page's own text
    // instead of printing the key itself.
    const tr = (key) => { const v = I18N.t(key); return v === key ? null : v; };
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = tr(el.dataset.i18n);
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const v = tr(el.dataset.i18nHtml);
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const v = tr(el.dataset.i18nPlaceholder);
      if (v !== null) el.placeholder = v;
    });

    if (window.GR_MOTION && window.GR_MOTION.refreshClaims) {
      window.GR_MOTION.refreshClaims(isToggle);
    } else {
      document.querySelectorAll("[data-i18n-claim]").forEach((el) => {
        el.innerHTML = I18N.t(el.dataset.i18nClaim);
      });
    }

    if (updateSoundBtnRef) updateSoundBtnRef();
    if (setWhoDecidesRef) setWhoDecidesRef(activeWd, false);
    setActiveTier(currentTier);

    const metroSvg = document.querySelector("#metro-svg-host svg");
    if (metroSvg) I18N.localizeMetroSvg(metroSvg);
    updateMetroZoomLabel();

    if (CATALOG) {
      populateYears();
      renderTrackFilters();
      renderMatrix();
      renderLibrary();
    }

    if (window.GR_MOTION && window.GR_MOTION.refreshHud) {
      window.GR_MOTION.refreshHud();
    }
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  }

  async function init() {
    const film = document.getElementById("hero-film");
    const playBtn = document.getElementById("hero-play-btn");
    const soundBtn = document.getElementById("hero-sound-btn");
    const tlFill = document.getElementById("hero-tl-fill");
    const chBtns = Array.from(document.querySelectorAll("#hero-chapters .dock-ch"));

    const ICO_PAUSE = '<svg class="dt-ico" viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>';
    const ICO_PLAY  = '<svg class="dt-ico" viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M4 2.5 13.5 8 4 13.5Z"/></svg>';
    const icoMuted = () => `<svg class="dt-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6v4h2.8L9 13V3L5.3 6H2.5Z"/><path d="M11.5 5.5l3 5M14.5 5.5l-3 5"/></svg><span>${esc(I18N.t("sound_off"))}</span>`;
    const icoSound = () => `<svg class="dt-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6v4h2.8L9 13V3L5.3 6H2.5Z"/><path d="M11.4 5.2a3.8 3.8 0 0 1 0 5.6M13.3 3.4a6.4 6.4 0 0 1 0 9.2"/></svg><span>${esc(I18N.t("sound_on"))}</span>`;

    updateSoundBtnRef = () => {
      if (!soundBtn || !film) return;
      soundBtn.classList.toggle("is-on", !film.muted);
      soundBtn.innerHTML = film.muted ? icoMuted() : icoSound();
    };

    if (playBtn && film) {
      playBtn.addEventListener("click", () => {
        if (film.paused) {
          film.play().catch(() => {});
          playBtn.innerHTML = ICO_PAUSE;
        } else {
          film.pause();
          playBtn.innerHTML = ICO_PLAY;
        }
      });
    }

    if (soundBtn && film) {
      soundBtn.addEventListener("click", () => {
        film.muted = !film.muted;
        if (!film.muted) {
          film.volume = 0.72;
          if (film.paused) {
            film.play().catch(() => {});
            if (playBtn) playBtn.innerHTML = ICO_PAUSE;
          }
        }
        updateSoundBtnRef();
      });
    }

    chBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!film) return;
        film.currentTime = Number(btn.dataset.seek || 0);
        if (film.paused) {
          film.play().catch(() => {});
          if (playBtn) playBtn.innerHTML = ICO_PAUSE;
        }
      });
    });

    // 2. Chapter 3 "Who Decides?" Interactive Decision-Loop Theatre
    const wdLeft = document.getElementById("wd-vid-left");
    const wdRight = document.getElementById("wd-vid-right");
    const wdLeftPill = document.getElementById("wd-left-pill");
    const wdRightPill = document.getElementById("wd-right-pill");
    const wdKicker = document.getElementById("wd-stage-kicker");
    const wdTitle = document.getElementById("wd-stage-title");
    const wdStatus = document.getElementById("wd-loop-status");
    const wdSvgHost = document.getElementById("wd-loop-svg-host");

    const setWhoDecides = (key, reloadVideos = true) => {
      const dict = I18N.lang === "zh" ? I18N.WD_DOMAINS_ZH : WD_DOMAINS_EN;
      const d = dict[key];
      if (!d) return;
      activeWd = key;
      document.querySelectorAll("#wd-cards .wd-card").forEach((c) => c.classList.toggle("active", c.dataset.wd === key));
      wdKicker.textContent = d.kicker;
      wdKicker.style.color = d.color;
      wdTitle.textContent = d.title;
      wdStatus.textContent = d.loopStatus;
      wdSvgHost.innerHTML = d.svg();
      document.getElementById("wd-video-pair").classList.toggle("is-wipe", activeVMode === "wipe");
      if (activeVMode === "pair" || activeVMode === "wipe") {
        wdLeftPill.textContent = I18N.t("pill_proxy");
        wdRightPill.textContent = I18N.t("pill_render");
        if (reloadVideos) {
          loadSyncedVideos(wdLeft, wdRight, `assets/ramp/proxy_${key}.mp4`, `assets/ramp/render_${key}.mp4`, `assets/ramp/poster_${key}.jpg`);
        }
      } else {
        wdLeftPill.textContent = d.baseCompareLabel;
        wdRightPill.textContent = d.editCompareLabel;
        if (reloadVideos) {
          loadSyncedVideos(wdLeft, wdRight, `assets/ramp/render_base.mp4`, `assets/ramp/render_${key}.mp4`, `assets/ramp/poster_${key}.jpg`);
        }
      }
    };
    setWhoDecidesRef = setWhoDecides;

    document.querySelectorAll("#wd-cards .wd-card").forEach((card) => {
      card.addEventListener("click", () => setWhoDecides(card.dataset.wd, true));
    });
    document.querySelectorAll("#wd-mode-toggle .wd-mbtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#wd-mode-toggle .wd-mbtn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeVMode = btn.dataset.vmode;
        setWhoDecides(activeWd, true);
      });
    });

    // Wire language switcher buttons
    document.querySelectorAll("#lang-switch .lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang !== I18N.lang) applyLanguage(btn.dataset.lang, true);
      });
    });

    // Apply initial language before video boot & data fetch
    applyLanguage(I18N.lang, false);
    setWhoDecides("director", true);

    // 60fps RAF loop
    const tickFrame = () => {
      syncVideoPair(wdLeft, wdRight);
      if (film && film.duration > 0) {
        const t = film.currentTime;
        const pct = Math.min(100, (t / film.duration) * 100);
        if (tlFill) tlFill.style.width = `${pct.toFixed(1)}%`;
        chBtns.forEach((b) => {
          const s = Number(b.dataset.start);
          const e = Number(b.dataset.end);
          const active = t >= s && (t < e || e >= film.duration - 0.15);
          b.classList.toggle("active", active);
          const bar = b.querySelector(".dsc-bar i");
          if (bar) {
            if (active) bar.style.width = `${Math.max(0, Math.min(100, ((t - s) / Math.max(0.1, e - s)) * 100)).toFixed(1)}%`;
            else bar.style.width = t >= e ? "100%" : "0%";
          }
        });
      }
      requestAnimationFrame(tickFrame);
    };
    requestAnimationFrame(tickFrame);

    document.querySelectorAll("#ladder-paths .path").forEach((c) => {
      c.addEventListener("click", () => setActiveTier(c.dataset.tier));
    });

    const [catRes, svgRes] = await Promise.all([fetch("data/catalog.json"), fetch("assets/metro_exact.svg")]);
    CATALOG = await catRes.json();
    const metroSvgText = await svgRes.text();

    const c = CATALOG.meta.counts;
    document.getElementById("stat-cited").textContent = c.cited_works;
    document.getElementById("stat-systems").textContent = c.systems_total;
    document.getElementById("stat-t3").textContent = c.tier3_total;
    document.getElementById("stat-bench").textContent = c.benchmarks;

    wireExactMetro(metroSvgText);
    populateYears();
    renderTrackFilters();
    renderMatrix();
    renderLibrary();

    document.querySelectorAll("#matrix-pills .pill").forEach((p) => {
      p.addEventListener("click", () => {
        document.querySelectorAll("#matrix-pills .pill").forEach((x) => x.classList.remove("active"));
        p.classList.add("active"); activeMatrixTier = p.dataset.mt; renderMatrix();
      });
    });
    document.getElementById("matrix-search").addEventListener("input", (e) => { matrixQuery = e.target.value; renderMatrix(); });
    document.getElementById("year-filter").addEventListener("change", (e) => { activeYear = e.target.value; visibleCount = 30; renderLibrary(); });
    document.getElementById("rt-only").addEventListener("change", (e) => { rtOnly = e.target.checked; visibleCount = 30; renderLibrary(); });
    document.getElementById("lib-search").addEventListener("input", (e) => { libQuery = e.target.value; visibleCount = 30; renderLibrary(); });
    document.getElementById("lib-sort").addEventListener("change", (e) => { libSort = e.target.value; renderLibrary(); });
    document.getElementById("reset-filters").addEventListener("click", () => {
      activeTrack = "all"; activeYear = "all"; rtOnly = false; libQuery = ""; visibleCount = 30;
      document.getElementById("year-filter").value = "all";
      document.getElementById("rt-only").checked = false;
      document.getElementById("lib-search").value = "";
      renderTrackFilters(); renderLibrary();
    });
    document.getElementById("load-more").addEventListener("click", () => { visibleCount += 40; renderLibrary(); });
    document.getElementById("copy-survey-bib").addEventListener("click", (e) => copyText(document.getElementById("survey-bibtex").textContent, e.currentTarget));
  }

  init().catch((err) => {
    console.error(err);
    document.getElementById("results-count").textContent = "Failed to load catalog data.";
  });
})();
