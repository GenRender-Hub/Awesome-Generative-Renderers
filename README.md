# Awesome Generative Renderers
### *Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond*

[![Survey Hub](https://img.shields.io/badge/Survey_Hub-genrender--hub.github.io-1E5246?style=flat-square)](https://genrender-hub.github.io/) [![Cited Works](https://img.shields.io/badge/Cited_Works-346-4E6E91?style=flat-square)](https://genrender-hub.github.io/#library) [![Tier-3 Renderers](https://img.shields.io/badge/Tier--3_Renderers-54-785C84?style=flat-square)](#tier-3b-streamed--stateful-renderers) [![Benchmarks](https://img.shields.io/badge/Benchmarks-30-AD803B?style=flat-square)](#evaluation-benchmarks)

Curated research catalog and interactive companion for the survey ***Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond*** (November 2026). Synchronized directly from the paper's verified bibliography and LaTeX tables: **346 cited works**, **72 compared systems** (`27` pre-fixed T3a, `27` streamed/stateful T3b, `18` reference-conditioned T1–T2), and **30 evaluation benchmarks**.

**Interactive Survey Hub & Searchable Library:** [genrender-hub.github.io](https://genrender-hub.github.io/) · **Contact:** [xyli@se.cuhk.edu.hk](mailto:xyli@se.cuhk.edu.hk)

**Contents:** [Specification Ladder](#specification-ladder) · [Streaming Runtime Snapshot](#streaming-runtime-snapshot) · [Tier 3b (27)](#tier-3b-streamed--stateful-renderers) · [Tier 3a (27)](#tier-3a-pre-fixed-clip-renderers) · [Backbones & T1–T2](#base-backbones--reference-lineage) · [Benchmarks (30)](#evaluation-benchmarks) · [Data & Contributing](#machine-readable-data--contributing) · [Citation](#citation)

![External specification in generative video rendering](docs/assets/teaser.png)

## Specification Ladder

Frontier video generation is shifting from open-ended content invention toward **faithful conditional rendering**: scene layout, identity, rules, and timing move upstream into external specifications, leaving the video model to preserve what is specified and synthesize omitted visual detail.

| Tier | Upstream Specification | Precision | Timing | Authority |
|---|---|---|---|---|
| **T0** | Text prompt / rewritten caption | Described | Input-dependent | Generator interprets |
| **T1** | Subject reference portraits + text | Exemplified | Input-dependent | Generator interprets |
| **T2** | Multimodal references & extracted controls | Exemplified / aligned | Input-dependent | Generator interprets |
| **T3a** | Externally constructed structure (clay, G-buffers, code, sim) | Frame-aligned | **Pre-fixed** before sampling | External clip specification |
| **T3b** | Externally constructed structure from live engine / agent | Frame-aligned | **Streamed** chunk by chunk | External evolving state |

> **Timing vs. speed:** The **T3a / T3b** boundary is defined by whether $S_{1:T}$ is pre-fixed before sampling or streamed causally from an evolving state, not by wall-clock FPS.

## Streaming Runtime Snapshot

Reported throughput, latency, and peak memory across streaming renderers (as reported in each paper's own hardware, resolution, and measurement boundary; not directly comparable across rows).

| System | Resolution | Hardware | Steps | Throughput (boundary) | Latency (definition) | Memory |
|---|---|---|---|---|---|---|
| [Matrix-Game 4.0](https://arxiv.org/abs/2610.27999) | 864×480 | 1×RTX 5090 | 1 / 2 | 83.4 (1-step) / ≈57 (2-step) FPS (steady-state model) | 112 ms keypress-to-frame at 60 FPS game loop (1-step) | 18.2 GiB |
| ↳ same | 864×480 | RTX 5080 / 5070 Ti | 1 | 67 / 58 FPS (fixed prompts) | NR | 12.8 / 10.9 GiB |
| [EdenLive 5B](https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf) | 832×480 | 1×H100 | 4 | 73.52 FPS (encode + DiT + decode + transfer) | First chunk 826 ms; input-to-display ≈2 chunks | 28.5 GiB |
| ↳ EdenLive 5B / 14B | 704p / 480p | 1 / 8×H100 | 4 | 29.80 / 26.76 FPS (same boundary) | First chunk 1162 / 1714 ms | 36.8 / 50.8 GiB |
| [M2R](https://arxiv.org/abs/2611.32445) | 1280×704 | 1×GB200 | 2 | 41.1 FPS (FastVAE decoder; 19.2 FPS with the Wan2.2 VAE) | 0.19 s from an input to the first frame it affects | 33.6 GiB |
| [AgentGarten](https://arxiv.org/abs/2610.12374) | 832×480 | 1×H100 | 4 | >35 FPS (incl. encode, decode, transfer) | ≈878 ms | NR |
| [Magpie](https://arxiv.org/abs/2608.27168) | 1280×768 | 1×H100 | 3 | 32.2 FPS compute (620 ms / 20-frame chunk) | ≈1.55 s end-to-end (0.83 s prep + 0.1 s + 0.62 s) | ≈34 GB |
| [AlayaRenderer-Flash](https://arxiv.org/abs/2607.18703) | 832×448 | 1×H200 | 4 | 31.54 FPS (encode + DiT + decode); 30 FPS loop | NR | 16.2 GB |
| [SolarRenderer](https://arxiv.org/abs/2610.28630) | 1344×768 | 1 GPU | 4 | Bidir. 158 frames in ≈209 s; causal "up to 28 FPS" | NR | NR |
| [MemoRenderer](https://arxiv.org/abs/2611.37359) | 832×480 | 1×H100 | 4 | 25.95 FPS (condition processing to CPU RGB; TinyVAE) | NR | NR |
| [Wizard](https://arxiv.org/abs/2610.40339) | 832×480 | NR | 2 | 20 FPS | NR | NR |
| [BoxWorld](https://arxiv.org/abs/2610.36371) | 832×480 | NR (H100 base) | 4 | 20.7 FPS (matching LongLive ) | NR | NR |
| [UniWorld](https://arxiv.org/abs/2610.32381) | 960×544 | 8×H100 | 8 | 14.47 FPS steady state (DiT only; 14 FPS target) | First window 21.1 s (DiT only, 345 fr.) | 9.0 + 7.0 GiB |
| [RealWonder](https://arxiv.org/abs/2603.05449) | 832×480 | 1×H200 | 4 | 13.2 FPS interactive physics + DiT | 0.73 s action to outcome; <100 ms/fr.; ≈13.5 s initial 3D recon. | NR |
| [PlayGen2](https://arxiv.org/abs/2611.07867) | 160×120 | MacBook M4 Pro | 4 / 8 | 6.19 / 4.98 FPS serial (Doom state + neural render) | 161 / 201 ms backend per frame | NR |
| [StreamRender-H3](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) | 1344×768 | 8×GB200 | 2 | 218 ms two-step DiT per streaming step; VAE decode 23.8 ms per 2 latent frames (720p, 1×GB200) | ≈517 ms (2.56 FPS on 8×H100) | NR |
| [Code World Model 2.0](https://arxiv.org/abs/2611.22925) | 1344×768 | 8 GPUs (Ulysses-8) | 4 | 18.0 FPS steady-state, 1.82× over 9.9 FPS (TAE + DiT + causal VAE) | 930 ms steady-state chunk period (vs. 1770 ms) | NR |
| [GameWM (33B)](https://arxiv.org/abs/2611.19247) | 1280×704 | 8×H200 | 4 | 13–18 FPS latent rollout (0.94–1.30 s / 17-fr. chunk) | First chunk 3.1 s (incl. 2.2 s KV prefill; offline VAE) | NR |
| [Streaming CWM](https://github.com/TingtingLiao/streaming-code-world-model) | 1344×768 | 1×H200 | 4 | 5.1 s per 0.71 s chunk (sub-real-time) | ≈10.2 s | 123 GB |
| [FrameDiffuser](https://arxiv.org/abs/2512.16670) | NR | 1×RTX 4090 | 10 | ≈1 FPS | NR | NR |

## Tier 3b: Streamed & Stateful Renderers

All **27** surveyed systems where externally constructed structure streams or updates across stateful turns.

| System | Year | Settled Upstream | Renderer Inputs | Injection | RT / Speed |
|---|---|---|---|---|---|
| [FrameDiffuser](https://arxiv.org/abs/2512.16670) | 2025 | Geometry, materials, lighting | 9 G-buffer ch. + irradiance, prev. frame | ControlNet + LoRA | ≈1 FPS |
| [RealWonder](https://arxiv.org/abs/2603.05449) | 2026 | 3D forces, rigid/fluid physics | Sim. optical flow + coarse RGB, image | Flow concat. + LoRA | Yes (13 FPS) |
| [AlayaRenderer-Flash](https://arxiv.org/abs/2607.18703) | 2026 | Geometry, PBR materials | 5 G-buffers, switchable prompt | Channel concat. | Yes (32 FPS) |
| [Closing the Loop](https://arxiv.org/abs/2607.21848) | 2026 | Scene geometry, camera poses | Engine depth, camera poses, KV loop | Causal VACE + attn. bias | Yes |
| [Magpie](https://arxiv.org/abs/2608.27168) | 2026 | Layout, rules, state, motion | White-box RGB, init. frame + prompt | History x-attn. | Yes (1.55 s) |
| [Programmable WM](https://arxiv.org/abs/2609.10540) | 2026 | Entities, states, rules, camera | ID / sem. / dir. maps, cam., 1st frame | Spatial ControlNet | No |
| [LynnReal-Omni](https://arxiv.org/abs/2609.15863) | 2026 | Scene renders, multimodal refs. | Typed 3D renders, image/audio refs., text | Typed H3 sequence | Flash var. |
| [CoDeR](https://arxiv.org/abs/2609.26458) | 2026 | Executable world rules & multi-agent | White-box Canny + depth, text, reg. obs. | ControlNet + LoRA (H3) | No |
| [AgentGarten](https://arxiv.org/abs/2610.12374) | 2026 | Scene program, interactive state | Depth or normals, ref. frame, text | In-context seq. concat. | Yes (>35 FPS) |
| [EdenLive](https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf) | 2026 | Game state, layout, live events | Proxy as DINOv3 features, 1st frame, text | Feature ch. concat. | Yes (74 FPS) |
| [Mallea](https://arxiv.org/abs/2610.21283) | 2026 | Object rules, edits, user steering | White-box + depth/edges, obj. tex. mem. | NR | No |
| [Stateful Harness](https://arxiv.org/abs/2610.26811) | 2026 | Hidden state, combat/quest rules | 3D preview clip, 1st frame, compiled text | Frozen H3 video ref. | No |
| [Matrix-Game 4.0](https://arxiv.org/abs/2610.27999) | 2026 | Rules, state, layout, motion, cam. | Low-poly RGB, dyn. caption, mem. frames | 148-ch. patch concat. | Yes (83 FPS) |
| [DeXplicit](https://arxiv.org/abs/2610.30781) | 2026 | Hand actions → metric 3D state | Projected 3D point scaffold, history | Scaffold fusion (2-step) | Yes |
| [UniWorld](https://arxiv.org/abs/2610.32381) | 2026 | Rolling depth trajectory, edits | Windowed depth latents, ref. image, text | H3 ControlNet-Union | Yes (14+ FPS) |
| [BoxWorld](https://arxiv.org/abs/2610.36371) | 2026 | Object boxes, attributes, status | Per-frame 2D boxes + status tokens, text | Box-masked x-attn. | Yes (21 FPS) |
| [Wizard](https://arxiv.org/abs/2610.40339) | 2026 | Geometry, skeletons, combat state | Height/slot/depth proxy, char. refs. | Concat. + ref. + masks | Yes (20 FPS) |
| [Fight World Model](https://arxiv.org/abs/2610.40607) | 2026 | Hit resolution, HP, skill windows | Fighter boxes, action stripes, HP, refs. | Gated token concat. | No |
| [GSExplorer](https://arxiv.org/abs/2611.01543) | 2026 | Persistent SLAM-updated 3DGS | 3DGS multimodal renders + relative rays | Adapter + ray branch | No |
| [PlayGen2](https://arxiv.org/abs/2611.07867) | 2026 | Occupancy grid + entity 3D states | Projected depth, semantics, 4 RGB frames | Scene/history x-attn. | No (6.2 FPS) |
| [StreamRender-H3](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) | 2026 | Track map, physics, racing rules | 13-class semantic stream, ref., narration | H3 ref. + DMD | Yes (8 GPUs) |
| [Streaming CWM](https://github.com/TingtingLiao/streaming-code-world-model) | 2026 | Driving state, layout, camera | CWM depth+semantic proxy, 1st frame | H3 ref. + LoRA | No (5.1 s) |
| [GameWM](https://arxiv.org/abs/2611.19247) | 2026 | Rules, state, layout, hit timing | DUV, depth, sem., capsule, sheet, 1st | H3 ref. / prefix + LoRA | Yes (13–18 FPS) |
| [Code World Model 2.0](https://arxiv.org/abs/2611.22925) | 2026 | Scene state, multi-gran. motion, cam. | Coarse/fine proxies, 1st frame, text | H3 ref. + ProForcing | Yes (18 FPS) |
| [ContextRenderer](https://arxiv.org/abs/2611.25838) | 2026 | Game state, interactions, style shifts | Multi-format proxy, dyn. text, subject refs. | Shared-RoPE seq. (H3/Wan) | No |
| [M2R](https://arxiv.org/abs/2611.32445) | 2026 | Meshes, object poses, agent boxes | Flat-shaded mesh proxy, 1st frame, text, keys | Additive proxy embed. + surface KV memory | Yes (41 FPS) |
| [MemoRenderer](https://arxiv.org/abs/2611.37359) | 2026 | Scene state, geometry, instance identity | Normal, instance, world/canon. coord. maps, 1st frame, text | Ch. concat. + instance KV bank (geom. retrieval) | Yes (26 FPS) |

## Tier 3a: Pre-Fixed Clip Renderers

All **27** surveyed systems where externally constructed structure is fixed per clip before sampling.

| System | Year | Settled Upstream | Renderer Inputs | Injection | RT / Variant |
|---|---|---|---|---|---|
| [Diffusion as Shader](https://arxiv.org/abs/2501.03847) | 2025 | 3D mesh, motion, camera | 3D point-tracking video, first frame | Channel concat. | No |
| [DiffusionRenderer](https://arxiv.org/abs/2501.18590) | 2025 | Geometry, PBR materials, light | 5 G-buffers, env. map | Concat. + light x-attn. | No |
| [Cosmos-Transfer1](https://arxiv.org/abs/2503.14492) | 2025 | Segmentation, depth, edges | Multimodal control videos, text | Modality branches | No |
| [ControlHair](https://arxiv.org/abs/2509.21541) | 2025 | Strand physics, wind, motion | Simulated hair maps, portrait | Conv. + DiT LoRA | No |
| [X2Video](https://arxiv.org/abs/2510.08530) | 2025 | Geometry, PBR intrinsics, light | 5 intrinsic channels, ref. image, text | Input fusion + hybrid attn. | No |
| [VerseCrafter](https://arxiv.org/abs/2601.05138) | 2026 | Static cloud + 3DGS paths | Rendered 4D control maps, text | GeoAdapter branch | No |
| [Coarse-to-Real](https://arxiv.org/abs/2601.22301) | 2026 | Urban layout, trajectories | Coarse CG as DINOv3 features, text | Additive features | No |
| [RealMaster](https://arxiv.org/abs/2603.23462) | 2026 | Scene geometry, dynamics, IDs | Engine RGB render, text | IC-LoRA token concat. | No |
| [Gen. World Renderer](https://arxiv.org/abs/2604.02329) | 2026 | Geometry, surface materials | 5 G-buffers, text | Channel concat. | No |
| [DriveCtrl](https://arxiv.org/abs/2605.15116) | 2026 | Road layout, agent dynamics | Simulator depth, style ref., text | Dual-noise Fun-Control | No |
| [ProxyUp](https://arxiv.org/abs/2607.03732) | 2026 | Foreground physics / motion | Coarse proxy RGB + fg. mask, text | Training-free inv. | No |
| [LightCrafter](https://arxiv.org/abs/2607.08016) | 2026 | Relit PBR geometry & light | Relit PBR proxy video, text | Proxy latent fusion | No |
| [VideoCoCo](https://arxiv.org/abs/2607.27380) | 2026 | Physics-consistent 3D scene | Blender clay draft video, text | Draft video editor | No |
| [DAR](https://arxiv.org/abs/2608.00094) | 2026 | Animated mesh, camera path | Neural 4D G-buffer, Plucker rays, ref. | Widened cam. branch + LoRA | No |
| [RGBX-Next](https://arxiv.org/abs/2608.13929) | 2026 | Geometry, materials, irradiance | G-buffers, irradiance, text | Typed seq. concat. | Stream var. |
| [Code World Model](https://arxiv.org/abs/2608.25927) | 2026 | World state, rules, camera | Depth + semantic-ID proxy, anchor, text | H3 ref. + LoRA | No |
| [WorldWeave](https://arxiv.org/abs/2609.34221) | 2026 | Metric terrain, placed 3D assets | Queried metric depth + mask, style ref. | Depth adapter (H3) | No |
| [Proxy2World](https://arxiv.org/abs/2609.35023) | 2026 | Coarse layout, camera path | Proxy depth, camera, first frame | Hybrid early denoising | No |
| [GenCine](https://arxiv.org/abs/2610.02180) | 2026 | 3D handles, camera trajectory | Handle ID + 3D world-pos. maps, image | Guidance branch + LoRA | No |
| [Code Video Model](https://code-video-model.github.io/tech_report.pdf) | 2026 | Layout, motion, physics, camera | Three.js proxy video, ref. image | H3 early-step (25%), TF | No |
| [BodyBridge](https://arxiv.org/abs/2610.24436) | 2026 | Road geometry + articulated VRUs | Depth + SMPL correspondence + masks | Cosmos body branch | No |
| [SolarRenderer](https://arxiv.org/abs/2610.28630) | 2026 | Layout, geometry, bodies, camera | Any structural video, optional 1st frame | H3 ref. + r384 LoRA | Causal var. |
| [NeuralSRender](https://arxiv.org/abs/2610.29200) | 2026 | Driving geometry & materials | 5 G-buffers, weather/time text | Projector + 2-stage LoRA | No |
| [AnyGameRenderer](https://arxiv.org/abs/2610.31466) | 2026 | Entities, layout, game timing | Crude gameplay RGB, style ref., text | H3 ref. + LoRA | No |
| [Video-Coder](https://arxiv.org/abs/2611.09894) | 2026 | Multi-turn 3D scene & motion | Blender white-box draft video, text | Frozen H3 ref. pathway | No |
| [CoCode-World](https://arxiv.org/abs/2611.15602) | 2026 | Shared 3D scene, 2-player cams. & IDs | Paired 3D proxy videos, joint ref., text | H3 2-view ref. + LoRA | No |
| [Eidetic CWM](https://arxiv.org/abs/2611.28878) | 2026 | Static code scene, camera route | Gray proxy + 3DGS appearance render, recent frames, text | H3 ref. blocks + LoRA | No |

## Base Backbones & Reference Lineage

<details>
<summary><strong>Base video backbones across all 54 Tier-3 renderers</strong> (click to expand)</summary>

| Backbone Family | Native Conditioning Interface | Surveyed Tier-3 Renderers |
|---|---|---|
| **Wan family** | Control latents in Fun-Control ; VACE context blocks ; camera adapters | ControlHair , VerseCrafter , Coarse-to-Real , RealWonder , RealMaster , Gen. World Renderer , DriveCtrl , ProxyUp , AlayaRenderer-Flash , Closing the Loop , DAR , RGBX-Next , Magpie , Proxy2World , GenCine , EdenLive , Matrix-Game 4.0 , NeuralSRender , DeXplicit (VACE / Causal-rCM), BoxWorld (via LongLive ), Wizard , Fight World Model , GSExplorer , GameWM (5B/14B) , ContextRenderer (5B/14B) , MemoRenderer (1.3B) |
| **MiniMax-H3 (33B)** | Unified Ref2VA sequence; H3 ControlNet-Union / LoRA adapters | Code World Model , Streaming CWM , LynnReal-Omni , CoDeR , WorldWeave , Code Video Model , Stateful Harness , SolarRenderer , AnyGameRenderer , UniWorld , Video-Coder , StreamRender-H3 , CoCode-World , GameWM (33B) , Code World Model 2.0 , ContextRenderer (33B) , Eidetic CWM |
| **Cosmos family** | Modality-specific control branches; UND/GEN sequence towers | Cosmos-Transfer1 , AgentGarten , BodyBridge , M2R (Cosmos3-Nano, 8B) |
| **CogVideoX / SVD / SD** | Latent channel concat., ControlNet, or hybrid self-attention | Diffusion as Shader , LightCrafter (CogVideoX); DiffusionRenderer (SVD); X2Video , FrameDiffuser (SD) |
| **LingBot-World** | Dedicated camera conditioning branch | Programmable World Model |
| **Trained from scratch** | – | PlayGen2 (cross-attending to depth/semantic projections of a learned explicit state) |
| **Other / undisclosed** | Draft-conditioned video editor; undisclosed | VideoCoCo (OmniWeaving editor); Mallea (undisclosed) |

</details>

<details>
<summary><strong>Tiers 1–2: Reference &amp; compositional lineage (18 representative systems)</strong> (click to expand)</summary>

| System | Year | Settled Upstream | Renderer Inputs | Injection | RT / Speed |
|---|---|---|---|---|---|
| [CustomCrafter](https://arxiv.org/abs/2408.13239) | 2025 | Subject identity (T1) | Subject photos, prompt | Staged subject LoRA | No |
| [ConsisID](https://arxiv.org/abs/2411.17440) | 2024 | Human facial identity (T1) | Face reference + keypoints, prompt | Low/high-freq. adapters | No |
| [PersonalVideo](https://arxiv.org/abs/2411.17048) | 2024 | Human identity (T1) | ID portrait(s), prompt | Late-step ID adapter | No |
| [DreamVideo-2](https://arxiv.org/abs/2410.13830) | 2024 | Subject + box trajectory (T1/T2) | Subject image, 2D box masks, prompt | Box-masked ref. attn. | No |
| [Movie Weaver](https://arxiv.org/abs/2502.07802) | 2025 | Multi-concept cast (T2) | Face/body/animal refs., anchored text | Concept anchor tokens | No |
| [Phantom](https://arxiv.org/abs/2502.11079) | 2025 | Single/multi-subject look (T1/T2) | Reference images, prompt | MMDiT window concat. | No |
| [CINEMA](https://arxiv.org/abs/2503.10391) | 2025 | Multi-subject cast & roles (T2) | 1–6 RGBA entity images, prompt | MLLM-guided conditioning | No |
| [Concat-ID](https://arxiv.org/abs/2503.14151) | 2025 | Single/multi-identity (T1/T2) | VAE-encoded face images, prompt | 3D self-attn. seq. concat. | No |
| [SkyReels-A2](https://arxiv.org/abs/2504.02436) | 2025 | Characters, props, bg. (T2) | Multi-element images, prompt | Joint image-text embed. | No |
| [HunyuanCustom](https://arxiv.org/abs/2505.04512) | 2025 | Subject + audio/video cues (T2) | Ref. images, audio, driving video, text | LLaVA + AudioNet + patch | No |
| [MAGREF](https://arxiv.org/abs/2505.23742) | 2025 | Multi-subject appearance (T2) | Region-masked subject refs., prompt | Masked ch. concat. | No |
| [TalkingMachines](https://arxiv.org/abs/2506.03099) | 2025 | Live dialogue audio (T2) | Portrait image, streaming speech audio | Local-window audio x-attn. | Yes |
| [OmniHuman-1.5](https://arxiv.org/abs/2508.19209) | 2025 | Script & gesture plan (T2) | Portrait, speech audio, MLLM plan | MMDiT audio/ref. branches | No |
| [Kling-Avatar](https://arxiv.org/abs/2509.09595) | 2025 | Multimodal shot blueprint (T2) | Portrait, Whisper audio, blueprint | Audio x-attn. + blueprint | No |
| [BindWeave](https://arxiv.org/abs/2510.00438) | 2026 | Subjects, roles, relations (T2) | Subject images, relational prompt | Qwen2.5-VL → DiT MLP | No |
| [Kaleido](https://arxiv.org/abs/2510.18573) | 2025 | Multi-subject appearance (T2) | Multiple subject images, prompt | Reference RoPE (R-RoPE) | No |
| [Kling-Omni](https://arxiv.org/abs/2512.16776) | 2025 | Multimodal context (T2) | Text, images, video references | Shifted-window asym. attn. | No |
| [Custom Forcing](https://arxiv.org/abs/2610.02914) | 2026 | Streaming subject identity (T1) | 5 subject anchor images, prompt | Persistent KV + DVA/ACG | Yes |

</details>

## Evaluation Benchmarks

**30 benchmarks** grouped by pipeline stage: specification construction (Stage 1), rendering a given specification (Stage 2), and final video or interactive system (Stage 3).

| Benchmark | Stage | Target | Breakdown | Cases |
|---|---|---|---|---|
| [3DCodeBench](https://arxiv.org/abs/2606.01057) | Stage 1: Specification Construction | GT mesh, renders | 2 tracks | 212 |
| [Code4Scene](https://arxiv.org/abs/2609.36777) | Stage 1: Specification Construction | Checklist; GT | 2 tasks | 170 |
| [4DCodeBench](https://arxiv.org/abs/2610.03715) | Stage 1: Specification Construction | Video; 4D GT | 2 sets | 200 |
| [BVB](https://arxiv.org/abs/2609.15478) | Stage 1: Specification Construction | Video & QA | 1 task | 288 |
| [CodeCap-Bench](https://arxiv.org/abs/2610.37341) | Stage 1: Specification Construction | Video, focal pts. | 5 cat. | 323 |
| [CineRecon](https://arxiv.org/abs/2610.16577) | Stage 1: Specification Construction | Video; checklists | 3 settings | 360 |
| [MAVEBench](https://arxiv.org/abs/2611.22464) | Stage 1: Specification Construction | Cam., mask, depth | 3 axes | 50 |
| [VibePrevisBench](https://arxiv.org/abs/2611.15789) | Stage 1: Specification Construction | Hidden facts | 4 briefs | 242 |
| [PROWBench](https://arxiv.org/abs/2610.02205) | Stage 2: Rendering | Engine log | 5 subsets | 170 |
| [WorldDraft](https://arxiv.org/abs/2611.16217) | Stage 2: Rendering | Sim. state; prompt | 48 worlds | 432 |
| [ProxyGenBench](https://arxiv.org/abs/2611.34457) | Stage 2: Rendering | Checklists; inputs | 3 tasks | 312 |
| [RenderBench](https://arxiv.org/abs/2610.08684) | Stage 2: Rendering | Real target video | 2 tracks | 12 |
| [ProxyBench](https://arxiv.org/abs/2609.35023) | Stage 2: Rendering | Input path; proxy | – | 300 |
| [OmniVBench](https://arxiv.org/abs/2609.22069) | Stage 2: Rendering | Ref. checklists | 7 families | 813 |
| [PAI-Bench-C](https://arxiv.org/abs/2512.01989) | Stage 2: Rendering | Source controls | 5 controls | 600 |
| [WYD](https://arxiv.org/abs/2503.04666) | Stage 2: Rendering | Video, mask, pose | 9 cat. | 1,544 |
| [VBench](https://arxiv.org/abs/2311.17982) | Stage 3: Final Video / System | Prompt, labels | 16 dims | ~100 |
| [VBench-2.0](https://arxiv.org/abs/2503.21755) | Stage 3: Final Video / System | Expected outcomes | 18 dims | ~70 |
| [WorldScore](https://arxiv.org/abs/2504.00983) | Stage 3: Final Video / System | Path, objects | 2 types | 3,000 |
| [Orbia](https://arxiv.org/abs/2610.20693) | Stage 3: Final Video / System | RGB-D; 1st visit | 2 lengths | 720 |
| [StrideWorld](https://arxiv.org/abs/2611.24408) | Stage 3: Final Video / System | GT depth; stride | 6 actions | 140 |
| [GAUGE](https://arxiv.org/abs/2608.05948) | Stage 3: Final Video / System | Real trajectories | 5 tasks | 9 |
| [RigidBench](https://arxiv.org/abs/2608.15555) | Stage 3: Final Video / System | Sim. rollout | 5 tasks | 100 |
| [WMEval](https://arxiv.org/abs/2610.33894) | Stage 3: Final Video / System | Unity rollout, logs | 6 dims | 9 |
| [StreamEval](https://arxiv.org/abs/2610.28402) | Stage 3: Final Video / System | Checkpoint oracles | 5 tasks | 300 |
| [WBench](https://arxiv.org/abs/2605.25874) | Stage 3: Final Video / System | Path; 1st frame | 4 types | 289 |
| [WorldMark](https://arxiv.org/abs/2604.21686) | Stage 3: Final Video / System | Flow; past frames | 2 views | 500 |
| [PlayWorld](https://arxiv.org/abs/2608.13552) | Stage 3: Final Video / System | Yes/no rubric | – | 171 |
| [StateBench](https://arxiv.org/abs/2609.03673) | Stage 3: Final Video / System | Annotated state | 3 types | 200 |
| [Visual Shell Game](https://arxiv.org/abs/2608.30692) | Stage 3: Final Video / System | Simulated ball | – | 64 |

## Machine-Readable Data & Contributing

All tables in this repository are exported in machine-readable formats for downstream analysis:

- [`data/systems.csv`](data/systems.csv) — all 72 compared systems across tiers 1–3
- [`data/benchmarks.csv`](data/benchmarks.csv) — all 30 evaluation benchmarks
- [`docs/data/catalog.json`](docs/data/catalog.json) — unified JSON catalog backing [genrender-hub.github.io](https://genrender-hub.github.io/)
- [`docs/references.bib`](docs/references.bib) — complete verified BibTeX (346 entries)

To add a new generative renderer, streaming system, or adherence benchmark—or to report a factual correction—please [open an issue](https://github.com/GenRender-Hub/Awesome-Generative-Renderers/issues/new?template=add-paper.yml), submit a Pull Request, or email [xyli@se.cuhk.edu.hk](mailto:xyli@se.cuhk.edu.hk).

## Citation

```bibtex
@article{li2026generativerenderers,
  title   = {Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond},
  author  = {Li, Xinye and Zhang, Liuzhou and Sun, Te and Luo, Shipeng and Lin, Lingshuai and Jin, Yijie and Lang, Zirui and Fang, Guian and others and Wu, Shu and Huang, Yan and Ma, Yanbiao and Zhang, Shaofeng and Gu, Yuchao and Lin, Kevin Qinghong and Ding, Fangqiang and Zhang, Linfeng and Lam, Wai},
  journal = {arXiv preprint},
  year    = {2026}
}
```
