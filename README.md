<div align="center">

# Awesome Generative Renderers
### *Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond*

[![Awesome](https://awesome.re/badge-flat2.svg)](https://github.com/GenRender-Hub/Awesome-Generative-Renderers) [![Survey Hub](https://img.shields.io/badge/Survey_Hub-genrender--hub.github.io-1E5246?style=flat-square)](https://genrender-hub.github.io/) [![Papers](https://img.shields.io/badge/Papers-346-4E6E91?style=flat-square)](docs/references.bib) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://github.com/GenRender-Hub/Awesome-Generative-Renderers/pulls)

</div>

![External specification in generative video rendering](docs/assets/teaser.png)

## Overview

Frontier video generation is shifting from open-ended content invention toward **faithful conditional rendering**: scene layout, identity, physics, rules, and timing move upstream into external specifications (prompts, reference images, 3D proxies, game engines, and simulators), leaving the video model to preserve what is specified and render the remaining visual detail.

This repository curates the living paper list accompanying our survey ***Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond***—tracking **54 Tier-3 structure-conditioned renderers**, **18 representative reference-conditioned systems**, **30 evaluation benchmarks**, and **346 verified references**.

* **Interactive Survey Hub & Searchable Library:** [genrender-hub.github.io](https://genrender-hub.github.io/)
* **One-Stop BibTeX Collection:** [`docs/references.bib`](docs/references.bib) (346 verified entries — every `BibTeX` badge below jumps directly to its entry)
* **Machine-Readable Tables:** [`data/systems.csv`](data/systems.csv) · [`data/benchmarks.csv`](data/benchmarks.csv) · [`docs/data/catalog.json`](docs/data/catalog.json)
* **Maintainers & Contributions:** Maintained by [Xinye Li](https://asdfo123.github.io/) ([xyli@se.cuhk.edu.hk](mailto:xyli@se.cuhk.edu.hk)) and the survey team. Missing a paper or spotted a metric update? [Open an issue](https://github.com/GenRender-Hub/Awesome-Generative-Renderers/issues/new?template=add-paper.yml) or submit a Pull Request.

## Table of Contents

- [1. Streamed & Stateful Generative Renderers (Tier 3b)](#1-streamed--stateful-generative-renderers-tier-3b)
  - [1.1 Interactive Game Engines & Live Structure Streams](#11-interactive-game-engines--live-structure-streams)
  - [1.2 Coding Agents & Executable Rule Harnesses](#12-coding-agents--executable-rule-harnesses)
  - [1.3 Explicit 3D State & Learned-State Renderers](#13-explicit-3d-state--learned-state-renderers)
- [2. Pre-Fixed Clip Generative Renderers (Tier 3a)](#2-pre-fixed-clip-generative-renderers-tier-3a)
  - [2.1 Executable Code & Programmable Proxies](#21-executable-code--programmable-proxies)
  - [2.2 G-Buffers, Intrinsic Rendering & 4D Scaffolds](#22-g-buffers-intrinsic-rendering--4d-scaffolds)
  - [2.3 Simulators, Physics & Coarse-to-Real Proxies](#23-simulators-physics--coarse-to-real-proxies)
- [3. Reference & Multimodal Conditioning (Tiers 1–2 & Products)](#3-reference--multimodal-conditioning-tiers-12--products)
  - [3.1 Commercial Multi-Reference & Clay-Proxy Platforms](#31-commercial-multi-reference--clay-proxy-platforms)
  - [3.2 Subject & Multimodal Reference Lineage](#32-subject--multimodal-reference-lineage)
- [4. Streaming Distillation, Codecs & Serving Infrastructure](#4-streaming-distillation-codecs--serving-infrastructure)
  - [4.1 Causal Training & Few-Step Distillation](#41-causal-training--few-step-distillation)
  - [4.2 Streaming Codecs, Pixel-Space Heads & Serving](#42-streaming-codecs-pixel-space-heads--serving)
- [5. Evaluation Benchmarks](#5-evaluation-benchmarks)
  - [5.1 Stage 1: Specification Construction](#51-stage-1-specification-construction)
  - [5.2 Stage 2: Specification Rendering](#52-stage-2-specification-rendering)
  - [5.3 Stage 3: Final Video & Interactive World Models](#53-stage-3-final-video--interactive-world-models)
- [6. Contrasting Paradigms](#6-contrasting-paradigms)
  - [6.1 Implicit End-to-End Video World Models](#61-implicit-end-to-end-video-world-models)
  - [6.2 Code-Native Video & Procedural 3D Worlds](#62-code-native-video--procedural-3d-worlds)
- [7. Related Surveys & Roadmaps](#7-related-surveys--roadmaps)
- [8. Citation](#8-citation)

---

## 1. Streamed & Stateful Generative Renderers (Tier 3b)

Systems where externally constructed structure streams chunk by chunk or updates across interactive turns from an evolving world state.

### 1.1 Interactive Game Engines & Live Structure Streams

* **Matrix-Game 4.0** (2026), *"Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.27999-b31b1b.svg)](https://arxiv.org/abs/2610.27999) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L60-L68) · `83 FPS`
  - *Inputs:* Low-poly RGB, dyn. caption, mem. frames | *Injection:* 148-ch. patch concat.
* **EdenLive** (2026), *"EdenLive: Real-Time Generative Rendering from Any Visual Reference"*. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L937-L944) · `74 FPS`
  - *Inputs:* Proxy as DINOv3 features, 1st frame, text | *Injection:* Feature ch. concat.
* **M2R** (2026), *"A Mesh to Remember: Persistent Appearance for Interactive Video Worlds"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.32445-b31b1b.svg)](https://arxiv.org/abs/2611.32445) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L110-L118) · `41 FPS`
  - *Inputs:* Flat-shaded mesh proxy, 1st frame, text, keys | *Injection:* Additive proxy embed. + surface KV memory
* **MemoRenderer** (2026), *"MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.37359-b31b1b.svg)](https://arxiv.org/abs/2611.37359) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L100-L108) · `26 FPS`
  - *Inputs:* Normal, instance, world/canon. coord. maps, 1st frame, text | *Injection:* Ch. concat. + instance KV bank (geom. retrieval)
* **GameWM** (2026), *"GameWM: Toward Next-Generation Video Games with Interaction-Centric World Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.19247-b31b1b.svg)](https://arxiv.org/abs/2611.19247) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L80-L88) · `13–18 FPS`
  - *Inputs:* DUV, depth, sem., capsule, sheet, 1st | *Injection:* H3 ref. / prefix + LoRA
* **Code World Model 2.0** (2026), *"Code World Model 2.0: Towards Infinite Controllable Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.22925-b31b1b.svg)](https://arxiv.org/abs/2611.22925) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L50-L58) · `18 FPS`
  - *Inputs:* Coarse/fine proxies, 1st frame, text | *Injection:* H3 ref. + ProForcing
* **ContextRenderer** (2026), *"ContextRenderer: Dynamic-Context Video Generation for Interactive Game Worlds"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.25838-b31b1b.svg)](https://arxiv.org/abs/2611.25838) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L90-L98)
  - *Inputs:* Multi-format proxy, dyn. text, subject refs. | *Injection:* Shared-RoPE seq. (H3/Wan)
* **StreamRender-H3** (2026), *"StreamRender-H3: Interactive Coding Worlds with Real-time Streaming Diffusion Render"*. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L349-L356) · `8 GPUs`
  - *Inputs:* 13-class semantic stream, ref., narration | *Injection:* H3 ref. + DMD
* **AlayaRenderer-Flash** (2026), *"Generative World Renderer at the Speed of Play"*. [![arXiv](https://img.shields.io/badge/arXiv-2607.18703-b31b1b.svg)](https://arxiv.org/abs/2607.18703) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L730-L738) · `32 FPS`
  - *Inputs:* 5 G-buffers, switchable prompt | *Injection:* Channel concat.
* **Magpie** (2026), *"Magpie: Real-Time World Renderer for Interactive Games"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.27168-b31b1b.svg)](https://arxiv.org/abs/2608.27168) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2069-L2077) · `1.55 s`
  - *Inputs:* White-box RGB, init. frame + prompt | *Injection:* History x-attn.
* **Fight World Model** (2026), *"Fight World Model: Customizable Combat through Visual Interaction Proxies"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.40607-b31b1b.svg)](https://arxiv.org/abs/2610.40607) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L329-L337)
  - *Inputs:* Fighter boxes, action stripes, HP, refs. | *Injection:* Gated token concat.
* **RealWonder** (2026), *"RealWonder: Real-Time Physical Action-Conditioned Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2603.05449-b31b1b.svg)](https://arxiv.org/abs/2603.05449) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L720-L728) · `13 FPS`
  - *Inputs:* Sim. optical flow + coarse RGB, image | *Injection:* Flow concat. + LoRA
* **FrameDiffuser** (2025), *"FrameDiffuser: G-Buffer-Conditioned Diffusion for Neural Forward Frame Rendering"*. [![arXiv](https://img.shields.io/badge/arXiv-2512.16670-b31b1b.svg)](https://arxiv.org/abs/2512.16670) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L710-L718) · `≈1 FPS`
  - *Inputs:* 9 G-buffer ch. + irradiance, prev. frame | *Injection:* ControlNet + LoRA

### 1.2 Coding Agents & Executable Rule Harnesses

* **Wizard** (2026), *"Wizard: Manipulate Any World in Real Time via Agentic Control"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.40339-b31b1b.svg)](https://arxiv.org/abs/2610.40339) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L946-L954) · `20 FPS`
  - *Inputs:* Height/slot/depth proxy, char. refs. | *Injection:* Concat. + ref. + masks
* **AgentGarten** (2026), *"AgentGarten: Code Worlds for Evolving Agents"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.12374-b31b1b.svg)](https://arxiv.org/abs/2610.12374) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L966-L974) · `>35 FPS`
  - *Inputs:* Depth or normals, ref. frame, text | *Injection:* In-context seq. concat.
* **BoxWorld** (2026), *"BoxWorld: Let World Engines Control and Video Generators Render"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.36371-b31b1b.svg)](https://arxiv.org/abs/2610.36371) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L70-L78) · `21 FPS`
  - *Inputs:* Per-frame 2D boxes + status tokens, text | *Injection:* Box-masked x-attn.
* **Programmable WM** (2026), *"Programmable World Model"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.10540-b31b1b.svg)](https://arxiv.org/abs/2609.10540) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L30-L38)
  - *Inputs:* ID / sem. / dir. maps, cam., 1st frame | *Injection:* Spatial ControlNet
* **CoDeR** (2026), *"Code Plans, Diffusion Renders: Open-Ended Generative World Modeling"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.26458-b31b1b.svg)](https://arxiv.org/abs/2609.26458) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L40-L48)
  - *Inputs:* White-box Canny + depth, text, reg. obs. | *Injection:* ControlNet + LoRA (H3)
* **Mallea** (2026), *"Mallea: Building, Steering, and Memorizing Worlds with Coding Agent"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.21283-b31b1b.svg)](https://arxiv.org/abs/2610.21283) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L976-L984)
  - *Inputs:* White-box + depth/edges, obj. tex. mem. | *Injection:* NR
* **Stateful Harness** (2026), *"State World Models: Execute the Rules, Generate the Pixels"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.26811-b31b1b.svg)](https://arxiv.org/abs/2610.26811) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L956-L964)
  - *Inputs:* 3D preview clip, 1st frame, compiled text | *Injection:* Frozen H3 video ref.
* **Streaming CWM** (2026), *"Streaming Code World Model"*. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://github.com/TingtingLiao/streaming-code-world-model) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L986-L993) · `5.1 s`
  - *Inputs:* CWM depth+semantic proxy, 1st frame | *Injection:* H3 ref. + LoRA
* **LynnReal-Omni** (2026), *"LynnReal-Omni: Native multi-modal Video Generation for Agentic Visual Workflows"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.15863-b31b1b.svg)](https://arxiv.org/abs/2609.15863) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2523-L2531) · `Flash var.`
  - *Inputs:* Typed 3D renders, image/audio refs., text | *Injection:* Typed H3 sequence

### 1.3 Explicit 3D State & Learned-State Renderers

* **GSExplorer** (2026), *"GSExplorer: Interactive World Generation with a Persistent 3D Gaussian World State"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.01543-b31b1b.svg)](https://arxiv.org/abs/2611.01543) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L995-L1003)
  - *Inputs:* 3DGS multimodal renders + relative rays | *Injection:* Adapter + ray branch
* **UniWorld** (2026), *"UniWorld: A Unified World Model for Real-Time Visual World Simulation"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.32381-b31b1b.svg)](https://arxiv.org/abs/2610.32381) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2359-L2367) · `14+ FPS`
  - *Inputs:* Windowed depth latents, ref. image, text | *Injection:* H3 ControlNet-Union
* **PlayGen2** (2026), *"PlayGen2: Learning Real-Time Playable Worlds with Explicit 3D State"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.07867-b31b1b.svg)](https://arxiv.org/abs/2611.07867) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1005-L1013) · `6.2 FPS`
  - *Inputs:* Projected depth, semantics, 4 RGB frames | *Injection:* Scene/history x-attn.
* **DeXplicit** (2026), *"DeXplicit: Making Physical State Explicit in Dexterous Manipulation World Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.30781-b31b1b.svg)](https://arxiv.org/abs/2610.30781) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1800-L1808) · `Real-time`
  - *Inputs:* Projected 3D point scaffold, history | *Injection:* Scaffold fusion (2-step)
* **Closing the Loop** (2026), *"Closing the Loop: Training-Free Revisit Consistency for Autoregressive Generative Rendering"*. [![arXiv](https://img.shields.io/badge/arXiv-2607.21848-b31b1b.svg)](https://arxiv.org/abs/2607.21848) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2425-L2433) · `Real-time`
  - *Inputs:* Engine depth, camera poses, KV loop | *Injection:* Causal VACE + attn. bias

---

## 2. Pre-Fixed Clip Generative Renderers (Tier 3a)

Systems where externally constructed structure (code, clay previs, G-buffers, or simulator rollouts) is finalized per clip before sampling.

### 2.1 Executable Code & Programmable Proxies

* **Code World Model** (2026), *"Code World Model: Coding Agent as World Brain"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.25927-b31b1b.svg)](https://arxiv.org/abs/2608.25927) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L20-L28)
  - *Inputs:* Depth + semantic-ID proxy, anchor, text | *Injection:* H3 ref. + LoRA
* **Code Video Model** (2026), *"Code Video Model: Conditioning Video Generation on Code"*. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://code-video-model.github.io/tech_report.pdf) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L368-L375)
  - *Inputs:* Three.js proxy video, ref. image | *Injection:* H3 early-step (25%), TF
* **Video-Coder** (2026), *"Video-Coder: Reinforcing Agentic Coding for Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.09894-b31b1b.svg)](https://arxiv.org/abs/2611.09894) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L877-L885)
  - *Inputs:* Blender white-box draft video, text | *Injection:* Frozen H3 ref. pathway
* **SolarRenderer** (2026), *"SolarRenderer: Few-Step Generative Reference Rendering"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.28630-b31b1b.svg)](https://arxiv.org/abs/2610.28630) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L130-L138) · `Causal var.`
  - *Inputs:* Any structural video, optional 1st frame | *Injection:* H3 ref. + r384 LoRA
* **AnyGameRenderer** (2026), *"AnyGameRenderer: Entity-Consistent Generative Rendering Across Games and an Entity-Level Benchmark"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.31466-b31b1b.svg)](https://arxiv.org/abs/2610.31466) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L358-L366)
  - *Inputs:* Crude gameplay RGB, style ref., text | *Injection:* H3 ref. + LoRA
* **CoCode-World** (2026), *"CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.15602-b31b1b.svg)](https://arxiv.org/abs/2611.15602) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L120-L128)
  - *Inputs:* Paired 3D proxy videos, joint ref., text | *Injection:* H3 2-view ref. + LoRA
* **Eidetic CWM** (2026), *"Eidetic Code World Model"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.28878-b31b1b.svg)](https://arxiv.org/abs/2611.28878) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2582-L2590)
  - *Inputs:* Gray proxy + 3DGS appearance render, recent frames, text | *Injection:* H3 ref. blocks + LoRA
* **VideoCoCo** (2026), *"VideoCoCo: Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System"*. [![arXiv](https://img.shields.io/badge/arXiv-2607.27380-b31b1b.svg)](https://arxiv.org/abs/2607.27380) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L437-L445)
  - *Inputs:* Blender clay draft video, text | *Injection:* Draft video editor

### 2.2 G-Buffers, Intrinsic Rendering & 4D Scaffolds

* **DiffusionRenderer** (2025), *"DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2501.18590-b31b1b.svg)](https://arxiv.org/abs/2501.18590) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L641-L649)
  - *Inputs:* 5 G-buffers, env. map | *Injection:* Concat. + light x-attn.
* **Diffusion as Shader** (2025), *"Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control"*. [![arXiv](https://img.shields.io/badge/arXiv-2501.03847-b31b1b.svg)](https://arxiv.org/abs/2501.03847) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L631-L639)
  - *Inputs:* 3D point-tracking video, first frame | *Injection:* Channel concat.
* **DAR** (2026), *"Video Models as Native 4D Renderers: World-Grounded Conditioning from Animated Mesh"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.00094-b31b1b.svg)](https://arxiv.org/abs/2608.00094) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L10-L18)
  - *Inputs:* Neural 4D G-buffer, Plucker rays, ref. | *Injection:* Widened cam. branch + LoRA
* **RGBX-Next** (2026), *"RGBX-Next: Towards Realistic Generative Rendering from G-Buffers"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.13929-b31b1b.svg)](https://arxiv.org/abs/2608.13929) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L927-L935) · `Stream var.`
  - *Inputs:* G-buffers, irradiance, text | *Injection:* Typed seq. concat.
* **X2Video** (2025), *"X2Video: Adapting Diffusion Models for Multimodal Controllable Neural Video Rendering"*. [![arXiv](https://img.shields.io/badge/arXiv-2510.08530-b31b1b.svg)](https://arxiv.org/abs/2510.08530) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1154-L1162)
  - *Inputs:* 5 intrinsic channels, ref. image, text | *Injection:* Input fusion + hybrid attn.
* **Gen. World Renderer** (2026), *"Generative World Renderer"*. [![arXiv](https://img.shields.io/badge/arXiv-2604.02329-b31b1b.svg)](https://arxiv.org/abs/2604.02329) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L700-L708)
  - *Inputs:* 5 G-buffers, text | *Injection:* Channel concat.
* **NeuralSRender** (2026), *"NeuralSRender: G-Buffer Guided Video Diffusion for Sim-to-Real Rendering"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.29200-b31b1b.svg)](https://arxiv.org/abs/2610.29200) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L299-L307)
  - *Inputs:* 5 G-buffers, weather/time text | *Injection:* Projector + 2-stage LoRA
* **LightCrafter** (2026), *"LightCrafter: PBR-Conditioned Video Diffusion Refinement for Controllable and Consistent Relighting"*. [![arXiv](https://img.shields.io/badge/arXiv-2607.08016-b31b1b.svg)](https://arxiv.org/abs/2607.08016) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3401-L3409)
  - *Inputs:* Relit PBR proxy video, text | *Injection:* Proxy latent fusion
* **VerseCrafter** (2026), *"VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control"*. [![arXiv](https://img.shields.io/badge/arXiv-2601.05138-b31b1b.svg)](https://arxiv.org/abs/2601.05138) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L681-L689)
  - *Inputs:* Rendered 4D control maps, text | *Injection:* GeoAdapter branch
* **GenCine** (2026), *"Generative Cinematographer: Composing Camera and Object Motion in 3D"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.02180-b31b1b.svg)](https://arxiv.org/abs/2610.02180) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L887-L895)
  - *Inputs:* Handle ID + 3D world-pos. maps, image | *Injection:* Guidance branch + LoRA

### 2.3 Simulators, Physics & Coarse-to-Real Proxies

* **Cosmos-Transfer1** (2025), *"Cosmos-Transfer1: Conditional World Generation with Adaptive Multimodal Control"*. [![arXiv](https://img.shields.io/badge/arXiv-2503.14492-b31b1b.svg)](https://arxiv.org/abs/2503.14492) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L661-L669)
  - *Inputs:* Multimodal control videos, text | *Injection:* Modality branches
* **ControlHair** (2025), *"ControlHair: Synergizing Physics Simulator and Video Diffusion for Controllable Dynamic Hair Rendering"*. [![arXiv](https://img.shields.io/badge/arXiv-2509.21541-b31b1b.svg)](https://arxiv.org/abs/2509.21541) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L671-L679)
  - *Inputs:* Simulated hair maps, portrait | *Injection:* Conv. + DiT LoRA
* **Coarse-to-Real** (2026), *"Coarse-to-Real: Generative Rendering for Populated Dynamic Scenes"*. [![arXiv](https://img.shields.io/badge/arXiv-2601.22301-b31b1b.svg)](https://arxiv.org/abs/2601.22301) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2329-L2337)
  - *Inputs:* Coarse CG as DINOv3 features, text | *Injection:* Additive features
* **RealMaster** (2026), *"RealMaster: Lifting Rendered Scenes into Photorealistic Video"*. [![arXiv](https://img.shields.io/badge/arXiv-2603.23462-b31b1b.svg)](https://arxiv.org/abs/2603.23462) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2339-L2347)
  - *Inputs:* Engine RGB render, text | *Injection:* IC-LoRA token concat.
* **DriveCtrl** (2026), *"DriveCtrl: Conditioned Sim-to-Real Driving Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2605.15116-b31b1b.svg)](https://arxiv.org/abs/2605.15116) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3381-L3389)
  - *Inputs:* Simulator depth, style ref., text | *Injection:* Dual-noise Fun-Control
* **ProxyUp** (2026), *"ProxyUp: Training-Free Proxy-Conditioned Video Generation for Controllable Dynamics"*. [![arXiv](https://img.shields.io/badge/arXiv-2607.03732-b31b1b.svg)](https://arxiv.org/abs/2607.03732) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2349-L2357)
  - *Inputs:* Coarse proxy RGB + fg. mask, text | *Injection:* Training-free inv.
* **WorldWeave** (2026), *"WorldWeave: Growing Persistent Geometric Worlds for Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.34221-b31b1b.svg)](https://arxiv.org/abs/2609.34221) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L917-L925)
  - *Inputs:* Queried metric depth + mask, style ref. | *Injection:* Depth adapter (H3)
* **Proxy2World** (2026), *"Proxy2World: Learning to Generate Worlds From Lightweight Proxies without Seeing Them"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.35023-b31b1b.svg)](https://arxiv.org/abs/2609.35023) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L907-L915)
  - *Inputs:* Proxy depth, camera, first frame | *Injection:* Hybrid early denoising
* **BodyBridge** (2026), *"BodyBridge: Grounded Body Layers for Sim-to-Real Translation of Vulnerable Road Users"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.24436-b31b1b.svg)](https://arxiv.org/abs/2610.24436) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L897-L905)
  - *Inputs:* Depth + SMPL correspondence + masks | *Injection:* Cosmos body branch

---

## 3. Reference & Multimodal Conditioning (Tiers 1–2 & Products)

### 3.1 Commercial Multi-Reference & Clay-Proxy Platforms

* **Seedance 2.5** (2026), *"One-Take Creation, Flexible Referencing: Introducing Seedance 2.5"* — native clay render + multimodal references. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1-L8)
* **Kling 4.0** (2026), *"Kling 4.0 vs 3.0: What's Different in the New Model?"* — white-box video as spatial/motion reference. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://kling.ai/blog/kling-4-vs-3) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2020-L2027)
* **MiniMax-H3** (2026), *"MiniMax H3: Model Card"* — 33B Ref2VA backbone powering 14 surveyed Tier-3 renderers. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://huggingface.co/MiniMaxAI/MiniMax-H3) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L553-L559)
* **NVIDIA DLSS 5** (2026), *"NVIDIA DLSS 5 Delivers AI-Powered Breakthrough in Visual Fidelity for Games"* — real-time neural rendering layer over rasterized game frames. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://nvidianews.nvidia.com/news/nvidia-dlss-5-delivers-ai-powered-breakthrough-in-visual-fidelity-for-games) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L691-L698)
* **Veo 3.1** (2026), *"Use Reference Images to Guide Video Generation (Veo)"* — multi-reference image conditioning. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/use-reference-images-to-guide-video-generation) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L516-L523)
* **VACE** (2025), *"VACE: All-in-One Video Creation and Editing"* — unified video condition unit for reference & structural masks. [![arXiv](https://img.shields.io/badge/arXiv-2503.07598-b31b1b.svg)](https://arxiv.org/abs/2503.07598) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L651-L659)

### 3.2 Subject & Multimodal Reference Lineage

* **CustomCrafter** (2025), *"CustomCrafter: Customized Video Generation with Preserving Motion and Concept Composition Abilities"*. [![arXiv](https://img.shields.io/badge/arXiv-2408.13239-b31b1b.svg)](https://arxiv.org/abs/2408.13239) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L456-L464)
  - *Inputs:* Subject photos, prompt | *Injection:* Staged subject LoRA
* **ConsisID** (2024), *"Identity-Preserving Text-to-Video Generation by Frequency Decomposition"*. [![arXiv](https://img.shields.io/badge/arXiv-2411.17440-b31b1b.svg)](https://arxiv.org/abs/2411.17440) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L466-L474)
  - *Inputs:* Face reference + keypoints, prompt | *Injection:* Low/high-freq. adapters
* **PersonalVideo** (2024), *"PersonalVideo: High ID-Fidelity Video Customization without Dynamic and Semantic Degradation"*. [![arXiv](https://img.shields.io/badge/arXiv-2411.17048-b31b1b.svg)](https://arxiv.org/abs/2411.17048) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1203-L1211)
  - *Inputs:* ID portrait(s), prompt | *Injection:* Late-step ID adapter
* **DreamVideo-2** (2024), *"DreamVideo-2: Zero-Shot Subject-Driven Video Customization with Precise Motion Control"*. [![arXiv](https://img.shields.io/badge/arXiv-2410.13830-b31b1b.svg)](https://arxiv.org/abs/2410.13830) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1213-L1221)
  - *Inputs:* Subject image, 2D box masks, prompt | *Injection:* Box-masked ref. attn.
* **Movie Weaver** (2025), *"Movie Weaver: Tuning-Free Multi-Concept Video Personalization with Anchored Prompts"*. [![arXiv](https://img.shields.io/badge/arXiv-2502.07802-b31b1b.svg)](https://arxiv.org/abs/2502.07802) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1233-L1241)
  - *Inputs:* Face/body/animal refs., anchored text | *Injection:* Concept anchor tokens
* **Phantom** (2025), *"Phantom: Subject-consistent video generation via cross-modal alignment"*. [![arXiv](https://img.shields.io/badge/arXiv-2502.11079-b31b1b.svg)](https://arxiv.org/abs/2502.11079) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L476-L484)
  - *Inputs:* Reference images, prompt | *Injection:* MMDiT window concat.
* **CINEMA** (2025), *"CINEMA: Coherent Multi-Subject Video Generation via MLLM-Based Guidance"*. [![arXiv](https://img.shields.io/badge/arXiv-2503.10391-b31b1b.svg)](https://arxiv.org/abs/2503.10391) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1273-L1281)
  - *Inputs:* 1–6 RGBA entity images, prompt | *Injection:* MLLM-guided conditioning
* **Concat-ID** (2025), *"Concat-ID: Towards Universal Identity-Preserving Video Synthesis"*. [![arXiv](https://img.shields.io/badge/arXiv-2503.14151-b31b1b.svg)](https://arxiv.org/abs/2503.14151) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3411-L3419)
  - *Inputs:* VAE-encoded face images, prompt | *Injection:* 3D self-attn. seq. concat.
* **SkyReels-A2** (2025), *"SkyReels-A2: Compose Anything in Video Diffusion Transformers"*. [![arXiv](https://img.shields.io/badge/arXiv-2504.02436-b31b1b.svg)](https://arxiv.org/abs/2504.02436) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L486-L494)
  - *Inputs:* Multi-element images, prompt | *Injection:* Joint image-text embed.
* **HunyuanCustom** (2025), *"HunyuanCustom: A Multimodal-Driven Architecture for Customized Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2505.04512-b31b1b.svg)](https://arxiv.org/abs/2505.04512) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L496-L504)
  - *Inputs:* Ref. images, audio, driving video, text | *Injection:* LLaVA + AudioNet + patch
* **MAGREF** (2025), *"MAGREF: Masked Guidance for Any-Reference Video Generation with Subject Disentanglement"*. [![arXiv](https://img.shields.io/badge/arXiv-2505.23742-b31b1b.svg)](https://arxiv.org/abs/2505.23742) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1263-L1271)
  - *Inputs:* Region-masked subject refs., prompt | *Injection:* Masked ch. concat.
* **TalkingMachines** (2025), *"TalkingMachines: Real-Time Audio-Driven FaceTime-Style Video via Autoregressive Diffusion Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2506.03099-b31b1b.svg)](https://arxiv.org/abs/2506.03099) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2010-L2018) · `Real-time`
  - *Inputs:* Portrait image, streaming speech audio | *Injection:* Local-window audio x-attn.
* **OmniHuman-1.5** (2025), *"OmniHuman-1.5: Instilling an Active Mind in Avatars via Cognitive Simulation"*. [![arXiv](https://img.shields.io/badge/arXiv-2508.19209-b31b1b.svg)](https://arxiv.org/abs/2508.19209) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L259-L267)
  - *Inputs:* Portrait, speech audio, MLLM plan | *Injection:* MMDiT audio/ref. branches
* **Kling-Avatar** (2025), *"Kling-Avatar: Grounding Multimodal Instructions for Cascaded Long-Duration Avatar Animation Synthesis"*. [![arXiv](https://img.shields.io/badge/arXiv-2509.09595-b31b1b.svg)](https://arxiv.org/abs/2509.09595) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L269-L277)
  - *Inputs:* Portrait, Whisper audio, blueprint | *Injection:* Audio x-attn. + blueprint
* **BindWeave** (2026), *"BindWeave: Subject-Consistent Video Generation via Cross-Modal Integration"*. [![arXiv](https://img.shields.io/badge/arXiv-2510.00438-b31b1b.svg)](https://arxiv.org/abs/2510.00438) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1283-L1291)
  - *Inputs:* Subject images, relational prompt | *Injection:* Qwen2.5-VL → DiT MLP
* **Kaleido** (2025), *"Kaleido: Open-Sourced Multi-Subject Reference Video Generation Model"*. [![arXiv](https://img.shields.io/badge/arXiv-2510.18573-b31b1b.svg)](https://arxiv.org/abs/2510.18573) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1293-L1301)
  - *Inputs:* Multiple subject images, prompt | *Injection:* Reference RoPE (R-RoPE)
* **Kling-Omni** (2025), *"Kling-Omni Technical Report"*. [![arXiv](https://img.shields.io/badge/arXiv-2512.16776-b31b1b.svg)](https://arxiv.org/abs/2512.16776) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L525-L533)
  - *Inputs:* Text, images, video references | *Injection:* Shifted-window asym. attn.
* **Custom Forcing** (2026), *"Custom Forcing: Training-Free Subject Customization for Autoregressive Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.02914-b31b1b.svg)](https://arxiv.org/abs/2610.02914) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1223-L1231) · `Real-time`
  - *Inputs:* 5 subject anchor images, prompt | *Injection:* Persistent KV + DVA/ACG

---

## 4. Streaming Distillation, Codecs & Serving Infrastructure

### 4.1 Causal Training & Few-Step Distillation

* **CausVid** (2025), *"From Slow Bidirectional to Fast Autoregressive Video Diffusion Models"* — bidirectional-to-causal AR distillation. [![arXiv](https://img.shields.io/badge/arXiv-2412.07772-b31b1b.svg)](https://arxiv.org/abs/2412.07772) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L779-L787)
* **Self Forcing** (2025), *"Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion"* — train-test rollout alignment via DMD. [![arXiv](https://img.shields.io/badge/arXiv-2506.08009-b31b1b.svg)](https://arxiv.org/abs/2506.08009) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L789-L797)
* **LongLive** (2025), *"LongLive: Real-time Interactive Long Video Generation"* — frame sink + short-window interactive streaming. [![arXiv](https://img.shields.io/badge/arXiv-2509.22622-b31b1b.svg)](https://arxiv.org/abs/2509.22622) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L818-L826)
* **Causal Forcing / CF++** (2026), *"Causal Forcing: Autoregressive Diffusion Distillation Done Right for High-Quality Real-Time Interactive Video Generation"* — clean-history causal distillation. [![arXiv](https://img.shields.io/badge/arXiv-2602.02214-b31b1b.svg)](https://arxiv.org/abs/2602.02214) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1443-L1451)
* **AnyFlow** (2026), *"AnyFlow: Any-Step Video Diffusion Model with On-Policy Flow Map Distillation"* — teacher-forced streaming flow matching. [![arXiv](https://img.shields.io/badge/arXiv-2605.13724-b31b1b.svg)](https://arxiv.org/abs/2605.13724) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1463-L1471)
* **AAPT / APT2** (2025), *"Autoregressive Adversarial Post-Training for Real-Time Interactive Video Generation"* — autoregressive adversarial post-training. [![arXiv](https://img.shields.io/badge/arXiv-2506.09350-b31b1b.svg)](https://arxiv.org/abs/2506.09350) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L799-L807)

### 4.2 Streaming Codecs, Pixel-Space Heads & Serving

* **TAEHV** (2025), *"TAEHV: Tiny Autoencoder for Hunyuan Video"* — tiny autoencoder for real-time Wan decoding. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://github.com/madebyollin/taehv) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2622-L2628)
* **DWD** (2026), *"Decoding Without a Decoder: Direct Pixel Prediction from Diffusion Transformers"* — decoding without a VAE decoder. [![arXiv](https://img.shields.io/badge/arXiv-2611.22287-b31b1b.svg)](https://arxiv.org/abs/2611.22287) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2638-L2646)
* **PixVid** (2026), *"Back to Pixels: Lifting Latent Video Diffusion into Pixel Space"* — lightweight pixel-space head replacing 3D VAE. [![arXiv](https://img.shields.io/badge/arXiv-2611.17336-b31b1b.svg)](https://arxiv.org/abs/2611.17336) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2648-L2656)
* **JVT** (2026), *"JVT: Just Video Transformer makes pixel-space video diffusion simple"* — native pixel-space video transformer with disparity. [![arXiv](https://img.shields.io/badge/arXiv-2611.18549-b31b1b.svg)](https://arxiv.org/abs/2611.18549) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2658-L2666)
* **FastFrames** (2026), *"FastFrames: Video Generation at Interactive Latency"* — 36 ms framewise AR generation. [![arXiv](https://img.shields.io/badge/arXiv-2611.23226-b31b1b.svg)](https://arxiv.org/abs/2611.23226) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2483-L2491)
* **StreamDiffusion** (2023), *"StreamDiffusion: A Pipeline-level Solution for Real-time Interactive Generation"* — stream-batch real-time diffusion pipeline. [![arXiv](https://img.shields.io/badge/arXiv-2312.12491-b31b1b.svg)](https://arxiv.org/abs/2312.12491) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2786-L2794)
* **StreamDiffusionV2** (2026), *"StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation"* — SLO-aware multi-GPU streaming orchestration. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://proceedings.mlsys.org/paper_files/paper/2026/hash/698cfaf72a208aef2e78bcac55b74328-Abstract-Conference.html) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2737-L2744)
* **PhysisServe** (2026), *"PhysisServe: Efficient Autoregressive Denoising Serving with Fine-Grained Stage-wise Pipelining"* — fine-grained step-block virtual-rank serving. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://physis-ai.com/blog/physisserve/en) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2796-L2802)
* **TurboDiffusion** (2025), *"TurboDiffusion: Accelerating Video Diffusion Models by 100-200 Times"* — SageAttention + W8A8 step distillation. [![arXiv](https://img.shields.io/badge/arXiv-2512.16093-b31b1b.svg)](https://arxiv.org/abs/2512.16093) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2766-L2774)

---

## 5. Evaluation Benchmarks

### 5.1 Stage 1: Specification Construction

* **3DCodeBench** (2026), *"3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code"*. [![arXiv](https://img.shields.io/badge/arXiv-2606.01057-b31b1b.svg)](https://arxiv.org/abs/2606.01057) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2834-L2842)
  - *Target: GT mesh, renders · 2 tracks · 212 cases*
* **Code4Scene** (2026), *"Code4Scene: Benchmarking Coding Agents for Constructing and Editing 3D Scenes"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.36777-b31b1b.svg)](https://arxiv.org/abs/2609.36777) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2844-L2852)
  - *Target: Checklist; GT · 2 tasks · 170 cases*
* **4DCodeBench** (2026), *"4DCodeBench: Benchmarking Agents on Inverse Graphics of Dynamic Scenes"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.03715-b31b1b.svg)](https://arxiv.org/abs/2610.03715) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2854-L2862)
  - *Target: Video; 4D GT · 2 sets · 200 cases*
* **BVB** (2026), *"BVB: Benchmarking Agentic Video Understanding via Programmatic Reconstruction in Blender"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.15478-b31b1b.svg)](https://arxiv.org/abs/2609.15478) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2864-L2872)
  - *Target: Video & QA · 1 task · 288 cases*
* **CodeCap-Bench** (2026), *"CodeCap-Bench: Can Code Serve as a Good Video Caption?"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.37341-b31b1b.svg)](https://arxiv.org/abs/2610.37341) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2874-L2882)
  - *Target: Video, focal pts. · 5 cat. · 323 cases*
* **CineRecon** (2026), *"CineRecon: Benchmarking Frontier Models for Agentic Cinematic Reconstruction"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.16577-b31b1b.svg)](https://arxiv.org/abs/2610.16577) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1523-L1531)
  - *Target: Video; checklists · 3 settings · 360 cases*
* **MAVEBench** (2026), *"MAVE: Reconstructing Editable 3D Blockouts from Film Shots"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.22464-b31b1b.svg)](https://arxiv.org/abs/2611.22464) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2029-L2037)
  - *Target: Cam., mask, depth · 3 axes · 50 cases*
* **VibePrevisBench** (2026), *"VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.15789-b31b1b.svg)](https://arxiv.org/abs/2611.15789) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1323-L1331)
  - *Target: Hidden facts · 4 briefs · 242 cases*

### 5.2 Stage 2: Specification Rendering

* **PROWBench** (2026), *"PROWBench: Do Video Models Render What the Program Specifies?"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.02205-b31b1b.svg)](https://arxiv.org/abs/2610.02205) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L140-L148)
  - *Target: Engine log · 5 subsets · 170 cases*
* **WorldDraft** (2026), *"WorldDraft: If Code Builds the World, Can Video Models Just Render It?"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.16217-b31b1b.svg)](https://arxiv.org/abs/2611.16217) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L150-L158)
  - *Target: Sim. state; prompt · 48 worlds · 432 cases*
* **ProxyGenBench** (2026), *"ProxyGenBench: Benchmarking Proxy-Guided Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.34457-b31b1b.svg)](https://arxiv.org/abs/2611.34457) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1721-L1729)
  - *Target: Checklists; inputs · 3 tasks · 312 cases*
* **RenderBench** (2026), *"RenderBench: Benchmarking Render-to-Real Video Transfer with Reconstructed Digital Twins"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.08684-b31b1b.svg)](https://arxiv.org/abs/2610.08684) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2884-L2892)
  - *Target: Real target video · 2 tracks · 12 cases*
* **ProxyBench** (2026), *"Proxy2World: Learning to Generate Worlds From Lightweight Proxies without Seeing Them"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.35023-b31b1b.svg)](https://arxiv.org/abs/2609.35023) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L907-L915)
  - *Target: Input path; proxy · – · 300 cases*
* **OmniVBench** (2026), *"OmniVBench: A Benchmark and Large-Scale Dataset for Omni Reference-to-Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.22069-b31b1b.svg)](https://arxiv.org/abs/2609.22069) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L339-L347)
  - *Target: Ref. checklists · 7 families · 813 cases*
* **PAI-Bench-C** (2026), *"PAI-Bench: A Comprehensive Benchmark For Physical AI"*. [![arXiv](https://img.shields.io/badge/arXiv-2512.01989-b31b1b.svg)](https://arxiv.org/abs/2512.01989) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2894-L2902)
  - *Target: Source controls · 5 controls · 600 cases*
* **WYD** (2026), *"What Are You Doing? A Closer Look at Controllable Human Video Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2503.04666-b31b1b.svg)](https://arxiv.org/abs/2503.04666) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2904-L2912)
  - *Target: Video, mask, pose · 9 cat. · 1,544 cases*

### 5.3 Stage 3: Final Video & Interactive World Models

* **VBench** (2024), *"VBench: Comprehensive Benchmark Suite for Video Generative Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2311.17982-b31b1b.svg)](https://arxiv.org/abs/2311.17982) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2914-L2922)
  - *Target: Prompt, labels · 16 dims · ~100 cases*
* **VBench-2.0** (2025), *"VBench-2.0: Advancing Video Generation Benchmark Suite for Intrinsic Faithfulness"*. [![arXiv](https://img.shields.io/badge/arXiv-2503.21755-b31b1b.svg)](https://arxiv.org/abs/2503.21755) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2924-L2932)
  - *Target: Expected outcomes · 18 dims · ~70 cases*
* **WorldScore** (2025), *"WorldScore: A Unified Evaluation Benchmark for World Generation"*. [![arXiv](https://img.shields.io/badge/arXiv-2504.00983-b31b1b.svg)](https://arxiv.org/abs/2504.00983) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2934-L2942)
  - *Target: Path, objects · 2 types · 3,000 cases*
* **Orbia** (2026), *"Orbia: Do Generated Videos Form a Consistent 3D World?"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.20693-b31b1b.svg)](https://arxiv.org/abs/2610.20693) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2944-L2952)
  - *Target: RGB-D; 1st visit · 2 lengths · 720 cases*
* **StrideWorld** (2026), *"StrideWorld: Benchmarking Scene Rigidity and Action Consistency in Interactive Video World Model"*. [![arXiv](https://img.shields.io/badge/arXiv-2611.24408-b31b1b.svg)](https://arxiv.org/abs/2611.24408) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1513-L1521)
  - *Target: GT depth; stride · 6 actions · 140 cases*
* **GAUGE** (2026), *"GAUGE: A Measurement-Grounded Benchmark for Physical Fidelity in Simulation Engines and Video World Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.05948-b31b1b.svg)](https://arxiv.org/abs/2608.05948) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2954-L2962)
  - *Target: Real trajectories · 5 tasks · 9 cases*
* **RigidBench** (2026), *"RigidBench: Evaluating Rigid-Body Physics in Video Generation Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.15555-b31b1b.svg)](https://arxiv.org/abs/2608.15555) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2964-L2972)
  - *Target: Sim. rollout · 5 tasks · 100 cases*
* **WMEval** (2026), *"WMEval: Evaluating Interactive World Models Grounded on Physical Simulations"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.33894-b31b1b.svg)](https://arxiv.org/abs/2610.33894) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L160-L168)
  - *Target: Unity rollout, logs · 6 dims · 9 cases*
* **StreamEval** (2026), *"StreamEval: Evaluating Interactive Streaming Video Generation Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2610.28402-b31b1b.svg)](https://arxiv.org/abs/2610.28402) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L170-L178)
  - *Target: Checkpoint oracles · 5 tasks · 300 cases*
* **WBench** (2026), *"WBench: A Comprehensive Multi-turn Benchmark for Interactive Video World Model Evaluation"*. [![arXiv](https://img.shields.io/badge/arXiv-2605.25874-b31b1b.svg)](https://arxiv.org/abs/2605.25874) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2974-L2982)
  - *Target: Path; 1st frame · 4 types · 289 cases*
* **WorldMark** (2026), *"WorldMark: A Unified Benchmark Suite for Interactive Video World Models"*. [![arXiv](https://img.shields.io/badge/arXiv-2604.21686-b31b1b.svg)](https://arxiv.org/abs/2604.21686) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2984-L2992)
  - *Target: Flow; past frames · 2 views · 500 cases*
* **PlayWorld** (2026), *"PlayWorld: Benchmarking World Models with Agent Players over Long-Horizon Objectives"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.13552-b31b1b.svg)](https://arxiv.org/abs/2608.13552) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L2994-L3002)
  - *Target: Yes/no rubric · – · 171 cases*
* **StateBench** (2026), *"Do Video Generators Track the World Across Segments? A Benchmark and Method for World-State Reasoning in Video Continuation"*. [![arXiv](https://img.shields.io/badge/arXiv-2609.03673-b31b1b.svg)](https://arxiv.org/abs/2609.03673) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3004-L3012)
  - *Target: Annotated state · 3 types · 200 cases*
* **Visual Shell Game** (2026), *"Can Video World Models Track Unobserved World States?"*. [![arXiv](https://img.shields.io/badge/arXiv-2608.30692-b31b1b.svg)](https://arxiv.org/abs/2608.30692) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3014-L3022)
  - *Target: Simulated ball · – · 64 cases*

---

## 6. Contrasting Paradigms

### 6.1 Implicit End-to-End Video World Models

* **Genie 3** (2025), *"Genie 3: A New Frontier for World Models"* — 24 FPS 720p interactive implicit world model. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L809-L816)
* **Genie 4** (2026), *"Genie 4: A New Generation of World Simulation"* — native audio/dialogue + Gemini guiding agent. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1065-L1072)
* **Cosmos 3** (2026), *"Cosmos 3: Omnimodal World Models for Physical AI"* — unified VLM, video generator, and world simulator. [![arXiv](https://img.shields.io/badge/arXiv-2606.02800-b31b1b.svg)](https://arxiv.org/abs/2606.02800) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L867-L875)
* **HY-WorldPlay** (2025), *"WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling"* — interactive action-conditioned world model. [![arXiv](https://img.shields.io/badge/arXiv-2512.14614-b31b1b.svg)](https://arxiv.org/abs/2512.14614) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L828-L836)
* **LingBot-World 2.0** (2026), *"Infinite Worlds with Versatile Interactions"* — long-horizon interactive world simulation. [![arXiv](https://img.shields.io/badge/arXiv-2607.07534-b31b1b.svg)](https://arxiv.org/abs/2607.07534) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1433-L1441)
* **SolarWM** (2026), *"SolarWM: Open Data and Scalable Training for Long-Horizon Video World Models"* — causal interactive world model. [![arXiv](https://img.shields.io/badge/arXiv-2609.02886-b31b1b.svg)](https://arxiv.org/abs/2609.02886) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1045-L1053)
* **Alaya-EVOKE** (2026), *"Alaya-EVOKE: From Linear-Scaling Supervision to Endless World"* — implicit interactive video world model. [![arXiv](https://img.shields.io/badge/arXiv-2608.13546-b31b1b.svg)](https://arxiv.org/abs/2608.13546) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1015-L1023)
* **EchoWM** (2026), *"EchoWM: Open and Enterable Omnimodal World Models"* — implicit interactive video world model. [![arXiv](https://img.shields.io/badge/arXiv-2608.23189-b31b1b.svg)](https://arxiv.org/abs/2608.23189) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1025-L1033)
* **Matrix-Game 3.5** (2026), *"Matrix-Game 3.5: Enhancing Real-Time Streaming Interactive World Models with Patch Memory"* — implicit interactive game world model. [![arXiv](https://img.shields.io/badge/arXiv-2608.29910-b31b1b.svg)](https://arxiv.org/abs/2608.29910) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1035-L1043)
* **Hy-Nomas** (2026), *"Hy-Nomas: Towards Free-form Interactive World Generation"* — implicit interactive video world model. [![arXiv](https://img.shields.io/badge/arXiv-2610.36729-b31b1b.svg)](https://arxiv.org/abs/2610.36729) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1055-L1063)

### 6.2 Code-Native Video & Procedural 3D Worlds

* **Code2Video** (2025), *"Code2Video: A Code-centric Paradigm for Educational Video Generation"* — executable code-centric educational video. [![arXiv](https://img.shields.io/badge/arXiv-2510.01174-b31b1b.svg)](https://arxiv.org/abs/2510.01174) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1333-L1341)
* **Paper2Video** (2025), *"Paper2Video: Automatic Video Generation from Scientific Papers"* — programmatic scientific presentation video. [![arXiv](https://img.shields.io/badge/arXiv-2510.05096-b31b1b.svg)](https://arxiv.org/abs/2510.05096) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1343-L1351)
* **VCode** (2025), *"VCode: a Multimodal Coding Benchmark with SVG as Symbolic Visual Representation"* — SVG symbolic visual coding benchmark. [![arXiv](https://img.shields.io/badge/arXiv-2511.02778-b31b1b.svg)](https://arxiv.org/abs/2511.02778) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1353-L1361)
* **MeshAxiom** (2026), *"MeshAxiom: An Agent-Native 3D Foundation Stack for Programmable Worlds"* — agent-native editable low-poly 3D asset stack. [![arXiv](https://img.shields.io/badge/arXiv-2611.36484-b31b1b.svg)](https://arxiv.org/abs/2611.36484) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1393-L1401)
* **Claude Fable 5.2** (2026), *"Introducing Claude Fable 5.2 and Claude Mythos 5.2"* — procedural WebGL2/WebGPU 3D scenes & tool-use robotics. [![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](https://www.anthropic.com/claude-fable-and-mythos-5-2) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3344-L3351)
* **PhysLoop** (2026), *"PhysLoop: Harnessing LLMs' Physics Awareness for Self-Improving Video Generation Models"* — simulation-only vs. video-refined photorealism. [![arXiv](https://img.shields.io/badge/arXiv-2611.16748-b31b1b.svg)](https://arxiv.org/abs/2611.16748) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L3265-L3273)

---

## 7. Related Surveys & Roadmaps

* **Video Generation Meets Agent Harness** (2026), *"Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement"* — agent runtime & explicit world state (§4.3). [![arXiv](https://img.shields.io/badge/arXiv-2610.40191-b31b1b.svg)](https://arxiv.org/abs/2610.40191) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L219-L227)
* **Agentic Visual Generation** (2026), *"Agentic Visual Generation: From Generative Models to Agentic Control"* — upstream controller autonomy (L0–L4). [![arXiv](https://img.shields.io/badge/arXiv-2609.06758-b31b1b.svg)](https://arxiv.org/abs/2609.06758) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L229-L237)
* **Interactive Video World Modeling** (2026), *"Towards Interactive Video World Modeling: Frontiers, Challenges, Benchmarks, and Future Trends"* — frontiers, challenges, and WM benchmarks. [![arXiv](https://img.shields.io/badge/arXiv-2606.01164-b31b1b.svg)](https://arxiv.org/abs/2606.01164) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1631-L1639)
* **Reading, Writing, Sharing, and Interacting** (2026), *"Reading, Writing, Sharing, and Interacting with the World through Video"* — world-centric video foundation models. [![arXiv](https://img.shields.io/badge/arXiv-2610.31668-b31b1b.svg)](https://arxiv.org/abs/2610.31668) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1551-L1559)
* **Visual World Simulation Roadmap** (2025), *"Simulating the Visual World with Artificial Intelligence: A Roadmap"* — end-to-end implicit video world models. [![arXiv](https://img.shields.io/badge/arXiv-2511.08585-b31b1b.svg)](https://arxiv.org/abs/2511.08585) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1561-L1569)
* **World Action Models Survey** (2026), *"World Action Models: A Survey"* — embodied predictive-action world models. [![arXiv](https://img.shields.io/badge/arXiv-2606.20781-b31b1b.svg)](https://arxiv.org/abs/2606.20781) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1571-L1579)
* **Controllable Video Generation Survey** (2025), *"Controllable Video Generation: A Survey"* — conditioning modalities taxonomy. [![arXiv](https://img.shields.io/badge/arXiv-2507.16869-b31b1b.svg)](https://arxiv.org/abs/2507.16869) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1681-L1689)
* **3D and 4D World Modeling** (2025), *"3D and 4D World Modeling: A Survey"* — native 3D/4D world representations. [![arXiv](https://img.shields.io/badge/arXiv-2509.07996-b31b1b.svg)](https://arxiv.org/abs/2509.07996) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L1711-L1719)

---

## 8. Citation

If you find this repository or survey useful, please consider citing:

```bibtex
@article{li2026generativerenderers,
  title   = {Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond},
  author  = {Li, Xinye and Zhang, Liuzhou and Sun, Te and Luo, Shipeng and Lin, Lingshuai
             and Jin, Yijie and Lang, Zirui and Fang, Guian and Hong, Haoqin and Liu, Xuyang
             and Tian, Yuxuan and Feng, Chaoran and Su, Yue and Du, Enjun and Huang, Shihong
             and Chen, Yuzhe and Chen, Jiarui and Fang, Jiaxin and Cheng, Kexu and Wang, Hanqing
             and Wu, Xiangnan and Wu, Jingwen and Chen, Haojing and Huang, Ye and Zhang, Zhenhao
             and Li, Siyuan and Wu, Dengpeng and Chen, Haodong and Lan, Disen and Wang, Yuanlei
             and Zhang, Tinghe and Xie, Wulin and Wu, Shu and Huang, Yan and Ma, Yanbiao
             and Zhang, Shaofeng and Gu, Yuchao and Lin, Kevin Qinghong and Ding, Fangqiang
             and Zhang, Linfeng and Lam, Wai},
  journal = {arXiv preprint},
  year    = {2026}
}
```
