/* ==========================================================================
   GenRender Hub · Bilingual Edition (EN / 中文)
   Idiomatic, publication-grade localization across all interactive modules,
   SVG blueprints, decision loops, Figure 2 metro map, 72-system matrix, and
   347-paper searchable library.
   ========================================================================== */
(() => {
  "use strict";

  const UI = {
    en: {
      page_title: "GenRender — Video Models as Generative Renderers",
      brand: "GENERATIVE <b>RENDERERS</b>",
      nav_wd: "Who Decides?",
      nav_ladder: "Specification Ladder",
      nav_metro: "Evolution Roadmap",
      nav_matrix: "System Matrix",
      nav_lib: "Library (347)",

      hero_eyebrow: "SURVEY · ARXIV:2612.02428",
      hero_title: "Video Models as Generative Renderers",
      hero_sub: "Foundations, Interfaces, Systems, and Beyond",
      hero_oneliner: "Upstream <b>engines, directors, and simulators</b> decide what happens next — the <b>video model</b> renders what it looks like.",
      ch1: "Ramp Physics",
      ch2: "Courtyard Duel",
      ch3: "Embodied Grasp",
      sound_off: "Sound",
      sound_on: "Sound On",
      hero_cta: "Explore ↓",

      reel_pre: "Now rendering",
      reel_post: "tier-3 systems",

      act_arxiv: "arXiv:2612.02428",
      act_wd: "Who Decides? (Ch. 3)",
      act_metro: "Evolution Roadmap",
      act_gh: "GitHub",
      act_hf: "HF Daily Papers",
      act_matrix: "System Matrix (72)",
      act_lib: "Library (347)",
      act_cite: "Cite",
      act_contact: "Contact",
      act_pdf: "Paper PDF",
      act_bib: "Copy BibTeX",
      act_bib_done: "Copied ✓",
      act_refs: "All 347 references (.bib)",

      aff_html:
        "<span><sup>1</sup>CUHK</span><span><sup>2</sup>HKUST(GZ)</span><span><sup>3</sup>SJTU</span>" +
        "<span><sup>4</sup>CASIA</span><span><sup>5</sup>FDU</span><span><sup>6</sup>NUS</span>" +
        "<span><sup>7</sup>USTC</span><span><sup>8</sup>CityUHK</span><span><sup>9</sup>PolyU</span>" +
        "<span><sup>10</sup>PKU</span><span><sup>11</sup>HKU</span><span><sup>12</sup>TJU</span>" +
        "<span><sup>13</sup>UCAS</span><span><sup>14</sup>THU</span><span><sup>15</sup>NJU</span>" +
        "<span><sup>16</sup>HKUST</span><span><sup>17</sup>SYSU</span><span><sup>18</sup>RUC</span>",
      role_core: "Core Contributors",
      role_lead: "Project Lead",
      role_senior: "Senior Authors",
      role_contact: "Contact:",

      stat_cited_lbl: "Cited Works",
      stat_sys_lbl: "Compared Systems",
      stat_t3_lbl: "Tier-3 Renderers",
      stat_bench_lbl: "Benchmarks",
      stat_stars_lbl: "GitHub Stars",

      /* Shot 01: Who Decides */
      s01_shot: "Shot 01",
      s01_sub: "Ch. 3 · Driving domains",
      s01_claim: "One shot, <em>three decision loops.</em>",
      s01_q: "Who decides what happens next when video models become renderers?",
      s01_desc: "One ramp shot—a red ball rolling down to knock aside a blue ball blocking the exit—splits into <b>three closed decision loops</b> depending on who owns the final say. Click a domain below to watch the paired <b>3D Proxy → Rendered Video</b> and trace how authority flows around the renderer.",

      wd1_badge: "01 · Creative Production",
      wd1_tiers: "<b>T1</b> · <b>T2</b> · <b>T3a</b>",
      wd1_title: "The Director Decides",
      wd1_req: "<i>“Shift the impact 0.5 s later—change one thing while keeping ramp, camera, and lighting locked.”</i>",
      wd1_meta: "<b>Bottleneck:</b> Cost of revising a shot",
      wd1_c1: "World Narrative: 18.6→5.1 attempts",
      wd1_c2: "VOL-Agent: 3.75→4.15 w/ clay",

      wd2_badge: "02 · Interactive Worlds",
      wd2_tiers: "<b>T3b</b> Streamed",
      wd2_title: "The Engine Decides",
      wd2_req: "<i>“Player removes the blue ball before collision—authoritative world state must override visual memory.”</i>",
      wd2_meta: "<b>Bottleneck:</b> Memory of entities &amp; rules",
      wd2_c1: "CombatStateBench: 98% vs 8%",
      wd2_c2: "BoxWorld: 97.3% vs 16.2%",

      wd3_badge: "03 · Physical &amp; Embodied",
      wd3_tiers: "<b>T3a</b> Data + Real Loop",
      wd3_title: "The Simulator &amp; Scene Decide",
      wd3_req: "<i>“Robot arm reaches down to pick up the blue ball—simulator renders data, real tabletop confirms the grasp.”</i>",
      wd3_meta: "<b>Bottleneck:</b> Physical consistency &amp; grounding",
      wd3_c1: "RoboRender: 71% vs 10% real",
      wd3_c2: "Cosmos-T2.5: 24/30 vs 1/30",

      vmode_wipe: "Wipe",
      vmode_pair: "Side-by-Side",
      vmode_compare: "Compare vs Base",
      wipe_left: "Proxy",
      wipe_right: "Render",
      pill_proxy: "3D Proxy · S(t)",
      pill_render: "Rendered Video · Y(t)",
      loop_bar_lbl: "<b>Animated Decision Loop</b> (Fig. 7) — Double border = <b>Final Say</b>",

      /* Shot 02: Specification Ladder */
      s02_shot: "Shot 02",
      s02_sub: "Ch. 2 · The specification ladder",
      s02_claim: "Climb the ladder, <em>move the scene upstream.</em>",
      s02_desc: "Select any rung along the ladder to watch the same <b>Courtyard Duel (0:04)</b> tighten from text-only invention to causal engine state—alongside its 2×4 factor contract and the exact failure mode traded into.",

      lzone_02: "Tiers 0–2 · described or referenced",
      lzone_3: "Tier 3 · constructed structure",
      t0_title: "Text Specification",
      t0_desc: "Prompts & rewriters describe the scene; faces, layout, and timing stay open.",
      t0_meta: "<b>Described</b><i>Prompt</i>",
      t1_title: "Appearance Anchoring",
      t1_desc: "Subject portraits lock cast identity while the video prior invents motion & layout.",
      t1_meta: "<b>Exemplified</b><i>R2V</i>",
      t2_title: "Compositional Spec",
      t2_desc: "Portraits, driving clips, audio, or extracted pose/depth routed across factors.",
      t2_meta: "<b>Composed</b><i>18 T1–2</i>",
      t3a_title: "Pre-Fixed External Structure",
      t3a_desc: "Editable clay, G-buffers, scene code, or simulator passes finalized before sampling.",
      t3a_meta: "<b>Pre-Fixed</b><i>27 T3a</i>",
      t3b_title: "Causal Evolving-State Stream",
      t3b_desc: "Live chunks stream from an interactive engine while visual memory yields to state.",
      t3b_meta: "<b>Streamed</b><i>27 T3b</i>",

      lm_title: "2×4 Factor Precision Contract",
      lg_open: "Open",
      lg_desc: "Described",
      lg_exem: "Exemplified",
      lg_algn: "Aligned",
      row_a_lbl: "A · Look",
      row_s_lbl: "S · Struct",
      dp_up_lbl: "Settled Upstream",
      dp_syn_lbl: "Renderer Synthesizes",
      dp_fail_lbl: "Failure Traded Into",

      /* Shot 03: Metro Roadmap */
      s03_shot: "Shot 03",
      s03_sub: "Figure 2 · Evolution roadmap",
      s03_claim: "Four lineages, <em>one terminal.</em>",
      s03_desc: "Interactive web edition of the survey's 4-line metro evolution map (2016–Nov 2026): 57 chronological stations with institution emblems converging into 38 late-2026 terminal systems, plus the monthly injection-pathway surge chart.",
      mp_all: "<i></i>All 4 Lineages",
      mp_llm: "<i></i>LLM Scene Authoring",
      mp_r2v: "<i></i>Subject &amp; Multi-Ref R2V",
      mp_geo: "<i></i>Graphics &amp; Streamed Branch",
      mp_wm: "<i></i>Action WMs &amp; Distillation",
      metro_zoom_in: "🔍 Zoom 145%",
      metro_zoom_out: "🔍 Fit 100%",
      metro_hint: "Click any station/chip to open paper · click Panel (b) legend to highlight pathway",

      /* Shot 04: System Matrix */
      s04_shot: "Shot 04",
      s04_sub: "Appendix B · Master table",
      s04_claim: '<span class="count-to" data-to="72">72</span> systems, <em>one schema.</em>',
      s04_desc: "Synchronized directly from the Appendix Master Table (27 T3b + 27 T3a + 18 T1–2), plus verified post-v1 community additions.",
      mpill_all: "All (72+1)",
      mpill_t3b: "T3b Streamed (27)",
      mpill_t3a: "T3a Pre-fixed (27+1)",
      mpill_t12: "T1–T2 Ref (18)",
      mpill_rt: "⚡ Real-Time Only",
      matrix_ph: "Filter system, engine, injection, dataset...",
      th_sys: "System",
      th_up: "Settled Upstream",
      th_in: "Renderer Inputs",
      th_own: "State Owner",
      th_inj: "Injection",
      th_data: "Training Data",
      th_rt: "RT / Speed",
      matrix_empty: "No matching systems.",

      /* Shot 05: Library */
      s05_shot: "Shot 05",
      s05_sub: "Verified bibliography",
      s05_claim: '<span class="count-to" data-to="347">347</span> works, <em>one search box.</em>',
      s05_desc: "Every cited work in the v1 survey plus verified community additions, filterable by research track, year, and real-time capability, with one-click BibTeX copy.",
      lib_track_lbl: "Research Track",
      lib_year_lbl: "Publication Year",
      lib_all_years: "All years",
      lib_rt_lbl: "Real-time systems only",
      lib_reset: "Reset all filters",
      lib_dl: "↓ Download references.bib (347+1)",
      lib_ph: "Search title, author, arXiv ID, backbone, benchmark...",
      sort_newest: "Newest first",
      sort_oldest: "Oldest first",
      sort_title: "Title A–Z",
      lib_copy_hint: "Click Copy BibTeX on any entry",
      lib_empty: "No works match the current filters.",
      copy_bib: "Copy BibTeX",
      copied: "Copied ✓",
      paper_link: "Paper / Link ↗",

      /* Shot 06: Cite & Footer */
      s06_shot: "Shot 06",
      s06_sub: "Citation & community",
      s06_claim: "Cite, correct, <em>contribute.</em>",
      s06_desc: "Help keep this living catalog current as new Tier-3 renderers, streaming runtimes, and adherence benchmarks appear.",
      bib_card_head: "BibTeX · Survey Citation",
      contrib_title: "Submit a Paper or Correction",
      contrib_desc: "Open a Pull Request on <b>GenRender-Hub/Awesome-Generative-Renderers</b> with a verified arXiv link, tier placement, and BibTeX entry.",
      contrib_btn1: "Open Issue / PR ↗",
      contrib_btn2: "Email Lead",
      contrib_btn3: "🤗 Upvote on Daily Papers",

      foot_cut: "Cut",
      foot_end: "End of reel",
      foot_wrap: "That’s a <em>wrap.</em>",
      foot_rewind: '<span aria-hidden="true">⟲</span> Rewind to the first frame',
      foot_copy: "GenRender-Hub · Video Models as Generative Renderers (2026)",
      foot_gh: "GitHub Repo",

      hud_shot: "Shot",
      hud_chapters: {
        "who-decides": "Who decides",
        "perspective": "Ladder",
        "metro-roadmap": "Lineages",
        "matrix": "Systems",
        "library": "Library",
        "cite": "Cite"
      }
    },

    zh: {
      page_title: "GenRender — 当视频模型成为生成式渲染器",
      brand: "生成式 <b>视频渲染器</b>",
      nav_wd: "谁来定夺",
      nav_ladder: "规格阶梯",
      nav_metro: "演进路线图",
      nav_matrix: "系统矩阵",
      nav_lib: "文献库 (347)",

      hero_eyebrow: "82 页全景综述 · ARXIV:2612.02428",
      hero_title: "当视频模型成为生成式渲染器",
      hero_sub: "基础理论、条件接口、流式系统与前沿展望",
      hero_oneliner: "由上游的<b>引擎、导演与仿真器</b>决定下一秒发生什么——由<b>视频模型</b>负责将其忠实渲染成逼真画面。",
      ch1: "斜坡碰撞",
      ch2: "庭院对决",
      ch3: "具身抓取",
      sound_off: "开启原声",
      sound_on: "原声已开",
      hero_cta: "向下探索 ↓",

      reel_pre: "正在展映",
      reel_post: "个 Tier-3 渲染系统",

      act_arxiv: "论文 arXiv:2612.02428",
      act_wd: "三大决策闭环 (第 3 章)",
      act_metro: "四脉演进路线图",
      act_gh: "GitHub 开源库",
      act_hf: "HF 每日论文",
      act_matrix: "系统对比矩阵 (72)",
      act_lib: "全量文献库 (347)",
      act_cite: "引用本文",
      act_contact: "联系作者",
      act_pdf: "论文 PDF",
      act_bib: "复制 BibTeX",
      act_bib_done: "已复制 ✓",
      act_refs: "全部 347 篇文献 (.bib)",

      aff_html:
        "<span><sup>1</sup>香港中文大学</span><span><sup>2</sup>香港科技大学(广州)</span><span><sup>3</sup>上海交通大学</span>" +
        "<span><sup>4</sup>中科院自动化所</span><span><sup>5</sup>复旦大学</span><span><sup>6</sup>新加坡国立大学</span>" +
        "<span><sup>7</sup>中国科学技术大学</span><span><sup>8</sup>香港城市大学</span><span><sup>9</sup>香港理工大学</span>" +
        "<span><sup>10</sup>北京大学</span><span><sup>11</sup>香港大学</span><span><sup>12</sup>天津大学</span>" +
        "<span><sup>13</sup>中国科学院大学</span><span><sup>14</sup>清华大学</span><span><sup>15</sup>南京大学</span>" +
        "<span><sup>16</sup>香港科技大学</span><span><sup>17</sup>中山大学</span><span><sup>18</sup>中国人民大学</span>",
      role_core: "核心贡献者",
      role_lead: "项目负责人",
      role_senior: "资深指导学者",
      role_contact: "联系邮箱：",

      stat_cited_lbl: "核验引用文献",
      stat_sys_lbl: "横向对比系统",
      stat_t3_lbl: "Tier-3 渲染器",
      stat_bench_lbl: "评测基准",
      stat_stars_lbl: "GitHub 星标",

      /* Shot 01: Who Decides */
      s01_shot: "镜头 01",
      s01_sub: "第 3 章 · 三大驱动场景",
      s01_claim: "同一组镜头，<em>三条决策闭环。</em>",
      s01_q: "当视频模型退居渲染器，究竟由谁来决定下一秒发生什么？",
      s01_desc: "同一个斜坡测试镜头——红球滚下斜坡，撞开挡在出口处的蓝球——随着“最终拍板权”归属不同，分化出<b>三条截然不同的决策闭环</b>。点击下方任一场景，同步对比 <b>3D 结构代理 → 生成渲染成片</b>，看清控制权如何在渲染器外围流转。",

      wd1_badge: "01 · 影视与短剧创作",
      wd1_tiers: "<b>T1</b> · <b>T2</b> · <b>T3a</b>",
      wd1_title: "导演拍板定夺",
      wd1_req: "<i>“把撞击往后推迟 0.5 秒——只改这一处，斜坡、机位和布光全部纹丝不动。”</i>",
      wd1_meta: "<b>核心痛点：</b>单镜局部精准改稿的抽卡成本",
      wd1_c1: "World Narrative：抽卡 18.6→5.1 次",
      wd1_c2: "VOL-Agent：白盒加持 3.75→4.15",

      wd2_badge: "02 · 交互世界与游戏",
      wd2_tiers: "<b>T3b</b> 实时流式",
      wd2_title: "引擎主导状态",
      wd2_req: "<i>“玩家在碰撞前主动移走了蓝球——权威世界状态必须压倒模型的视觉记忆惯性。”</i>",
      wd2_meta: "<b>核心痛点：</b>实体持久性与隐藏状态规则记忆",
      wd2_c1: "CombatStateBench：98% vs 8%",
      wd2_c2: "BoxWorld：97.3% vs 16.2%",

      wd3_badge: "03 · 物理仿真与具身智能",
      wd3_tiers: "<b>T3a</b> 产数据 + 真机闭环",
      wd3_title: "仿真器与真实桌面定夺",
      wd3_req: "<i>“机械臂探下抓起蓝球——仿真器负责合成逼真训练数据，抓没抓稳由真实物理桌面说了算。”</i>",
      wd3_meta: "<b>核心痛点：</b>物理动力学一致性与真机闭环锚定",
      wd3_c1: "RoboRender：真机成功率 71% vs 10%",
      wd3_c2: "Cosmos-T2.5：抓取 24/30 vs 1/30",

      vmode_wipe: "卷帘对比",
      vmode_pair: "双栏并排",
      vmode_compare: "对比原片",
      wipe_left: "3D 代理",
      wipe_right: "渲染成片",
      pill_proxy: "3D 结构代理 · S(t)",
      pill_render: "生成渲染成片 · Y(t)",
      loop_bar_lbl: "<b>动态闭环决策图</b>（论文图 7）— 双层边框 = <b>最终决定权归属</b>",

      /* Shot 02: Specification Ladder */
      s02_shot: "镜头 02",
      s02_sub: "第 2 章 · 五级规格阶梯",
      s02_claim: "拾级而上，<em>把场景决定权移回上游。</em>",
      s02_desc: "点击阶梯上的任意层级，观察同一场<b>庭院对决（0:04 红衣倒地瞬间）</b>如何从纯文本自由发挥一步步收紧为实时引擎因果状态——同时对照右侧的 <b>2×4 因子精度契约</b>以及随之转移的典型失效模式。",

      lzone_02: "Tiers 0–2 · 文本描述或参考样例",
      lzone_3: "Tier 3 · 上游显式构造结构",
      t0_title: "文本规格 (Text Spec)",
      t0_desc: "提示词与改写脚本仅作文字描述；人脸、走位与倒地时刻全凭模型自由发挥。",
      t0_meta: "<b>描述式</b><i>Prompt</i>",
      t1_title: "外观锚定 (Appearance)",
      t1_desc: "角色设定图锁死五官与衣着，动作编排、机位与空间构图仍由视频先验生成。",
      t1_meta: "<b>样例式</b><i>R2V</i>",
      t2_title: "多模态组合规格 (Compositional)",
      t2_desc: "定妆照、动作参考片段、音频或录屏提取深度跨因子组合路由。",
      t2_meta: "<b>组合式</b><i>18 个系统</i>",
      t3a_title: "预固定外部结构 (Pre-Fixed)",
      t3a_desc: "可编辑白盒灰模、G-buffer、场景代码或仿真轨迹在采样前一次性敲定。",
      t3a_meta: "<b>预固定</b><i>27 个系统</i>",
      t3b_title: "因果流式演化状态 (Streamed)",
      t3b_desc: "交互引擎按块实时下发最新世界状态，模型的视觉记忆严格服从外部状态。",
      t3b_meta: "<b>流式因果</b><i>27 个系统</i>",

      lm_title: "2×4 内容因子精度契约",
      lg_open: "开放",
      lg_desc: "描述",
      lg_exem: "样例",
      lg_algn: "帧对齐",
      row_a_lbl: "A · 外观",
      row_s_lbl: "S · 结构",
      dp_up_lbl: "上游敲定内容",
      dp_syn_lbl: "渲染器补全细节",
      dp_fail_lbl: "随之转移的失效模式",

      /* Shot 03: Metro Roadmap */
      s03_shot: "镜头 03",
      s03_sub: "图 2 · 四脉演进路线图",
      s03_claim: "四脉合流，<em>终抵同一座终端。</em>",
      s03_desc: "论文图 2 四线地铁演进图（2016–2026 年 11 月）的 1:1 网页交互版：串联 57 个时间轴里程碑站点与机构徽章，汇入 2026 下半年的 38 个终端代表系统，并附月度架构注入通路爆发柱状图。",
      mp_all: "<i></i>全部四条谱系",
      mp_llm: "<i></i>LLM 场景编写",
      mp_r2v: "<i></i>主体与多参考 R2V",
      mp_geo: "<i></i>图形渲染与流式分支",
      mp_wm: "<i></i>动作世界模型与蒸馏",
      metro_zoom_in: "🔍 放大 145%",
      metro_zoom_out: "🔍 适应屏幕 100%",
      metro_hint: "点击任意站点或芯片直达原论文 · 点击下图 (b) 图例可高亮对应架构注入通路",

      /* Shot 04: System Matrix */
      s04_shot: "镜头 04",
      s04_sub: "附录 B · 全系统总表",
      s04_claim: '<span class="count-to" data-to="72">72</span> 个代表系统，<em>同一套标尺。</em>',
      s04_desc: "直接同步自论文附录 B 全系统对比总表（27 个 T3b 流式系统 + 27 个 T3a 预固定系统 + 18 个 T1–2 参考系统）及经核验的社区新增系统，统一横向拆解上游规格、输入形态、状态归属、注入位点与实时帧率。",
      mpill_all: "全部系统 (72+1)",
      mpill_t3b: "T3b 实时流式 (27)",
      mpill_t3a: "T3a 预固定结构 (27+1)",
      mpill_t12: "T1–T2 参考系 (18)",
      mpill_rt: "⚡ 仅看实时系统",
      matrix_ph: "搜索系统名称、上游引擎、注入机制、训练数据（支持中英文）...",
      th_sys: "代表系统",
      th_up: "上游敲定内容",
      th_in: "渲染器输入形态",
      th_own: "状态权威归属",
      th_inj: "架构注入方式",
      th_data: "训练数据规模",
      th_rt: "实时性 / 帧率",
      matrix_empty: "未找到匹配的系统。",

      /* Shot 05: Library */
      s05_shot: "镜头 05",
      s05_sub: "逐篇核验文献库",
      s05_claim: '<span class="count-to" data-to="347">347</span> 篇核验文献，<em>一框尽览。</em>',
      s05_desc: "完整收录 v1 综述逐一核验的全部 347 篇参考文献及经核验的社区新增工作，支持按研究脉络、发表年份与实时能力多维交叉筛选，任意文献均可一键复制 BibTeX。",
      lib_track_lbl: "研究脉络分类",
      lib_year_lbl: "发表年份",
      lib_all_years: "全部年份",
      lib_rt_lbl: "仅看实时交互系统",
      lib_reset: "重置全部筛选条件",
      lib_dl: "↓ 下载完整 references.bib (347+1)",
      lib_ph: "搜索论文标题、作者、arXiv 编号、基座模型、评测基准...",
      sort_newest: "最新发表优先",
      sort_oldest: "最早发表优先",
      sort_title: "按标题字母 A–Z",
      lib_copy_hint: "点击任意文献右下角可一键复制 BibTeX",
      lib_empty: "当前筛选条件下暂无匹配文献。",
      copy_bib: "复制 BibTeX",
      copied: "已复制 ✓",
      paper_link: "论文链接 ↗",

      /* Shot 06: Cite & Footer */
      s06_shot: "镜头 06",
      s06_sub: "学术引用与社区共建",
      s06_claim: "欢迎引用、指正，<em>共同维护。</em>",
      s06_desc: "随着新一代 Tier-3 生成式渲染器、实时流式运行时与遵循度评测基准不断涌现，诚邀社区研究者一起持续更新这份开源目录。",
      bib_card_head: "BibTeX · 综述标准引用格式",
      contrib_title: "补充新工作或提交勘误",
      contrib_desc: "欢迎在 <b>GenRender-Hub/Awesome-Generative-Renderers</b> 提交 Issue 或 Pull Request，附上核验过的 arXiv 链接、所属规格层级与 BibTeX 条目。",
      contrib_btn1: "提交 Issue / PR ↗",
      contrib_btn2: "邮件联系负责人",
      contrib_btn3: "🤗 到 Daily Papers 点赞",

      foot_cut: "杀青",
      foot_end: "全片放映结束",
      foot_wrap: "本场放映，<em>圆满杀青。</em>",
      foot_rewind: '<span aria-hidden="true">⟲</span> 倒带回到第一帧',
      foot_copy: "GenRender-Hub · 当视频模型成为生成式渲染器 (2026)",
      foot_gh: "GitHub 仓库",

      hud_shot: "镜头",
      hud_chapters: {
        "who-decides": "谁来定夺",
        "perspective": "规格阶梯",
        "metro-roadmap": "演进谱系",
        "matrix": "系统矩阵",
        "library": "文献检索",
        "cite": "引用共建"
      }
    }
  };

  /* ---------- Shot 02: Tier Info & Interactive Blueprint SVG Copy ---------- */
  const TIER_INFO_ZH = {
    T0: {
      color: "#1e5246",
      badge: "TIER 0 · 纯文本规格",
      auth: "状态权威 · 生成器自由解释",
      pct: 14,
      kicker: "Tier 0 · 文本规格 — 庭院双人对决（0:04 关键帧）",
      A: [["身份", "described", "描述"], ["外貌", "described", "描述"], ["声音", "described", "描述"], ["风格", "described", "描述"]],
      S: [["布局", "described", "描述"], ["运动", "described", "描述"], ["相机", "described", "描述"], ["事件", "described", "描述"]],
      up: "纯文本提示词（含 LLM 扩写脚本）",
      syn: "角色面孔、武打招式、受击时机、运镜构图",
      fail: "倒错角色，或红衣武者倒地后又凭空站起"
    },
    T1: {
      color: "#ad803b",
      badge: "TIER 1 · 主体外观锚定",
      auth: "状态权威 · 生成器自由解释",
      pct: 34,
      kicker: "Tier 1 · 外观锚定 — 庭院双人对决（0:04 关键帧）",
      A: [["身份", "exemplified", "样例"], ["外貌", "exemplified", "样例"], ["声音", "open", "开放"], ["风格", "described", "描述"]],
      S: [["布局", "open", "开放"], ["运动", "described", "描述"], ["相机", "described", "描述"], ["事件", "described", "描述"]],
      up: "每位角色一张设定肖像图 + 文本提示词",
      syn: "动作编排、倒地时机、运镜轨迹、庭院背景",
      fail: "把参考肖像里的僵硬站姿、影棚打光与纯色背景原样照搬进成片"
    },
    T2: {
      color: "#a75246",
      badge: "TIER 2 · 多模态组合规格",
      auth: "状态权威 · 模型内部路由拼装",
      pct: 56,
      kicker: "Tier 2 · 多模态组合规格 — 庭院双人对决（0:04 关键帧）",
      A: [["身份", "exemplified", "样例"], ["外貌", "exemplified", "样例"], ["声音", "exemplified", "样例"], ["风格", "exemplified", "样例"]],
      S: [["布局", "open", "开放"], ["运动", "exemplified", "样例"], ["相机", "exemplified", "样例"], ["事件", "exemplified", "样例"]],
      up: "角色定妆照 + 打斗参考视频 +“0:04 红衣倒地”指令 + 音效",
      syn: "精确三维空间站位、接触碰撞时序、多主体属性绑定",
      fail: "两名武者服装中途互串；参考视频里的原演员面孔泄露进画面"
    },
    T3a: {
      color: "#785c84",
      badge: "TIER 3A · 采样前预固定结构",
      auth: "状态权威 · 外部完整片段规格",
      pct: 82,
      kicker: "Tier 3a · 预固定外部结构 — 庭院双人对决（0:04 关键帧）",
      A: [["身份", "exemplified", "样例"], ["外貌", "exemplified", "样例"], ["声音", "exemplified", "样例"], ["风格", "described", "描述"]],
      S: [["布局", "aligned", "对齐"], ["运动", "aligned", "对齐"], ["相机", "aligned", "对齐"], ["事件", "aligned", "对齐"]],
      up: "采样前敲定的 3D 骨骼白盒灰模片段 + 角色设定图",
      syn: "真实皮肤衣料材质、自然光影、衣摆微动态与高频细节",
      fail: "精度–补全权衡失守：把灰模底色或机械关键帧生硬感抄进成片"
    },
    T3b: {
      color: "#4e6e91",
      badge: "TIER 3B · 因果流式演化状态",
      auth: "状态权威 · 实时演化世界状态",
      pct: 100,
      kicker: "Tier 3b · 因果流式演化状态 — 庭院双人对决（0:04 关键帧）",
      A: [["身份", "exemplified", "样例"], ["外貌", "exemplified", "样例"], ["声音", "exemplified", "样例"], ["风格", "described", "描述"]],
      S: [["布局", "aligned", "对齐"], ["运动", "aligned", "对齐"], ["相机", "aligned", "对齐"], ["事件", "aligned", "对齐"]],
      up: "交互游戏引擎按块（Chunk）实时流式下发的权威状态",
      syn: "服从外部状态的跨帧表面纹理连续性与实时光影",
      fail: "KV 缓存中的过期视觉记忆“复活”已倒地的红衣武者，或延误受击响应"
    }
  };

  const BLUEPRINT_ZH = {
    hdr_left: "上游外部规格 S(t)",
    hdr_right: "0:04 关键帧渲染态",
    timing: {
      T0: "随输入而定 · 仅纯文本提示",
      T1: "随输入而定 · 角色肖像锚定",
      T2: "随输入而定 · 多模态参考包",
      T3a: "采样前一次性锁定 S(1:T)",
      T3b: "因果流式推演 · 块 k → k+1"
    },
    t0_h: "文本提示词",
    t0_l1: "“两名武者在石板庭院对决；",
    t0_l2: "红衣武者在 ",
    t0_l2_gold: "0:04 被击倒。",
    t0_l3: "LLM 改写能补充辞藻细节，",
    t0_l4: "却无法钉死三维几何与精确时刻。",
    t0_mid: "文字描述",
    t0_pill: "谁倒下、在哪、何时：全靠编造",

    t1_h: "角色设定肖像",
    t1_red: "红衣武者",
    t1_blue: "蓝衣武者",
    t1_foot: "+ 文本提示 · 动作走位完全放开",
    t1_mid1: "锚定身份",
    t1_mid2: "动作放开",
    t1_pill: "五官衣着锁死 · 动作走位靠猜",

    t2_h: "多模态参考组合包",
    t2_r1: "角色定妆照",
    t2_r2: "动作驱动参考片",
    t2_r3: "音频 + 分镜脚本",
    t2_cue: "节点 · 0:04 倒地",
    t2_mid: "多路路由",
    t2_pill: "多源参考拼装 · 缺乏统一三维空间",
    t2_swap: "多角色衣着易互串",

    t3a_h: "预固定 3D 白盒片段",
    t3a_fix: "0:04 已定死",
    t3a_mid1: "逐帧",
    t3a_mid2: "严格对齐",
    t3a_pill: "空间站位与倒地时刻逐帧对齐",
    t3a_box1: "倒地 · 0:04",
    t3a_box2: "姿态锁定",

    t3b_h: "实时引擎状态流 s(t)",
    t3b_live: "k · 实时块",
    t3b_foot: "视觉记忆严格服从最新状态 s(t)",
    t3b_mid1: "流式块 k",
    t3b_mid2: "下一拍按键",
    t3b_pill: "实时权威状态压倒过期视觉记忆",
    t3b_box1: "ID 01 · 已倒地",
    t3b_stale: "擦除旧记忆",
    t3b_box2: "ID 02 · 实时"
  };

  /* ---------- Shot 01: Chinese Animated Decision Loop SVGs (Fig. 7) ---------- */
  const WD_DOMAINS_ZH = {
    director: {
      color: "#ad803b",
      kicker: "影视与短剧创作 · 导演拍板定夺",
      title: "局部精准改稿：锁死斜坡与机位，仅将撞击延后 +0.6 秒",
      loopStatus: "导演审片构成闭环 · T1 / T2 / T3a",
      baseCompareLabel: "基准成片（约 2.0s 撞击）",
      editCompareLabel: "导演改稿版（+0.6s 延后撞击）",
      svg: () => `
        <svg viewBox="0 0 680 184" fill="none" role="img" aria-label="影视创作闭环决策结构">
          <defs>
            <marker id="wd-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#ad803b"/>
            </marker>
            <marker id="wd-arr-ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#2d7868"/>
            </marker>
          </defs>
          <g font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10" font-weight="700" fill="#5e6d68" letter-spacing="0.6">
            <text x="86" y="16" text-anchor="middle">最终决定权</text>
            <text x="256" y="16" text-anchor="middle">上游外部规格</text>
            <text x="434" y="16" text-anchor="middle">生成式渲染</text>
            <text x="594" y="16" text-anchor="middle">输出产物</text>
          </g>
          <rect x="196" y="25" width="120" height="26" rx="13" fill="#e8f4ef" stroke="#2d7868" stroke-width="1.3"/>
          <text x="256" y="42" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="11" font-weight="600" fill="#1e5246">Agent 辅助起草</text>
          <path d="M256 51 V68" stroke="#2d7868" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-ag)"/>

          <path d="M148 102 H186" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M324 102 H370" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M496 102 H536" stroke="#ad803b" stroke-width="2" marker-end="url(#wd-arr-d)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#ad803b" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-d)"/>
          <rect x="246" y="154" width="188" height="22" rx="11" fill="#fdf8ee" stroke="#e4cfa5" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10.5" font-weight="600" fill="#8b6220">导演审片反馈：仅单点微调</text>

          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#ad803b" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#fffdf8" stroke="#ad803b" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#ad803b" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12.5" font-weight="700" fill="#182723">人类导演</text>
          <text x="86" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.8" fill="#8b6220">撞击延后 0.5 秒</text>

          <rect x="190" y="69" width="132" height="66" rx="9" fill="#ffffff" stroke="#cfd8d3" stroke-width="1.2"/>
          <rect x="197" y="75" width="118" height="16" rx="4" fill="#fbf3e2" stroke="#d4a653" stroke-width="0.9"/>
          <text x="256" y="86.5" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" font-weight="700" fill="#8a6121">T1 角色参考图</text>
          <rect x="197" y="94" width="118" height="16" rx="4" fill="#faeae7" stroke="#c86b5e" stroke-width="0.9"/>
          <text x="256" y="105.5" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" font-weight="700" fill="#943f34">T2 多模态分镜</text>
          <rect x="197" y="113" width="118" height="16" rx="4" fill="#f3ecf7" stroke="#8b6a98" stroke-width="1.2"/>
          <text x="256" y="124.5" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" font-weight="700" fill="#634570">T3a 3D 白盒预演</text>

          <rect x="374" y="78" width="122" height="48" rx="9" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.5"/>
          <text x="435" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#ffffff">视频模型</text>
          <text x="435" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#9cd0be">补全光影与材质</text>

          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#182723">候选成片</text>
          <text x="595" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#5b6d68">机位构图锁死</text>

          <circle r="4.5" fill="#ad803b" stroke="#ffffff" stroke-width="1.5">
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M148 102 H594 V158 Q594 166 586 166 H94 Q86 166 86 158 V102 Z"/>
          </circle>
        </svg>`
    },
    engine: {
      color: "#785c84",
      kicker: "交互世界与游戏 · 引擎主导状态",
      title: "实时状态干预：玩家移走蓝球，杜绝视觉记忆“幽灵复活”",
      loopStatus: "实时游玩闭环 · T3b 因果流式",
      baseCompareLabel: "基准成片（蓝球被撞飞）",
      editCompareLabel: "引擎状态干预（蓝球提前移除）",
      svg: () => `
        <svg viewBox="0 0 680 184" fill="none" role="img" aria-label="交互世界闭环决策结构">
          <defs>
            <marker id="wd-arr-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#785c84"/>
            </marker>
            <marker id="wd-arr-ag2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#2d7868"/>
            </marker>
          </defs>
          <g font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10" font-weight="700" fill="#5e6d68" letter-spacing="0.6">
            <text x="86" y="16" text-anchor="middle">最终决定权</text>
            <text x="256" y="16" text-anchor="middle">上游外部规格</text>
            <text x="434" y="16" text-anchor="middle">生成式渲染</text>
            <text x="594" y="16" text-anchor="middle">交互体验</text>
          </g>
          <rect x="22" y="25" width="128" height="26" rx="13" fill="#e8f4ef" stroke="#2d7868" stroke-width="1.3"/>
          <text x="86" y="42" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10.8" font-weight="600" fill="#1e5246">Coding Agent</text>
          <path d="M86 51 V75" stroke="#2d7868" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-ag2)"/>
          <text x="96" y="66" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#1e5246">编写规则</text>

          <path d="M148 102 H186" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M324 102 H370" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M496 102 H536" stroke="#785c84" stroke-width="2" marker-end="url(#wd-arr-e)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#785c84" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-e)"/>
          <rect x="242" y="154" width="196" height="22" rx="11" fill="#f6f1fa" stroke="#d5c2df" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10.5" font-weight="600" fill="#634570">玩家实时按键：碰撞前移走蓝球</text>

          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#785c84" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#fcfafe" stroke="#785c84" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#785c84" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12.5" font-weight="700" fill="#182723">游戏引擎</text>
          <text x="86" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#634570">权威状态与规则</text>

          <rect x="190" y="78" width="132" height="48" rx="9" fill="#f3ecf7" stroke="#785c84" stroke-width="1.5"/>
          <text x="256" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="11.5" font-weight="700" fill="#5e416b">实时白盒结构流</text>
          <text x="256" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#785c84">T3b 分块因果输入</text>

          <rect x="374" y="78" width="122" height="48" rx="9" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.5"/>
          <text x="435" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#ffffff">视频模型</text>
          <text x="435" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#9cd0be">状态索引视觉记忆</text>

          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#182723">交互玩家</text>
          <text x="595" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#5b6d68">低延迟实时操控</text>

          <circle r="4.5" fill="#785c84" stroke="#ffffff" stroke-width="1.5">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M148 102 H594 V158 Q594 166 586 166 H94 Q86 166 86 158 V102 Z"/>
          </circle>
        </svg>`
    },
    robot: {
      color: "#1e5246",
      kicker: "物理仿真与具身智能 · 仿真器与真实桌面定夺",
      title: "具身闭环锚定：机械臂抓起蓝球让出通道，真实物理接触确认成败",
      loopStatus: "仿真器渲染 T3a 训练数据 · 真实桌面闭合控制环",
      baseCompareLabel: "基准成片（蓝球阻挡出口）",
      editCompareLabel: "具身抓取（机械臂提走蓝球）",
      svg: () => `
        <svg viewBox="0 0 680 184" fill="none" role="img" aria-label="物理与具身智能闭环决策结构">
          <defs>
            <marker id="wd-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#1e5246"/>
            </marker>
            <marker id="wd-arr-sim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#785c84"/>
            </marker>
          </defs>
          <g font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10" font-weight="700" fill="#5e6d68" letter-spacing="0.6">
            <text x="86" y="16" text-anchor="middle">最终决定权</text>
            <text x="256" y="16" text-anchor="middle">真实观测 / 物理仿真</text>
            <text x="434" y="16" text-anchor="middle">策略规划 / 视觉渲染</text>
            <text x="594" y="16" text-anchor="middle">物理执行</text>
          </g>

          <rect x="196" y="24" width="120" height="32" rx="8" fill="#f7f2fa" stroke="#785c84" stroke-width="1.8"/>
          <rect x="200" y="28" width="112" height="24" rx="5" fill="none" stroke="#785c84" stroke-width="0.8" stroke-opacity="0.5"/>
          <text x="256" y="44" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="11" font-weight="700" fill="#5e416b">物理仿真器 (T3a)</text>

          <path d="M316 40 H370" stroke="#785c84" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-sim)"/>
          <rect x="374" y="24" width="122" height="32" rx="8" fill="#1c2f2a" stroke="#1c2f2a" stroke-width="1.3"/>
          <text x="435" y="44" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="11" font-weight="700" fill="#ffffff">视频模型</text>

          <path d="M435 56 V75" stroke="#785c84" stroke-width="1.5" class="wd-dash-flow" marker-end="url(#wd-arr-sim)"/>
          <text x="444" y="69" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#634570">Sim2Real 增广数据</text>

          <path d="M148 102 H186" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M324 102 H370" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M496 102 H536" stroke="#1e5246" stroke-width="2" marker-end="url(#wd-arr-r)"/>
          <path d="M594 128 V158 Q594 166 586 166 H94 Q86 166 86 158 V130" stroke="#1e5246" stroke-width="1.9" class="wd-dash-flow" fill="none" marker-end="url(#wd-arr-r)"/>
          <rect x="242" y="154" width="196" height="22" rx="11" fill="#ebf6f1" stroke="#bdd9ce" stroke-width="1"/>
          <text x="340" y="169" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="10.5" font-weight="600" fill="#1e5246">真实物理接触确认抓取成败</text>

          <rect class="wd-final-pulse" x="20" y="74" width="132" height="56" rx="12" fill="none" stroke="#1e5246" stroke-width="3.5"/>
          <rect x="24" y="78" width="124" height="48" rx="9" fill="#f7fcfa" stroke="#1e5246" stroke-width="2.2"/>
          <rect x="28" y="82" width="116" height="40" rx="6" fill="none" stroke="#1e5246" stroke-width="0.9" stroke-opacity="0.55"/>
          <text x="86" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#182723">真实物理场景</text>
          <text x="86" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#1e5246">真实实验桌面</text>

          <rect x="190" y="78" width="132" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="256" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="11.5" font-weight="700" fill="#182723">相机实时观测</text>
          <text x="256" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#5b6d68">校准真实状态</text>

          <rect x="374" y="78" width="122" height="48" rx="20" fill="#e8f4ef" stroke="#1e5246" stroke-width="1.6"/>
          <text x="435" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#1e5246">规划器 / 策略</text>
          <text x="435" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#2d6e5e">具身动作控制</text>

          <rect x="540" y="78" width="110" height="48" rx="9" fill="#ffffff" stroke="#b9c6c0" stroke-width="1.4"/>
          <text x="595" y="99" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="12" font-weight="700" fill="#182723">实体机械臂</text>
          <text x="595" y="115" text-anchor="middle" font-family="Inter,PingFang SC,Noto Sans SC,sans-serif" font-size="9.5" fill="#5b6d68">抓起挡路蓝球</text>

          <circle r="4.5" fill="#1e5246" stroke="#ffffff" stroke-width="1.5">
            <animateMotion dur="3.8s" repeatCount="indefinite" path="M148 102 H594 V158 Q594 166 586 166 H94 Q86 166 86 158 V102 Z"/>
          </circle>
          <circle r="3.5" fill="#785c84" stroke="#ffffff" stroke-width="1.2">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M316 40 H435 V78"/>
          </circle>
        </svg>`
    }
  };

  /* ---------- Shot 03: Reversible Exact SVG Text Localization ---------- */
  const METRO_SVG_MAP = {
    "a. Four converging lineages & Late-2026 Tier-3 Generative Renderer Terminal": "a. 四条技术谱系合流与 2026 下半年 Tier-3 生成式渲染器爆发终端",
    "paper": "学术论文",
    "product / workflow": "商业产品 / 工作流",
    "one work on two lines": "单篇横跨双谱系",
    "streamed / stateful (3b)": "流式 / 有状态 (3b)",
    "I. 2016–22": "I. 2016–22 奠基期",
    "II. 2023–25 · Controllable Priors & R2V": "II. 2023–25 · 可控视频先验与多参考 R2V",
    "IIIa. Jan–Jul 2026": "IIIa. 2026 年 1–7 月",
    "IIIb. Aug – Nov 2026 · Tier-3 Generative Renderer Terminal": "IIIb. 2026 年 8–11 月 · Tier-3 生成式渲染器爆发终端",
    "LLM Scene Authoring": "LLM 场景编写",
    "Subject & Multi-Ref R2V": "主体与多参考 R2V",
    "Graphics & Buffer Synthesis": "图形渲染与缓存合成",
    "Action WMs": "动作世界模型",
    "LLM-written scenes": "LLM 编写场景脚本",
    "condition diffusion": "驱动扩散视频生成",
    "control videos and": "结构控制视频与主体参考",
    "references in one model": "统一进同一模型",
    "from fixed clips to causal": "从预固定片段迈向",
    "streams of engine state": "实时引擎因果状态流",
    "causal few-step": "因果少步",
    "distillation": "实时蒸馏",
    "appearance slot & H3 ref. seq.": "外观槽位与 H3 原生参考序列",
    "T3a Clip Renderers · Fixed Structure (12 representative)": "T3a 预固定片段渲染器 · 采样前定死结构（12 个代表作）",
    "Executable code & programmable proxies": "可执行代码与可编程结构代理",
    "Engine buffers, 3D scaffolds & simulators": "引擎几何缓存、3D 支架与物理仿真器",
    "T3b Stream & Stateful Renderers (20 representative)": "T3b 实时流式与有状态渲染器（20 个代表作）",
    "Interactive game engines & live structure streams": "交互式游戏引擎与实时白盒结构流",
    "Coding agents & executable rule harnesses": "Coding Agent 与可执行世界规则框架",
    "Explicit 3D state: 3DGS maps, meshes & occupancy": "显式 3D 世界状态：3DGS 地图、网格与占据场",
    "Contrasting Route: Implicit End-to-End WMs (Aug–Nov, Ch. 9)": "对照路线：隐式端到端视频世界模型（8–11 月，第 9 章）",
    "Jan '26": "26年1月",
    "Jul '26": "26年7月",
    "Aug – Nov 2026 Terminal (chip colors match pathways in b)": "2026 年 8–11 月爆发终端（芯片底色对应下图 b 的架构注入通路）",
    "b. Injection pathways (all 54 tier-3 systems)": "b. 架构注入通路分布（覆盖全部 54 个 Tier-3 系统）",
    "36 since mid-Aug '26 · 18 in October alone": "8 月中旬后涌现 36 篇 · 仅 10 月单月达 18 篇",
    "Input or feature fusion (18)": "输入 / 特征通道融合 (18)",
    "Control branch or adapter (13)": "平行控制分支 / Adapter (13)",
    "MiniMax-H3 ref. seq. (14)": "MiniMax-H3 原生参考序列 (14)",
    "Other in-context seq. (4)": "其他上下文序列拼接 (4)",
    "Cross-attention (3)": "交叉注意力读取 (3)",
    "Training-free inv. (1)": "免训练反演引导 (1)",
    "Undisclosed (1)": "架构未公开 (1)",
    "Late-2026 surge (36) →": "2026 下半年爆发潮 (36) →",
    "2025 (6)": "2025 年 (6)",
    "2026 (48)": "2026 年 (48)",
    "Jan": "1月",
    "Mar": "3月",
    "Apr": "4月",
    "May": "5月",
    "Jul": "7月",
    "Aug": "8月",
    "Sep": "9月",
    "Oct": "10月",
    "Nov": "11月",
    "Dec": "12月"
  };

  /* ---------- Shot 05: Track Names & Badges ---------- */
  const TRACK_ORDER_ZH = [
    ["all", "全部引用文献"],
    ["T3b", "Tier 3b · 流式与有状态渲染"],
    ["T3a", "Tier 3a · 预固定结构渲染"],
    ["T1-2", "Tiers 1–2 · 主体与多模态参考"],
    ["Benchmark", "评测基准与遵循度诊断"],
    ["Systems & Training", "流式系统、编解码与蒸馏"],
    ["World Models & Surveys", "世界模型与相关综述"],
    ["Foundations & Context", "基础先验与背景文献"]
  ];

  const TRACK_BADGE_ZH = {
    "T3b": "T3b 流式",
    "T3a": "T3a 预固定",
    "T1-2": "T1–2 参考",
    "Benchmark": "评测基准",
    "Systems & Training": "流式与蒸馏",
    "World Models & Surveys": "世界模型/综述",
    "Foundations & Context": "基础与背景"
  };

  /* ---------- Shot 04 & 05: All 72 Systems Idiomatic Chinese Table Data ---------- */
  const ZH_SYSTEMS = {
    gu2025das: ["3D 网格、物体运动、相机轨迹", "3D 点追踪彩图视频、首帧图像", "3D 场景 / 网格", "通道拼接", "<1 万段合成 + 真实片段", "预固定片段"],
    liang2025diffusionrenderer: ["几何结构、PBR 材质、光照", "5 通道 G-buffer、环境贴图", "场景渲染器", "通道拼接 + 光照交叉注意力", "合成数据 + 自动标注真实视频", "预固定片段"],
    nvidia2025cosmostransfer1: ["语义分割、深度、边缘轮廓", "多模态结构控制视频、文本", "物理仿真器 / 工作流", "多模态平行控制分支", "大规模真实视频 + 仿真配对", "预固定片段"],
    lin2025controlhair: ["发丝动力学、风场、头部运动", "仿真发丝控制图、人物肖像", "Blender 物理仿真", "卷积编码 + DiT LoRA", "1 万段精选发丝运动片段", "预固定片段"],
    huang2025x2video: ["室内几何、PBR 本征材质、布光", "5 本征通道、参考图、文本", "3D 室内场景", "输入融合 + 混合注意力", "InteriorVideo + InteriorNet", "预固定片段"],
    zheng2026versecrafter: ["静态点云 + 动态 3DGS 轨迹", "渲染 4D 控制图、文本", "4D 世界几何支架", "GeoAdapter 几何分支", "VerseControl4D（3.5 万段实拍）", "预固定片段"],
    gomeznogales2026c2r: ["城市道路布局、人群车流轨迹", "粗糙 CG 画面提取 DINOv3 特征、文本", "人群 / 交通仿真器", "特征相加融合", "24 万实拍 + 1,300 合成配对", "预固定片段"],
    cohenbar2026realmaster: ["场景几何、动力学与实体 ID", "游戏引擎 RGB 渲染画面、文本", "3D 游戏引擎 (GTA V)", "IC-LoRA 序列拼接", "首帧锚定传播的 VACE 配对集", "预固定片段"],
    huang2026gwr: ["三维几何、表面 PBR 材质", "5 通道 G-buffer、文本", "游戏引擎", "通道拼接", "400 万帧 3A 游戏画面", "预固定片段"],
    zhao2026drivectrl: ["道路拓扑、交通智能体动力学", "仿真深度图、风格参考图、文本", "自动驾驶仿真器", "双噪点 Fun-Control 分支", "Cityscapes + Waymo 深度对", "预固定片段"],
    perel2026tron: ["可重打光 3DGS (3DGRT)、HDR 环境光、相机", "延迟 PBR 着色 + MIS 光追辐照度缓存", "3DGRT 场景 + Slang 光追器", "VAE 通道拼接（单步确定性视频 DiT）", "合成 PBR + 真实 3DGRT 适配 + 5 帧短栈", "5–7 FPS (单步)"],
    zhou2026proxyup: ["前景刚体/流体物理运动", "粗糙物理代理 RGB + 前景掩码、文本", "物理仿真器 / 预演片段", "免训练反演引导", "无需训练（冻结 Wan2.2）", "预固定片段"],
    guo2026lightcrafter: ["重打光 PBR 几何与动态光源", "重打光 PBR 代理视频、文本", "PBR 物理渲染器", "代理潜空间融合", "合成配对 + 非配对真实视频", "预固定片段"],
    li2026videococo: ["物理一致的 3D 场景与碰撞", "Blender 白盒灰模草稿视频、文本", "Coding Agent (Blender)", "草稿视频重绘编辑", "VideoCoCo-3K 配对数据集", "预固定片段"],
    chen2026dar: ["骨骼驱动动画网格、相机路径", "神经 4D G-buffer、Plücker 光线、参考图", "4D 动态网格场景", "拓宽相机分支 + LoRA", "合成数据 + 4D 动态场景", "预固定片段"],
    zeng2026rgbxnext: ["三维几何、PBR 材质、辐照度", "G-buffer 序列、辐照度图、文本", "图形渲染器", "带类型标识的序列拼接", "估计 G-buffer 的真实视频", "提供流式变体"],
    chen2026cwm: ["世界状态、交互规则、相机", "深度 + 语义 ID 代理视频、首帧锚点、文本", "Coding Agent + 代码", "H3 原生参考序列 + LoRA", "GTA V 配对集（9,400 段）", "预固定片段"],
    huang2026worldweave: ["米制地形网格、摆放的 3D 资产", "查询所得米制深度 + 掩码、风格参考图", "可版本化 3D 世界", "深度适配器 (基于 H3)", "只读 3D 世界视角采样", "预固定片段"],
    xu2026proxy2world: ["粗糙三维布局、自由相机路径", "代理深度图、相机位姿、首帧图像", "3D 场景编辑器", "高噪早期去噪混合注入", "带位姿 RGB-D（无需配对灰模）", "预固定片段"],
    zhang2026gencine: ["3D 操控手柄、相机运动轨迹", "手柄 ID 图 + 3D 世界坐标图、首帧图", "3D 场景几何支架", "引导控制分支 + LoRA", "4.5 万实拍 + 5,000 合成片段", "预固定片段"],
    cvm2026codevideomodel: ["空间布局、运动、物理与运镜", "Three.js 白盒视频、参考图", "Agent 编写的场景程序", "H3 前 25% 去噪步免训练注入", "无需训练（冻结 MiniMax-H3）", "预固定片段"],
    azer2026bodybridge: ["道路几何 + 铰接式行人/骑行者", "深度 + SMPL 稠密对应图 + 掩码", "CARLA 驾驶仿真器", "Cosmos 人体控制分支", "1,650 段 CARLA-HABIT 片段", "预固定片段"],
    fang2026solarrenderer: ["空间布局、几何、人体与运镜", "任意结构代理视频、可选首帧", "游戏引擎或 Agent 程序", "H3 参考序列 + r384 LoRA", "8 源对齐数据集（13.6 万段）", "提供因果流式版"],
    lu2026neuralsrender: ["驾驶场景几何与表面材质", "5 通道 G-buffer、天气/时段文本", "自动驾驶仿真器", "特征投影器 + 两阶段 LoRA", "GenReal 合成 + 估计真实数据", "预固定片段"],
    liu2026anygamerenderer: ["游戏实体、关卡布局、事件时序", "简陋玩法原型 RGB、风格图、文本", "Agent 编写的小游戏", "H3 原生参考序列 + LoRA", "1 万配对（38 款 Agent 游戏 + UE）", "预固定片段"],
    wang2026videocoder: ["多轮迭代修改的 3D 场景与运动", "Blender 白盒灰模视频、文本", "强化学习 Coding Agent", "冻结 H3 原生参考通路", "Agent 侧 SFT-6k + RL-2k", "预固定片段"],
    li2026cocodeworld: ["共享 3D 世界、双玩家视角与身份", "双视角配对 3D 代理视频、联合参考图", "共享地图 + 引擎", "H3 双视角参考序列 + LoRA", "7,846 段双人联机 GTA V 片段", "预固定片段"],
    tian2026eideticcwm: ["静态代码场景、多轮相机巡游路径", "灰模代理 + 3DGS 外观重投影、近期帧", "代码状态 + 3DGS 外观库", "H3 参考块 + LoRA", "未公开具体规模", "预固定片段"],

    beisswenger2025framediffuser: ["三维几何、表面材质、动态光照", "9 通道 G-buffer + 辐照度、上一帧", "UE5 游戏引擎", "ControlNet + LoRA", "UE5 单场景定向采集", "非实时 (≈1 FPS)"],
    liu2026realwonder: ["三维外力、刚体与流体动力学", "仿真光流场 + 粗糙重投影 RGB、首帧", "物理仿真器", "光流通道拼接 + LoRA", "蒸馏光流条件生成数据", "13 FPS"],
    lin2026alayaflash: ["场景几何、PBR 表面材质", "5 通道 G-buffer、可随时切换风格文本", "游戏 / 物理引擎", "轻量编码通道拼接", "《黑神话：悟空》+ 赛车采集", "32 FPS"],
    ma2026closingloop: ["场景三维几何、实时相机位姿", "引擎深度图、相机位姿、闭环 KV 缓存", "3D 图形引擎", "因果 VACE + 注意力偏置", "无需重训（基于 Self-Forcing）", "实时交互"],
    zhan2026magpie: ["关卡布局、交互规则、状态与运动", "引擎白盒 RGB 块、初始帧 + 提示词", "UE 游戏引擎", "历史帧交叉注意力", "300 小时人类操控 UE 录屏", "实时 (延迟 1.55s)"],
    huang2026pwm: ["游戏实体、隐藏状态、规则与相机", "实例 ID / 语义 / 朝向图、相机、首帧", "Agent 编写的可编程引擎", "空间 ControlNet 分支", "赛博朋克 2077 / 地平线 / GTA V", "非实时"],
    mao2026lynnreal: ["三维场景渲染、多模态参考素材", "带类型 3D 渲染、图像/音频参考、文本", "多智能体创作流", "带类型标识的 H3 序列", "精选多镜头影视语料", "提供 Flash 加速版"],
    fang2026coder: ["可执行世界规则与多智能体交互", "白盒边缘 + 深度、文本、配准观测", "五角色分工 Coding Agent", "ControlNet + LoRA (H3)", "Visual Cue Hacking 合成元组", "非实时"],
    chi2026agentgarten: ["可执行场景程序、实时交互状态", "深度或法线流、参考帧、文本", "仿真器 / 可执行代码", "上下文序列拼接", "仿真渲染 + 增广估计视频", ">35 FPS"],
    huang2026edenlive: ["游戏状态、空间布局、实时事件", "代理画面提取 DINOv3 特征、首帧、文本", "上游可执行程序", "特征通道拼接", "引擎配对 + 自配对视频", "74 FPS"],
    liu2026mallea: ["物体交互规则、局部编辑、实时操控", "白盒 + 深度/边缘、外部物体纹理库", "Coding Agent", "未公开架构细节", "Agent 自动构造交互片段", "非实时"],
    chan2026statefulharness: ["隐藏数值状态、战斗与任务规则", "3D 预览短片、首帧、规则编译文本", "可执行规则框架", "冻结 H3 视频参考通路", "无需重训（冻结 MiniMax-H3）", "非实时"],
    zhang2026matrixgame4: ["游戏规则、实体状态、布局与运镜", "低模白盒 RGB、动态字幕、记忆帧", "UE5 游戏引擎", "148 通道 Patch 拼接", "1,712 小时 UE5 配对采集", "83 FPS"],
    lee2026dexplicit: ["手部交互动作 → 米制 3D 物态推演", "投影 3D 点云支架、历史视频帧", "可学习显式 3D 动力学", "2 步蒸馏支架特征融合", "HOT3D / OakInk2 / PhysTwin", "实时交互"],
    zhang2026uniworld: ["滚动窗口深度轨迹、交互场景编辑", "滑窗深度潜变量、参考图、文本", "仿真器 / 深度状态", "H3 ControlNet-Union", "仿真 + VDA 标注长视频", "14+ FPS"],
    wu2026boxworld: ["2D 物体框、属性标签、生命/状态值", "逐帧 2D 框 + 状态词元、文本", "Coding Agent 规则引擎", "包围盒掩码交叉注意力", "VideoGen-1M / 4DNeX / 4k 实机", "21 FPS"],
    wu2026wizard: ["三维地形几何、角色骨骼、战斗状态", "高度/槽位/深度代理图、角色设定图", "智能体游戏框架", "通道拼接 + 参考 + 掩码", "50.3 小时艾尔登法环 / UE 数据", "20 FPS"],
    li2026fightwm: ["受击判定、血量结算、技能前后摇窗口", "角色框、动作条带、血条 UI、参考图", "格斗游戏引擎", "门控词元序列拼接", "FightWorld 语料（187 名角色）", "非实时"],
    yu2026gsexplorer: ["SLAM 持续更新的持久化 3DGS 地图", "3DGS 多模态渲染图 + 相对光线", "3DGS-SLAM 后端", "适配器 + 光线控制分支", "29.3 万对退化–真值 3DGS", "非实时"],
    zhang2026playgen2: ["三维占据网格 + 实体显式 3D 状态", "投影深度图、语义图、最近 4 帧画面", "可学习显式世界状态", "场景/历史交叉注意力", "Doom 状态–观测交互轨迹", "非实时 (6.2 FPS)"],
    lu2026streamrender: ["赛道地图、车辆物理、竞速名次规则", "13 类语义分割流、参考图、实时解说", "代码赛车引擎", "H3 参考序列 + DMD 蒸馏", "1 万段 H3 合成赛车片段", "实时 (8×GB200)"],
    liao2026streamingcwm: ["驾驶动力学状态、道路布局、相机", "CWM 深度+语义代理流、首帧图像", "CARLA / 代码状态", "H3 参考序列 + LoRA", "342 段 CARLA 片段（3.7 小时）", "非实时 (5.1s/块)"],
    he2026gamewm: ["技能规则、隐藏状态、走位与受击帧", "DUV、深度、语义、胶囊体、三视图、首帧", "GameWM 专属引擎", "H3 参考 / 前缀序列 + LoRA", "引擎缓存 + 录屏 + 角色三视图", "13–18 FPS"],
    wang2026cwm2: ["场景状态、多粒度运动代理、相机", "粗/细多粒度代理、首帧、可见期文本", "上游引擎 / 代码程序", "H3 参考序列 + ProForcing", "~200 小时多粒度游戏 + 公开集", "18 FPS"],
    wang2026contextrenderer: ["游戏状态、多实体交互、实时风格切换", "11 种格式结构代理、动态文本、主体图", "交互式游戏引擎", "共享 RoPE 上下文序列", "WorldPrism（2 万段，11 种格式）", "非实时"],
    shin2026m2r: ["三维网格、物体位姿、智能体包围盒", "平直着色网格代理、首帧、文本、按键", "显式网格世界状态", "代理嵌入相加 + 网格表面 KV 记忆库", "≈20 万段 UE 交互序列 (Isekai3D)", "41 FPS"],
    lin2026memorenderer: ["场景状态、三维几何、引擎实例唯一 ID", "法线、实例图、世界/规范坐标图、首帧", "代码驱动引擎", "通道拼接 + 实例表面 KV 几何检索库", "2 万段 UE / Blender 配对片段", "26 FPS"],

    wu2025customcrafter: ["单主体外观身份 (T1)", "多张主体参考照、文本提示词", "–", "分阶段主体 LoRA", "20 类 DreamBooth 主体 + LAION", "非实时"],
    yuan2024consisid: ["人物面部身份特征 (T1)", "人脸参考图 + 关键点、文本提示词", "–", "高低频身份解耦适配器", "精选人物中心视频语料", "非实时"],
    li2024personalvideo: ["单人身份与外观 (T1)", "单张或多张人物肖像、文本提示词", "–", "后期去噪步 ID 适配器", "过滤清洗肖像–视频配对集", "非实时"],
    wei2024dreamvideo2: ["主体外观 + 2D 框轨迹 (T1/T2)", "主体参考图、逐帧 2D 框掩码、文本", "–", "框掩码限制的参考注意力", "实例分割主体运动视频集", "非实时"],
    liang2025movieweaver: ["多概念角色同框阵容 (T2)", "人脸/全身/动物参考图、锚定文本", "–", "概念锚定词元拼接", "10 万+ 多实体同框片段", "非实时"],
    liu2025phantom: ["单/多主体外观一致性 (T1/T2)", "多张主体参考图、文本提示词", "–", "MMDiT 窗口序列拼接", "跨模态图文视频配对数据", "非实时"],
    deng2025cinema: ["多角色阵容与剧情分工 (T2)", "1–6 张抠图实体参考图、文本提示词", "–", "MLLM 引导多主体条件注入", "146 万段多参考视频片段", "非实时"],
    zhong2025concatid: ["单人/多人面部身份 (T1/T2)", "VAE 编码人脸图像、文本提示词", "–", "3D 自注意力序列拼接", "跨视频配对人脸数据集", "非实时"],
    fei2025skyreelsa2: ["角色、道具与场景背景组合 (T2)", "多元素参考图、文本提示词", "–", "图文联合嵌入注入", "精选元素–视频三元组", "非实时"],
    hu2025hunyuancustom: ["主体外观 + 音视频驱动线索 (T2)", "参考图、语音音频、驱动视频、文本", "–", "LLaVA + AudioNet + Patch 融合", "多模态定制视频语料", "非实时"],
    deng2025magref: ["多主体外观局部绑定 (T2)", "区域掩码拼接参考图、文本提示词", "–", "掩码通道拼接", "四阶段跨视频配对语料", "非实时"],
    low2025talkingmachines: ["实时双工对话语音流 (T2)", "人物肖像图、流式语音音频", "上游语音对话大模型", "局部窗口音频交叉注意力", "蒸馏因果数字人视频集", "实时流式"],
    jiang2025omnihuman15: ["台词脚本与肢体动作规划 (T2)", "人物肖像、语音音频、MLLM 动作规划", "MLLM 认知规划器", "MMDiT 音频/参考平行分支", "多阶段数字人视频语料", "非实时"],
    ding2025klingavatar: ["多模态镜头表演蓝图 (T2)", "人物肖像、Whisper 音频特征、分镜蓝图", "MLLM 导演规划器", "音频交叉注意力 + 蓝图引导", "多分辨率数字人视频集", "非实时"],
    li2026bindweave: ["多主体身份、角色与交互关系 (T2)", "多主体参考图、关系描述提示词", "–", "Qwen2.5-VL → DiT 映射层", "增广跨视频配对参考集", "非实时"],
    zhang2025kaleido: ["多主体外观防串色保真 (T2)", "多张独立主体参考图、文本提示词", "–", "参考专属位置编码 (R-RoPE)", "250 万段跨视频配对 S2V 片段", "非实时"],
    klingteam2025klingomni: ["全模态上下文参考指令 (T2)", "文本、多图与参考视频片段", "–", "移位窗口非对称注意力", "自研全模态大规模语料", "非实时"],
    ok2026customforcing: ["长视频流式主体身份保持 (T1)", "5 张主体锚点图、文本提示词", "–", "持久化 KV + DVA/ACG 引导", "无需重训（基于 Rolling Forcing）", "实时流式"]
  };

  /* ---------- Shot 05: All 29 Benchmark Summaries in Idiomatic Chinese ---------- */
  const ZH_BENCHMARKS = {
    huang2026prowbench: "第 2 阶段：规格渲染评测 · 对比引擎真值日志 · 覆盖 5 大遵循度子集",
    hou2026worlddraft: "第 2 阶段：规格渲染评测 · 对比仿真状态与反事实冲突文本 · 48 个世界",
    hu2026wmeval: "第 3 阶段：终局视频与系统评测 · 对比 Unity 轨迹与日志 · 6 大维度",
    streamevalteam2026streameval: "第 3 阶段：终局视频与系统评测 · 检查点真值判别器 · 5 类流式任务",
    li2026omnivbench: "第 2 阶段：规格渲染评测 · 多模态参考核对清单 · 7 大任务族",
    chen2026vibeprevis: "第 1 阶段：上游规格构造评测 · 隐藏空间事实探针 · 4 类创作简报",
    wang2026strideworld: "第 3 阶段：终局视频与系统评测 · 真值深度锚定几何漂移 · 6 类相机动作",
    wang2026cinerecon: "第 1 阶段：上游规格构造评测 · 影视镜头三维重建核对单 · 3 类设定",
    tang2026proxygenbench: "第 2 阶段：规格渲染评测 · 保真/放开双清单核验 · 3 大代理任务",
    chang2026mave: "第 1 阶段：上游规格构造评测 · 相机、掩码与深度精度 · 3 大维度",
    gao2026threedcodebench: "第 1 阶段：上游规格构造评测 · 对比真值网格与多视角渲染 · 双赛道",
    ye2026code4scene: "第 1 阶段：上游规格构造评测 · 空间布局核对单与真值对比 · 2 类任务",
    shen2026fourdcodebench: "第 1 阶段：上游规格构造评测 · 视频与 4D 动态代码真值 · 2 个子集",
    tang2026bvb: "第 1 阶段：上游规格构造评测 · Blender 预演视频与空间问答 · 场景构造",
    tang2026codecap: "第 1 阶段：上游规格构造评测 · 代码动画与视觉焦点评估 · 5 大类别",
    qiu2026renderbench: "第 2 阶段：规格渲染评测 · 对比真实目标视频前向渲染 · 双赛道",
    zhou2026paibench: "第 2 阶段：规格渲染评测 · 物理与工业多源结构控制遵循度 · 5 类控制",
    bugliarello2026wyd: "第 2 阶段：规格渲染评测 · 视频、掩码与姿态条件编辑 · 9 大类别",
    huang2024vbench: "第 3 阶段：终局视频评测 · 提示词与多维质量剖析 · 16 项指标",
    zheng2025vbench2: "第 3 阶段：终局视频评测 · 常识、物理与因果结果核验 · 18 项指标",
    duan2025worldscore: "第 3 阶段：交互世界评测 · 相机路径与场景布局一致性 · 2 类世界",
    lu2026orbia: "第 3 阶段：交互世界评测 · RGB-D 闭环重访几何记忆 · 双时长赛道",
    wang2026gauge: "第 3 阶段：终局系统评测 · 对比真实世界运动轨迹 · 5 项物理任务",
    jain2026rigidbench: "第 3 阶段：终局视频评测 · 刚体碰撞仿真轨迹误差诊断 · 5 类场景",
    ying2026wbench: "第 3 阶段：交互世界评测 · 首帧与长程路径一致性 · 4 类任务",
    xu2026worldmark: "第 3 阶段：交互世界评测 · 光流与历史帧跨视角持久性 · 双视角",
    ding2026playworld: "第 3 阶段：交互世界评测 · 可玩性与规则响应二元量表",
    miao2026worldtrack: "第 3 阶段：交互世界评测 · 显式标注状态追踪评测 · 3 类状态",
    shin2026unobservedstate: "第 3 阶段：隐藏状态评测 · 仿真遮挡小球记忆探针（三仙归洞测试）"
  };

  /* ---------- Detect & Manage Active Language ---------- */
  function detectInitialLang() {
    try {
      const p = new URLSearchParams(window.location.search).get("lang");
      if (p === "zh" || p === "zh-CN") return "zh";
      if (p === "en") return "en";
      const saved = localStorage.getItem("gr_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  }

  let currentLang = detectInitialLang();

  window.GR_I18N = {
    get lang() { return currentLang; },
    setLang(l) {
      currentLang = l === "zh" ? "zh" : "en";
      try {
        localStorage.setItem("gr_lang", currentLang);
        const url = new URL(window.location.href);
        if (currentLang === "zh") url.searchParams.set("lang", "zh");
        else url.searchParams.delete("lang");
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      } catch (_) {}
      document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
      document.title = UI[currentLang].page_title;
    },
    t(key) {
      return (UI[currentLang] && UI[currentLang][key]) ?? UI.en[key] ?? key;
    },
    UI,
    TIER_INFO_ZH,
    BLUEPRINT_ZH,
    WD_DOMAINS_ZH,
    METRO_SVG_MAP,
    TRACK_ORDER_ZH,
    TRACK_BADGE_ZH,
    ZH_SYSTEMS,
    ZH_BENCHMARKS,
    resultsCount(shown, total) {
      return currentLang === "zh"
        ? `当前显示 ${shown} / 共 ${total} 篇核验文献`
        : `Showing ${shown} of ${total} cited works`;
    },
    loadMoreLabel(rem) {
      return currentLang === "zh"
        ? `展开更多（剩余 ${rem} 篇）`
        : `Show more (${rem} remaining)`;
    },
    localizeMetroSvg(svg) {
      if (!svg) return;
      const isZh = currentLang === "zh";
      svg.querySelectorAll("text").forEach((el) => {
        if (el.dataset.origText === undefined) {
          el.dataset.origText = el.textContent.trim();
          el.dataset.origStyle = el.getAttribute("font-style") || "";
        }
        const orig = el.dataset.origText;
        if (isZh && METRO_SVG_MAP[orig]) {
          el.textContent = METRO_SVG_MAP[orig];
          if (el.dataset.origStyle === "italic") el.setAttribute("font-style", "normal");
        } else if (!isZh && METRO_SVG_MAP[orig]) {
          el.textContent = orig;
          if (el.dataset.origStyle) el.setAttribute("font-style", el.dataset.origStyle);
          else el.removeAttribute("font-style");
        }
      });
    },
    paperSummaryZh(p) {
      if (ZH_SYSTEMS[p.key]) {
        const z = ZH_SYSTEMS[p.key];
        return `${z[0]} · ${z[1]} · ${z[3]}`;
      }
      if (ZH_BENCHMARKS[p.key]) return ZH_BENCHMARKS[p.key];
      return p.summary || "";
    }
  };

  // Set html[lang] immediately before first paint to avoid typography flash
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
})();
