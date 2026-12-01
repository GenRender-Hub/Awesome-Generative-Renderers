(() => {
  let CATALOG = null;
  let METRO = null;
  let activeMatrixTier = "all";
  let matrixQuery = "";
  let activeTrack = "all";
  let activeYear = "all";
  let rtOnly = false;
  let libQuery = "";
  let libSort = "newest";
  let visibleCount = 30;
  let activePathway = null;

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

  const PATHWAY_META = {
    mfus: { label: "Input or feature fusion (18)", color: "#785c84", bg: "#f3eef7" },
    mbr:  { label: "Control branch or adapter (13)", color: "#a58cb1", bg: "#f7f3fa" },
    mh3:  { label: "MiniMax-H3 ref. seq. (14)", color: "#ad803b", bg: "#f8f1e4" },
    mctx: { label: "Other in-context seq. (4)", color: "#4e6e91", bg: "#edf3f9" },
    mxat: { label: "Cross-attention (3)", color: "#2d7868", bg: "#e9f5f1" },
    mtf:  { label: "Training-free inv. (1)", color: "#b66155", bg: "#f9ecea" },
    mnr:  { label: "Undisclosed (1)", color: "#7d8885", bg: "#f2f3f2" },
    grblue: { label: "Implicit WM contrast (6)", color: "#4e6e91", bg: "#ffffff" },
  };

  const TRACK_ORDER = [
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
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = orig), 1400);
  }

  /* ---- Pure-Code Interactive Architectural Blueprint per Tier ---- */
  function buildTierBlueprint(tier) {
    const timingMap = {
      T0:  "INPUT-DEPENDENT · TEXT ONLY",
      T1:  "INPUT-DEPENDENT · PORTRAIT ANCHORS",
      T2:  "INPUT-DEPENDENT · MULTIMODAL BUNDLE",
      T3a: "S(1:T) PRE-FIXED BEFORE SAMPLING",
      T3b: "CAUSAL STREAM · CHUNK k -> k+1",
    };

    const upstreamSVG = {
      T0: `
        <rect x="22" y="54" width="186" height="148" rx="10" fill="#14211d" stroke="#3c8272" stroke-width="1.4"/>
        <text x="36" y="76" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#7fd0ba" letter-spacing="1">PROMPT BUFFER</text>
        <rect x="36" y="88" width="158" height="72" rx="6" fill="#0c1513" stroke="rgba(127,208,186,0.28)"/>
        <text x="45" y="106" font-family="JetBrains Mono,monospace" font-size="9.3" fill="#dcebe6">"Two fighters duel in</text>
        <text x="45" y="121" font-family="JetBrains Mono,monospace" font-size="9.3" fill="#dcebe6">a stone courtyard;</text>
        <text x="45" y="136" font-family="JetBrains Mono,monospace" font-size="9.3" fill="#f0c87d">red falls at 0:04..."</text>
        <rect x="150" y="128" width="6" height="11" fill="#7fd0ba" class="lbp-blink"/>
        <text x="36" y="182" font-family="JetBrains Mono,monospace" font-size="8.4" fill="rgba(220,235,230,0.62)">LLM rewriter · no geometry</text>
      `,
      T1: `
        <rect x="22" y="42" width="186" height="172" rx="10" fill="#1b1812" stroke="#c99a4b" stroke-width="1.4"/>
        <text x="36" y="63" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#e8c37c" letter-spacing="1">SUBJECT PORTRAITS</text>
        <g transform="translate(36,74)">
          <rect width="74" height="78" rx="7" fill="#291a18" stroke="#d97566" stroke-width="1.3"/>
          <circle cx="37" cy="28" r="12" fill="#d97566" fill-opacity="0.28" stroke="#f09586" stroke-width="1.4"/>
          <path d="M18 62c3-14 35-14 38 0" fill="#d97566" fill-opacity="0.24" stroke="#f09586" stroke-width="1.3"/>
          <text x="37" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#f6b5aa">RED · ID</text>
        </g>
        <g transform="translate(120,74)">
          <rect width="74" height="78" rx="7" fill="#15212d" stroke="#6d98c4" stroke-width="1.3"/>
          <circle cx="37" cy="28" r="12" fill="#6d98c4" fill-opacity="0.28" stroke="#9ec4eb" stroke-width="1.4"/>
          <path d="M18 62c3-14 35-14 38 0" fill="#6d98c4" fill-opacity="0.24" stroke="#9ec4eb" stroke-width="1.3"/>
          <text x="37" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#b4d4f5">BLUE · ID</text>
        </g>
        <rect x="36" y="162" width="158" height="36" rx="6" fill="#11100d" stroke="rgba(232,195,124,0.32)" stroke-dasharray="3 3"/>
        <text x="45" y="178" font-family="JetBrains Mono,monospace" font-size="8.4" fill="#e8c37c">+ text prompt</text>
        <text x="45" y="191" font-family="JetBrains Mono,monospace" font-size="8" fill="rgba(240,234,220,0.58)">motion &amp; layout left open</text>
      `,
      T2: `
        <rect x="22" y="34" width="186" height="188" rx="10" fill="#1e1514" stroke="#c86b5e" stroke-width="1.4"/>
        <text x="36" y="54" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#ef9c8f" letter-spacing="1">MULTIMODAL BUNDLE</text>
        <rect x="36" y="64" width="74" height="34" rx="5" fill="#2c1918" stroke="#e0887b" stroke-width="1.1"/>
        <text x="73" y="84" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.3" font-weight="700" fill="#f7bbb1">RED + BLUE ID</text>
        <rect x="118" y="64" width="76" height="34" rx="5" fill="#1b1822" stroke="#b79cc4" stroke-width="1.1"/>
        <text x="156" y="84" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.3" font-weight="700" fill="#d9c4e3">0:04 CUE</text>
        <rect x="36" y="106" width="158" height="44" rx="5" fill="#141112" stroke="rgba(239,156,143,0.45)"/>
        <text x="44" y="120" font-family="JetBrains Mono,monospace" font-size="7.8" fill="rgba(246,220,214,0.75)">DRIVING MOTION CLIP</text>
        <g stroke="#ef9c8f" stroke-width="1.2" opacity="0.88">
          <rect x="44" y="126" width="26" height="17" rx="2" fill="rgba(239,156,143,0.1)"/>
          <rect x="76" y="126" width="26" height="17" rx="2" fill="rgba(239,156,143,0.14)"/>
          <rect x="108" y="126" width="26" height="17" rx="2" fill="rgba(239,156,143,0.18)"/>
          <rect x="140" y="126" width="26" height="17" rx="2" fill="rgba(239,156,143,0.25)"/>
          <path d="M51 140l6-9 5 4M84 140l5-10 6 5M116 139l6-8 6 7M146 140l12-2" fill="none"/>
        </g>
        <rect x="36" y="158" width="158" height="48" rx="5" fill="#141112" stroke="rgba(232,195,124,0.45)"/>
        <text x="44" y="172" font-family="JetBrains Mono,monospace" font-size="7.8" fill="#e8c37c">AUDIO + TIMED SCRIPT</text>
        <path d="M44 191h12l4-10 5 18 5-14 5 12 4-8 6 11 5-16 5 14 4-7 6 9 5-12 5 8h40" fill="none" stroke="#e8c37c" stroke-width="1.5" stroke-linecap="round"/>
      `,
      T3a: `
        <rect x="22" y="34" width="186" height="188" rx="10" fill="#1a1620" stroke="#9e7fb0" stroke-width="1.5"/>
        <text x="36" y="54" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#cfb6df" letter-spacing="1">PRE-FIXED 3D CLIP S(1:T)</text>
        <rect x="36" y="64" width="158" height="90" rx="6" fill="#110f16" stroke="rgba(207,182,223,0.38)"/>
        <path d="M44 140 L186 140 M60 140 L76 118 L154 118 L170 140 M88 118 L88 76 M142 118 L142 76" stroke="rgba(207,182,223,0.25)" stroke-width="1" fill="none"/>
        <!-- Articulated clay proxy skeletons -->
        <g stroke="#d5bde4" stroke-width="1.6" stroke-linecap="round" fill="none">
          <circle cx="88" cy="118" r="5" fill="#d5bde4" fill-opacity="0.25"/>
          <path d="M88 123 L78 134 L66 136 M88 123 L99 131 L110 136 M85 126 L101 124"/>
          <circle cx="136" cy="92" r="5" fill="#d5bde4" fill-opacity="0.25"/>
          <path d="M136 97 L134 118 L124 136 M134 118 L146 136 M136 104 L117 112"/>
        </g>
        <!-- Camera frustum path -->
        <path d="M52 84 Q102 68 158 80" fill="none" stroke="#a684bd" stroke-width="1.3" stroke-dasharray="3 2"/>
        <polygon points="52,84 62,79 62,89" fill="#a684bd"/>
        <text x="44" y="150" font-family="JetBrains Mono,monospace" font-size="7.5" fill="#b79cc9">CLAY / SKELETON / CAM LOCKED</text>
        <rect x="36" y="162" width="158" height="44" rx="6" fill="#131018" stroke="rgba(207,182,223,0.28)"/>
        <text x="44" y="177" font-family="JetBrains Mono,monospace" font-size="8" fill="#e8c37c">+ PORTRAIT REFS (A)</text>
        <rect x="44" y="185" width="142" height="10" rx="4" fill="#282033"/>
        <rect x="44" y="185" width="142" height="10" rx="4" fill="#9e7fb0" fill-opacity="0.55"/>
        <line x1="138" y1="183" x2="138" y2="197" stroke="#f5c35e" stroke-width="1.8"/>
        <text x="142" y="193" font-family="JetBrains Mono,monospace" font-size="7.5" font-weight="700" fill="#fff">0:04</text>
      `,
      T3b: `
        <rect x="22" y="34" width="186" height="188" rx="10" fill="#111a22" stroke="#6a95bf" stroke-width="1.5"/>
        <text x="36" y="54" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#9bc3e8" letter-spacing="1">LIVE ENGINE STATE s(t)</text>
        <rect x="36" y="64" width="158" height="66" rx="6" fill="#0b1218" stroke="rgba(155,195,232,0.35)"/>
        <text x="44" y="80" font-family="JetBrains Mono,monospace" font-size="8.2" fill="#82d9be">entity[red].state = DOWN</text>
        <text x="44" y="95" font-family="JetBrains Mono,monospace" font-size="8.2" fill="#9bc3e8">entity[blue].pose = PIVOT</text>
        <text x="44" y="110" font-family="JetBrains Mono,monospace" font-size="8.2" fill="#e8c37c">tick = 0:04 · chunk_k</text>
        <text x="44" y="123" font-family="JetBrains Mono,monospace" font-size="7.6" fill="rgba(155,195,232,0.62)">authoritative rule ledger</text>
        <!-- Chunk queue -->
        <text x="36" y="148" font-family="JetBrains Mono,monospace" font-size="7.8" fill="rgba(155,195,232,0.75)">CAUSAL CHUNK STREAM</text>
        <g transform="translate(36,155)">
          <rect x="0" y="0" width="44" height="24" rx="4" fill="#182735" stroke="#4e6e91"/>
          <text x="22" y="15" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" fill="#8fb3d4">k-1</text>
          <rect x="54" y="0" width="48" height="24" rx="4" fill="#244462" stroke="#8fc1ed" stroke-width="1.5"/>
          <text x="78" y="15" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.2" font-weight="700" fill="#fff">k LIVE</text>
          <rect x="112" y="0" width="46" height="24" rx="4" fill="#131f2a" stroke="#4e6e91" stroke-dasharray="3 2"/>
          <text x="135" y="15" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" fill="#6f8da8">k+1</text>
        </g>
        <text x="36" y="202" font-family="JetBrains Mono,monospace" font-size="7.8" fill="#82d9be">KV memory yields to s(t)</text>
      `,
    };

    const busSVG = {
      T0: `
        <path d="M210 128 H320" stroke="#53a490" stroke-width="2" stroke-dasharray="4 4" class="lbp-flow"/>
        <polygon points="322,128 313,123 313,133" fill="#53a490"/>
        <rect x="225" y="102" width="78" height="19" rx="9" fill="#14231f" stroke="#3c8272"/>
        <text x="264" y="114.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" fill="#8cd9c4">TEXT PRIOR</text>
      `,
      T1: `
        <path d="M210 104 H320" stroke="#d8a852" stroke-width="2.3" class="lbp-flow"/>
        <polygon points="322,104 313,99 313,109" fill="#d8a852"/>
        <path d="M210 162 H320" stroke="rgba(216,168,82,0.45)" stroke-width="1.4" stroke-dasharray="3 4"/>
        <rect x="226" y="79" width="76" height="18" rx="9" fill="#211b11" stroke="#c99a4b"/>
        <text x="264" y="91" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.8" fill="#f0cb82">ID LOCKED</text>
        <text x="264" y="176" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.6" fill="rgba(240,203,130,0.65)">MOTION OPEN</text>
      `,
      T2: `
        <path d="M210 82 C258 82, 266 112, 320 112" fill="none" stroke="#e0887b" stroke-width="1.8" class="lbp-flow"/>
        <path d="M210 128 H320" fill="none" stroke="#ef9c8f" stroke-width="2.1" class="lbp-flow"/>
        <path d="M210 180 C258 180, 266 144, 320 144" fill="none" stroke="#e8c37c" stroke-width="1.8" class="lbp-flow"/>
        <polygon points="322,128 313,123 313,133" fill="#ef9c8f"/>
        <rect x="222" y="117" width="84" height="21" rx="10" fill="#261716" stroke="#c86b5e"/>
        <text x="264" y="130.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.8" font-weight="700" fill="#f7bbb1">MODEL ROUTES</text>
      `,
      T3a: `
        <path d="M210 112 H320" stroke="#b38ecc" stroke-width="3.2" class="lbp-flow"/>
        <polygon points="324,112 313,106 313,118" fill="#b38ecc"/>
        <path d="M210 176 C262 176, 268 142, 320 142" fill="none" stroke="#d8a852" stroke-width="1.7" stroke-dasharray="4 3"/>
        <rect x="220" y="84" width="88" height="20" rx="10" fill="#22192b" stroke="#9e7fb0"/>
        <text x="264" y="97" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.8" font-weight="700" fill="#dec8ec">FRAME-ALIGNED</text>
        <text x="264" y="186" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.6" fill="#e8c37c">+ APPEARANCE</text>
      `,
      T3b: `
        <path d="M210 112 H320" stroke="#7fb2e3" stroke-width="3.2" stroke-dasharray="9 5" class="lbp-flow"/>
        <polygon points="324,112 313,106 313,118" fill="#7fb2e3"/>
        <path d="M320 196 C276 214, 252 214, 210 196" fill="none" stroke="#5cc4a5" stroke-width="1.6" stroke-dasharray="4 3"/>
        <polygon points="208,195 218,192 214,202" fill="#5cc4a5"/>
        <rect x="220" y="84" width="88" height="20" rx="10" fill="#132231" stroke="#6a95bf"/>
        <text x="264" y="97" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.8" font-weight="700" fill="#b7daf7">CHUNK STREAM</text>
        <text x="264" y="226" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.5" fill="#7fd0ba">NEXT ACTION LOOP</text>
      `,
    };

    // Right Courtyard Duel Viewport (x=328..658, y=34..222)
    const stageSVG = {
      T0: `
        <!-- Unpinned ghosted fighters + ambiguous camera -->
        <g opacity="0.42" class="lbp-drift">
          <circle cx="424" cy="116" r="11" fill="none" stroke="#e07a6a" stroke-width="1.6" stroke-dasharray="3 3"/>
          <path d="M424 127 L418 164 L404 192 M418 164 L434 192 M424 138 L450 144" stroke="#e07a6a" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
        </g>
        <g opacity="0.82">
          <circle cx="446" cy="112" r="11" fill="rgba(224,122,106,0.22)" stroke="#f09586" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M446 123 L442 162 L428 192 M442 162 L458 192 M446 136 L476 142" stroke="#f09586" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>
          <text x="446" y="95" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.2" fill="#f09586">RED? (STANDING)</text>
        </g>
        <g opacity="0.78">
          <circle cx="556" cy="114" r="11" fill="rgba(123,174,224,0.22)" stroke="#9ec4eb" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M556 125 L558 162 L544 192 M558 162 L572 192 M556 138 L526 144" stroke="#9ec4eb" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>
          <text x="556" y="95" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.2" fill="#9ec4eb">BLUE?</text>
        </g>
        <rect x="346" y="46" width="132" height="19" rx="4" fill="rgba(14,22,20,0.8)" stroke="rgba(127,208,186,0.4)"/>
        <text x="354" y="59" font-family="JetBrains Mono,monospace" font-size="8" fill="#8cd9c4">LAYOUT &amp; FACES INVENTED</text>
      `,
      T1: `
        <!-- Sharp locked heads with gold rings, loose dashed bodies -->
        <g>
          <circle cx="444" cy="110" r="16" fill="none" stroke="#e8c37c" stroke-width="1.4" stroke-dasharray="3 2"/>
          <circle cx="444" cy="110" r="11" fill="#c95b4c" stroke="#f7c8bd" stroke-width="1.6"/>
          <path d="M444 121 L440 160 L426 192 M440 160 L456 192 M444 134 L474 142" stroke="rgba(240,149,134,0.72)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
          <text x="444" y="88" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#f0cb82">ID LOCKED</text>
        </g>
        <g>
          <circle cx="556" cy="110" r="16" fill="none" stroke="#e8c37c" stroke-width="1.4" stroke-dasharray="3 2"/>
          <circle cx="556" cy="110" r="11" fill="#4f7eac" stroke="#bdd9f5" stroke-width="1.6"/>
          <path d="M556 121 L558 160 L544 192 M558 160 L572 192 M556 134 L526 142" stroke="rgba(158,196,235,0.72)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
          <text x="556" y="88" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#f0cb82">ID LOCKED</text>
        </g>
        <rect x="346" y="46" width="154" height="19" rx="4" fill="rgba(26,21,13,0.85)" stroke="rgba(232,195,124,0.5)"/>
        <text x="354" y="59" font-family="JetBrains Mono,monospace" font-size="8" fill="#f0cb82">CAST FIXED · POSE DRIFTS</text>
      `,
      T2: `
        <!-- Solid bodies with routing ambiguity swap arc -->
        <g>
          <circle cx="436" cy="128" r="11" fill="#c95b4c" stroke="#f7c8bd" stroke-width="1.6"/>
          <path d="M436 139 L426 168 L406 190 M426 168 L448 190 M436 146 L468 140" stroke="#e6897b" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        </g>
        <g>
          <circle cx="552" cy="108" r="11" fill="#4f7eac" stroke="#bdd9f5" stroke-width="1.6"/>
          <path d="M552 119 L548 158 L532 190 M548 158 L568 190 M552 132 L512 138" stroke="#85b5e3" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        </g>
        <!-- Swap / leakage warning arc -->
        <path d="M454 114 Q494 86 534 102" fill="none" stroke="#ef9c8f" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="494" y="84" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.8" fill="#f7bbb1">OUTFIT / ENTITY ROUTING</text>
        <rect x="346" y="46" width="174" height="19" rx="4" fill="rgba(34,20,19,0.85)" stroke="rgba(239,156,143,0.55)"/>
        <text x="354" y="59" font-family="JetBrains Mono,monospace" font-size="8" fill="#f7bbb1">REFS COMPOSED · NO 3D LOCK</text>
      `,
      T3a: `
        <!-- Locked 3D camera frustum + precise 0:04 knockdown geometry -->
        <path d="M352 72 L456 176 L352 196 Z" fill="rgba(158,127,176,0.11)" stroke="rgba(207,182,223,0.4)" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="352" cy="72" r="4" fill="#cfb6df"/>
        <!-- Red fighter precisely knocked down on ground at 0:04 -->
        <g>
          <rect x="394" y="156" width="96" height="40" rx="5" fill="rgba(158,127,176,0.12)" stroke="#b38ecc" stroke-width="1.2" stroke-dasharray="4 2"/>
          <circle cx="468" cy="172" r="9.5" fill="#c95b4c" stroke="#f7c8bd" stroke-width="1.6"/>
          <path d="M459 175 L430 182 L404 188 M430 182 L416 172 M450 177 L466 188" stroke="#f09586" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <text x="442" y="150" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#dec8ec">RED · DOWN @ 0:04</text>
        </g>
        <!-- Blue fighter locked in standing victory stance -->
        <g>
          <rect x="526" y="92" width="66" height="104" rx="5" fill="rgba(158,127,176,0.1)" stroke="#b38ecc" stroke-width="1.2" stroke-dasharray="4 2"/>
          <circle cx="558" cy="108" r="10.5" fill="#4f7eac" stroke="#bdd9f5" stroke-width="1.6"/>
          <path d="M558 119 L556 158 L540 190 M556 158 L576 190 M558 131 L526 146" stroke="#8fc1ed" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <text x="559" y="86" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#dec8ec">BLUE · LOCKED</text>
        </g>
        <rect x="346" y="46" width="166" height="19" rx="4" fill="rgba(30,22,38,0.88)" stroke="#9e7fb0"/>
        <text x="354" y="59" font-family="JetBrains Mono,monospace" font-size="8" fill="#dec8ec">CLIP GEOMETRY ALIGNED</text>
      `,
      T3b: `
        <!-- Live 3D bounding boxes + suppressed stale visual memory ghost -->
        <!-- Suppressed stale memory ghost (crossed out) -->
        <g opacity="0.34">
          <circle cx="446" cy="112" r="9.5" fill="none" stroke="#e07a6a" stroke-width="1.2" stroke-dasharray="2 2"/>
          <path d="M446 122 L446 154 M436 106 L456 126 M456 106 L436 126" stroke="#e07a6a" stroke-width="1.4" fill="none"/>
          <text x="446" y="98" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.2" fill="#f09586">STALE KV OVERRIDDEN</text>
        </g>
        <!-- Authoritative 3D box keeping Red DOWN -->
        <g>
          <rect x="392" y="154" width="102" height="42" rx="4" fill="rgba(106,149,191,0.16)" stroke="#7fb2e3" stroke-width="1.6"/>
          <circle cx="470" cy="172" r="9.5" fill="#c95b4c" stroke="#f7c8bd" stroke-width="1.6"/>
          <path d="M461 175 L430 182 L404 188 M430 182 L416 172 M452 177 L468 188" stroke="#f09586" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <rect x="392" y="140" width="84" height="14" rx="2" fill="#244462"/>
          <text x="434" y="150" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.5" font-weight="700" fill="#fff">ID#01 · DOWN</text>
        </g>
        <!-- Authoritative 3D box for Blue pivoting -->
        <g>
          <rect x="524" y="90" width="70" height="106" rx="4" fill="rgba(106,149,191,0.14)" stroke="#7fb2e3" stroke-width="1.6"/>
          <circle cx="558" cy="108" r="10.5" fill="#4f7eac" stroke="#bdd9f5" stroke-width="1.6"/>
          <path d="M558 119 L556 158 L540 190 M556 158 L576 190 M558 131 L526 146" stroke="#8fc1ed" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <rect x="524" y="76" width="70" height="14" rx="2" fill="#244462"/>
          <text x="559" y="86" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.5" font-weight="700" fill="#fff">ID#02 · LIVE</text>
        </g>
        <rect x="346" y="46" width="184" height="19" rx="4" fill="rgba(14,28,40,0.9)" stroke="#6a95bf"/>
        <text x="354" y="59" font-family="JetBrains Mono,monospace" font-size="8" fill="#9bc3e8">LIVE STATE OVERRIDES MEMORY</text>
      `,
    };

    const svg = `
      <svg class="lbp-svg" viewBox="0 0 680 246" fill="none" role="img" aria-label="Interactive architectural specification diagram for ${tier}">
        <!-- Subtle blueprint grid -->
        <defs>
          <pattern id="lbp-grid" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.85" fill="rgba(255,255,255,0.09)"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="680" height="246" fill="url(#lbp-grid)"/>

        <!-- Column micro-headers -->
        <text x="24" y="21" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="rgba(255,255,255,0.45)" letter-spacing="1.2">01 · UPSTREAM SPECIFICATION</text>
        <text x="330" y="21" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="rgba(255,255,255,0.45)" letter-spacing="1.2">02 · COURTYARD DUEL CANVAS (t = 0:04)</text>

        <!-- Upstream panel -->
        ${upstreamSVG[tier]}

        <!-- Signal bus -->
        ${busSVG[tier]}

        <!-- Right courtyard canvas frame -->
        <rect x="328" y="34" width="330" height="188" rx="10" fill="#0d1614" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
        <!-- Perspective courtyard stone floor lines -->
        <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
          <line x1="336" y1="194" x2="650" y2="194"/>
          <line x1="354" y1="176" x2="632" y2="176"/>
          <line x1="378" y1="160" x2="608" y2="160"/>
          <line x1="410" y1="160" x2="368" y2="216"/>
          <line x1="493" y1="160" x2="493" y2="216"/>
          <line x1="576" y1="160" x2="618" y2="216"/>
        </g>
        ${stageSVG[tier]}
        <!-- Subtle timeline ruler at bottom of right canvas -->
        <line x1="346" y1="210" x2="640" y2="210" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <circle cx="520" cy="210" r="3.2" fill="#f5c35e"/>
        <text x="346" y="206" font-family="JetBrains Mono,monospace" font-size="7.4" fill="rgba(255,255,255,0.42)">0:00</text>
        <text x="520" y="204" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.6" font-weight="700" fill="#f5c35e">0:04</text>
        <text x="640" y="206" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="7.4" fill="rgba(255,255,255,0.42)">0:08</text>
      </svg>
    `;
    return { svg, timing: timingMap[tier] || "" };
  }

  /* ---- Perspective Ladder Live Inspector ---- */
  function setActiveTier(tier) {
    const d = TIER_INFO[tier];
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
        cells.map(([n, st]) => `<div class="f-cell ${st}"><strong>${n}</strong><small>${st[0].toUpperCase() + st.slice(1)}</small></div>`).join("");
    };
    renderRow("row-appearance", "A · Look", d.A);
    renderRow("row-structure", "S · Struct", d.S);
    document.getElementById("duel-kicker").textContent = d.kicker;
    document.getElementById("duel-up").textContent = d.up;
    document.getElementById("duel-syn").textContent = d.syn;
    document.getElementById("duel-fail").textContent = d.fail;
  }

  /* ---- 1:1 Native Interactive Figure 2 Metro Evolution Map ---- */
  function wireExactMetro(svgText) {
    const host = document.getElementById("metro-svg-host");
    host.innerHTML = svgText;
    const svg = host.querySelector("svg");
    if (!svg) return;

    // Lineage filter pills highlight exact subway tracks & stations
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

    // Panel (b) pathway legend interactively highlights matching terminal chips + monthly bars!
    svg.querySelectorAll(".metro-pw-legend").forEach((leg) => {
      leg.addEventListener("click", () => {
        const pw = leg.dataset.pw;
        activePathway = activePathway === pw ? null : pw;
        svg.querySelectorAll(".metro-pw-legend").forEach((l) => l.classList.toggle("active", l.dataset.pw === activePathway));
        svg.querySelectorAll(".metro-bar-blk").forEach((b) => b.classList.toggle("dimmed", Boolean(activePathway && b.dataset.pw !== activePathway)));
        svg.querySelectorAll(".metro-tchip").forEach((c) => c.classList.toggle("dimmed", Boolean(activePathway && c.dataset.pw !== activePathway)));
      });
    });

    // Zoom toggle
    const scroller = document.getElementById("metro-svg-scroll");
    const zoomBtn = document.getElementById("metro-zoom-btn");
    zoomBtn.addEventListener("click", () => {
      const z = scroller.classList.toggle("zoomed");
      zoomBtn.textContent = z ? "🔍 Fit 100%" : "🔍 Zoom 145%";
    });
  }

  /* ---- System Matrix ---- */
  function formatRtBadge(s) {
    const note = s.realtime_note || (s.realtime ? "Yes" : "No");
    if (s.realtime) {
      const clean = note === "Yes" ? "Real-Time" : note.replace(/^Yes\s*\((.*)\)$/, "$1");
      return `<span class="rt-badge fast">⚡ ${esc(clean)}</span>`;
    }
    if (/var\./i.test(note)) return `<span class="rt-badge var">${esc(note)}</span>`;
    if (note === "No") return `<span class="rt-badge slow">${s.tier === "T3a" ? "Pre-fixed clip" : "Sub-RT"}</span>`;
    return `<span class="rt-badge slow">${esc(note)}</span>`;
  }

  function renderMatrix() {
    const tbody = document.getElementById("matrix-tbody");
    const q = matrixQuery.trim().toLowerCase();
    const rows = CATALOG.systems.filter((s) => {
      if (activeMatrixTier === "rt" && !s.realtime) return false;
      if (activeMatrixTier !== "all" && activeMatrixTier !== "rt" && s.tier !== activeMatrixTier) return false;
      if (!q) return true;
      return `${s.name} ${s.tier} ${s.upstream} ${s.inputs} ${s.state_owner} ${s.injection} ${s.training_data} ${s.realtime_note}`.toLowerCase().includes(q);
    });
    tbody.innerHTML = rows.length
      ? rows
          .map((s) => {
            const nameHtml = s.url ? `<a class="sys-link" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a>` : `<span class="sys-link">${esc(s.name)}</span>`;
            return `<tr>
              <td>${nameHtml}<span class="t-badge ${esc(s.tier)}">${esc(s.tier)}</span></td>
              <td>${esc(s.upstream)}</td><td>${esc(s.inputs)}</td><td>${esc(s.state_owner)}</td>
              <td>${esc(s.injection)}</td><td>${esc(s.training_data)}</td><td>${formatRtBadge(s)}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--muted);">No matching systems.</td></tr>`;
  }

  /* ---- Library ---- */
  function renderTrackFilters() {
    const box = document.getElementById("track-filters");
    const counts = { all: CATALOG.papers.length };
    for (const p of CATALOG.papers) counts[p.track] = (counts[p.track] || 0) + 1;
    box.innerHTML = TRACK_ORDER.map(([id, lbl]) => {
      return `<button type="button" class="track-btn ${activeTrack === id ? "active" : ""}" data-track="${esc(id)}"><b>${esc(lbl)}</b><span>${counts[id] || 0}</span></button>`;
    }).join("");
    box.querySelectorAll(".track-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeTrack = b.dataset.track; visibleCount = 30; renderTrackFilters(); renderLibrary();
      });
    });
  }

  function populateYears() {
    const sel = document.getElementById("year-filter");
    const years = [...new Set(CATALOG.papers.map((p) => p.year).filter(Boolean))].sort((a, b) => b.localeCompare(a));
    sel.innerHTML = `<option value="all">All years</option>` + years.map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join("");
  }

  function renderLibrary() {
    const q = libQuery.trim().toLowerCase();
    let list = CATALOG.papers.filter((p) => {
      if (activeTrack !== "all" && p.track !== activeTrack) return false;
      if (activeYear !== "all" && p.year !== activeYear) return false;
      if (rtOnly && !p.realtime) return false;
      if (!q) return true;
      return `${p.name} ${p.title} ${p.authors} ${p.year} ${p.eprint} ${p.track} ${p.summary} ${p.venue}`.toLowerCase().includes(q);
    });
    list = [...list].sort((a, b) => {
      if (libSort === "newest") return (b.year || "0").localeCompare(a.year || "0") || a.title.localeCompare(b.title);
      if (libSort === "oldest") return (a.year || "9").localeCompare(b.year || "9") || a.title.localeCompare(b.title);
      return a.title.localeCompare(b.title);
    });
    document.getElementById("results-count").textContent = `Showing ${Math.min(visibleCount, list.length)} of ${list.length} cited works`;
    const slice = list.slice(0, visibleCount);
    const el = document.getElementById("paper-list");
    el.innerHTML = slice.length
      ? slice
          .map((p, idx) => {
            const titleHtml = p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title);
            const rtChip = p.realtime ? `<span class="rt-badge fast">⚡ ${esc((p.realtime_note || "Real-Time").replace(/^Yes\s*\((.*)\)$/, "$1"))}</span>` : "";
            const linkHtml = p.eprint
              ? `<a class="p-lnk" href="https://arxiv.org/abs/${esc(p.eprint)}" target="_blank" rel="noopener">arXiv:${esc(p.eprint)} ↗</a>`
              : p.url
              ? `<a class="p-lnk" href="${esc(p.url)}" target="_blank" rel="noopener">Paper / Link ↗</a>`
              : "";
            return `<article class="paper-item">
              <div class="paper-top">
                <span class="t-badge ${esc(p.track)}">${esc(p.track)}</span>
                ${p.name ? `<b style="color:var(--ink);">${esc(p.name)}</b>` : ""}
                ${p.year ? `<span>${esc(p.year)}</span>` : ""}
                ${rtChip}
              </div>
              <h3>${titleHtml}</h3>
              ${p.authors ? `<p class="p-auth">${esc(p.authors)}</p>` : ""}
              ${p.summary ? `<p class="p-sum">${esc(p.summary)}</p>` : ""}
              <div class="p-foot"><div>${linkHtml}</div>${p.bibtex ? `<button type="button" class="copy-btn" data-idx="${idx}">Copy BibTeX</button>` : ""}</div>
            </article>`;
          })
          .join("")
      : `<p style="padding:24px 0;color:var(--muted);">No works match the current filters.</p>`;

    el.querySelectorAll(".copy-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const item = slice[Number(b.dataset.idx)];
        if (item && item.bibtex) copyText(item.bibtex, b);
      });
    });

    const lm = document.getElementById("load-more");
    if (list.length > visibleCount) {
      lm.style.display = "inline-flex";
      lm.textContent = `Show more (${list.length - visibleCount} remaining)`;
    } else {
      lm.style.display = "none";
    }
  }

  /* ---- Chapter 3 Ramp Story & Animated Decision Loops ---- */
  const RAMP_SCENARIOS = {
    base: {
      dot: "#c0392b",
      eventPct: 40,
      caption: "<b>Baseline Ramp Shot:</b> Red ball rolls down and knocks the blue ball through the exit archway (~2.0 s).",
    },
    director: {
      dot: "#ad803b",
      eventPct: 54,
      caption: "<b>Creative Production · Director Decides:</b> Red ball delays +0.6 s on a locked camera—edit one thing without reshooting.",
    },
    engine: {
      dot: "#785c84",
      eventPct: 16,
      caption: "<b>Interactive Worlds · Engine Decides:</b> Player removes the blue ball at 0.7 s—authoritative state overrides visual memory.",
    },
    robot: {
      dot: "#1e5246",
      eventPct: 31,
      caption: "<b>Physical &amp; Embodied · Simulator &amp; Scene Decide:</b> Robot gripper picks up the blue ball before the red ball glides underneath.",
    },
  };

  const WD_DOMAINS = {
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
          <!-- Column labels -->
          <g font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#5e6d68" letter-spacing="0.8">
            <text x="86" y="16" text-anchor="middle">FINAL SAY</text>
            <text x="256" y="16" text-anchor="middle">SPECIFICATION</text>
            <text x="434" y="16" text-anchor="middle">RENDERS</text>
            <text x="594" y="16" text-anchor="middle">RESULT</text>
          </g>
          <!-- Outside agent drafting into specification -->
          <rect x="200" y="25" width="112" height="26" rx="13" fill="#e8f4ef" stroke="#2d7868" stroke-width="1.3"/>
          <text x="256" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#1e5246">Agents draft</text>
          <path d="M256 51 V68" stroke="#2d7868" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-ag)"/>

          <!-- Main loop paths -->
          <path id="loop-dir-main" d="M148 102 H188 M324 102 H372 M496 102 H538" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M148 102 H186" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M324 102 H370" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M496 102 H536" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <!-- Closing feedback return wire -->
          <path id="loop-dir-ret" d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#ad803b" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-d)"/>
          <rect x="250" y="154" width="180" height="22" rx="11" fill="#fdf8ee" stroke="#e4cfa5" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#8b6220">review, change one thing</text>

          <!-- Final Say: Director (double border + pulse halo) -->
          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#ad803b" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#fffdf8" stroke="#ad803b" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#ad803b" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12.5" font-weight="700" fill="#182723">Director</text>
          <text x="86" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#8b6220">hit 0.5 s later</text>

          <!-- Specification stack (T1/T2/T3a) -->
          <rect x="190" y="69" width="132" height="66" rx="9" fill="#ffffff" stroke="#cfd8d3" stroke-width="1.2"/>
          <rect x="197" y="75" width="118" height="16" rx="4" fill="#fbf3e2" stroke="#d4a653" stroke-width="0.9"/>
          <text x="256" y="86.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#8a6121">T1 references</text>
          <rect x="197" y="94" width="118" height="16" rx="4" fill="#faeae7" stroke="#c86b5e" stroke-width="0.9"/>
          <text x="256" y="105.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#943f34">T2 storyboard</text>
          <rect x="197" y="113" width="118" height="16" rx="4" fill="#f3ecf7" stroke="#8b6a98" stroke-width="1.2"/>
          <text x="256" y="124.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#634570">T3a white-box clay</text>

          <!-- Video model node -->
          <rect x="374" y="78" width="122" height="48" rx="9" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.5"/>
          <text x="435" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#ffffff">Video Model</text>
          <text x="435" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#9cd0be">renders pixels</text>

          <!-- Result: Draft shot -->
          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Draft Shot</text>
          <text x="595" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">locked layout</text>

          <!-- Glowing animated pulse traveling around closed loop -->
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
          <!-- Outside coding agent writing rules into engine -->
          <rect x="26" y="25" width="120" height="26" rx="13" fill="#e8f4ef" stroke="#2d7868" stroke-width="1.3"/>
          <text x="86" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#1e5246">Coding agent</text>
          <path d="M86 51 V75" stroke="#2d7868" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-ag2)"/>
          <text x="95" y="66" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#1e5246">rules</text>

          <!-- Main horizontal arrows -->
          <path d="M148 102 H186" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M324 102 H370" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M496 102 H536" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <!-- Closing feedback return wire -->
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#785c84" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-e)"/>
          <rect x="246" y="154" width="188" height="22" rx="11" fill="#f6f1fa" stroke="#d5c2df" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#634570">live player action: remove ball</text>

          <!-- Final Say: Engine state and rules -->
          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#785c84" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#fcfafe" stroke="#785c84" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#785c84" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12.5" font-weight="700" fill="#182723">Engine</text>
          <text x="86" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#634570">state &amp; rules</text>

          <!-- Specification: T3b White-box frames -->
          <rect x="190" y="78" width="132" height="48" rx="9" fill="#f3ecf7" stroke="#785c84" stroke-width="1.5"/>
          <text x="256" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#5e416b">White-Box Frames</text>
          <text x="256" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#785c84">T3b chunk stream</text>

          <!-- Video model -->
          <rect x="374" y="78" width="122" height="48" rx="9" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.5"/>
          <text x="435" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#ffffff">Video Model</text>
          <text x="435" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#9cd0be">causal memory</text>

          <!-- Player -->
          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Player</text>
          <text x="595" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">interactive play</text>

          <!-- Glowing animated pulse -->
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

          <!-- Top training / prediction branch: Simulator -> Video Model -> Planner -->
          <rect x="196" y="24" width="120" height="32" rx="8" fill="#f7f2fa" stroke="#785c84" stroke-width="1.8"/>
          <rect x="200" y="28" width="112" height="24" rx="5" fill="none" stroke="#785c84" stroke-width="0.8" stroke-opacity="0.5"/>
          <text x="256" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#5e416b">Simulator (T3a)</text>

          <path d="M316 40 H370" stroke="#785c84" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-sim)"/>
          <rect x="374" y="24" width="122" height="32" rx="8" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.3"/>
          <text x="435" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Video Model</text>

          <path d="M435 56 V75" stroke="#785c84" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-sim)"/>
          <text x="444" y="69" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#634570">sim2real data / rollouts</text>

          <!-- Main physical control loop -->
          <path d="M148 102 H186" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M324 102 H370" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M496 102 H536" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#1e5246" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-r)"/>
          <rect x="242" y="154" width="196" height="22" rx="11" fill="#ebf6f1" stroke="#bdd9ce" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#1e5246">physical grasp confirms contact</text>

          <!-- Final Say: Physical scene (the real table) -->
          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#1e5246" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#f7fcfa" stroke="#1e5246" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#1e5246" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Physical Scene</text>
          <text x="86" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#1e5246">the real table</text>

          <!-- Camera observation -->
          <rect x="190" y="78" width="132" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="256" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#182723">Camera Obs.</text>
          <text x="256" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">realigns state</text>

          <!-- Planner -->
          <rect x="374" y="78" width="122" height="48" rx="20" fill="#e8f4ef" stroke="#1e5246" stroke-width="1.6"/>
          <text x="435" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#1e5246">Planner / Policy</text>
          <text x="435" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#2d6e5e">robot control</text>

          <!-- Robot arm -->
          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#182723">Robot Arm</text>
          <text x="595" y="115" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.2" fill="#5b6d68">lifts blue ball</text>

          <!-- Glowing pulse on real-world loop + secondary sim-to-real pulse -->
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

  function telemetryFor(sc, t) {
    if (sc === "robot") {
      if (t < 1.35) return "STATE: GRIPPER_APPROACH";
      if (t < 1.72) return "STATE: GRASP_CLOSED [blue_ball]";
      if (t < 3.10) return "STATE: LIFTED · PATH_CLEAR";
      return "STATE: RED_EXITS · GRASP_HELD";
    }
    if (sc === "director") {
      if (t < 0.85) return "STATE: HOLD_RELEASE (+0.6s EDIT)";
      if (t < 2.65) return "STATE: ROLLING · LOCKED_CAM";
      return "STATE: DELAYED_IMPACT -> EXIT";
    }
    if (sc === "engine") {
      if (t < 0.72) return "STATE: BLUE_BLOCKING_EXIT";
      if (t < 1.10) return "EVENT: ENTITY_DELETE(blue_ball)";
      return "STATE: MEM_PURGED · OPEN_EXIT";
    }
    return t < 1.95 ? "STATE: RED_ACCELERATING" : "STATE: COLLISION -> BLUE_EXITS";
  }

  async function init() {
    // 1. Minimal Full-Bleed CinemaScope Opening Film Controller
    const film = document.getElementById("hero-film");
    const playBtn = document.getElementById("hero-play-btn");
    const soundBtn = document.getElementById("hero-sound-btn");
    const tlFill = document.getElementById("hero-tl-fill");
    const chBtns = Array.from(document.querySelectorAll("#hero-chapters .dock-ch"));

    const ICO_PAUSE = '<svg class="dt-ico" viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>';
    const ICO_PLAY  = '<svg class="dt-ico" viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M4 2.5 13.5 8 4 13.5Z"/></svg>';
    const ICO_MUTED = '<svg class="dt-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6v4h2.8L9 13V3L5.3 6H2.5Z"/><path d="M11.5 5.5l3 5M14.5 5.5l-3 5"/></svg><span>Sound</span>';
    const ICO_SOUND = '<svg class="dt-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6v4h2.8L9 13V3L5.3 6H2.5Z"/><path d="M11.4 5.2a3.8 3.8 0 0 1 0 5.6M13.3 3.4a6.4 6.4 0 0 1 0 9.2"/></svg><span>Sound On</span>';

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
        soundBtn.classList.toggle("is-on", !film.muted);
        soundBtn.innerHTML = film.muted ? ICO_MUTED : ICO_SOUND;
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
    let activeWd = "director";
    let activeVMode = "wipe";

    const setWhoDecides = (key) => {
      const d = WD_DOMAINS[key];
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
        wdLeftPill.textContent = "3D Proxy · S(t)";
        wdRightPill.textContent = "Rendered Video · Y(t)";
        loadSyncedVideos(wdLeft, wdRight, `assets/ramp/proxy_${key}.mp4`, `assets/ramp/render_${key}.mp4`, `assets/ramp/poster_${key}.jpg`);
      } else {
        wdLeftPill.textContent = d.baseCompareLabel;
        wdRightPill.textContent = d.editCompareLabel;
        loadSyncedVideos(wdLeft, wdRight, `assets/ramp/render_base.mp4`, `assets/ramp/render_${key}.mp4`, `assets/ramp/poster_${key}.jpg`);
      }
    };

    document.querySelectorAll("#wd-cards .wd-card").forEach((card) => {
      card.addEventListener("click", () => setWhoDecides(card.dataset.wd));
    });
    document.querySelectorAll("#wd-mode-toggle .wd-mbtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#wd-mode-toggle .wd-mbtn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeVMode = btn.dataset.vmode;
        setWhoDecides(activeWd);
      });
    });
    setWhoDecides("director");

    // 60fps RAF loop: smooth chapter progress bar on opening film + frame-lock sync of Ch. 3 pair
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

    setActiveTier("T3a");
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
