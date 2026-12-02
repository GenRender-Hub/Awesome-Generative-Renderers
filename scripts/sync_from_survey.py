#!/usr/bin/env python3
"""Sync structured catalog (docs/data/catalog.json), downloadable docs/references.bib,
machine-readable CSVs (data/systems.csv, data/benchmarks.csv), root citation.bib,
visual assets, and an authentic Awesome-style README.md directly from GenRender-Survey's
verified LaTeX sources."""
from __future__ import annotations

import csv
import json
import re
import shutil
import subprocess
from pathlib import Path
from PIL import Image

SURVEY_DIR = Path("/data/workspace/project/GenRender-Survey")
HUB_DIR = Path(__file__).resolve().parents[1]


SURVEY_BIBTEX = """@article{li2026generativerenderers,
  title   = {Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond},
  author  = {Li, Xinye and Zhang, Liuzhou and Sun, Te and Luo, Shipeng and Lin, Lingshuai
             and Jin, Yijie and Lang, Zirui and Fang, Guian and Hong, Haoqin and Liu, Xuyang
             and Tian, Yuxuan and Feng, Chaoran and Su, Yue and Du, Enjun and Huang, Shihong
             and Chen, Yuzhe and Chen, Jiarui and Fang, Jiaxin and Cheng, Kexu and Wang, Hanqing
             and Wu, Xiangnan and Wu, Jingwen and Chen, Haojing and Huang, Ye and Zhang, Zhenhao
             and Li, Siyuan and Wu, Dengpeng and Chen, Haodong and Lan, Disen and Wang, Yuanlei
             and Zhang, Tinghe and Xie, Wulin and Wu, Shu and Huang, Yan and Ma, Yanbiao
             and Zhang, Shaofeng and Gu, Yuchao and Lin, Kevin Qinghong and Deng, Zhijie
             and Ding, Fangqiang and Zhang, Linfeng and Lam, Wai},
  journal       = {arXiv preprint arXiv:2612.02428},
  year          = {2026},
  eprint        = {2612.02428},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2612.02428}
}"""


def clean_tex(s: str) -> str:
    s = re.sub(r"\\citep?\{[^}]*\}", "", s)
    s = re.sub(r"\\textcolor\{[^}]*\}\{([^}]*)\}", r"\1", s)
    s = re.sub(r"\\(?:tiny|scriptsize|footnotesize|textbf|emph|textit)\b", "", s)
    s = s.replace(r"\grmark", "Yes").replace(r"\grcross", "No").replace(r"\grnr", "NR")
    s = s.replace(r"\gropen", "–").replace(r"\gropt", "Partial")
    s = s.replace(r"\&", "&").replace(r"\%", "%").replace(r"\#", "#").replace(r"\$", "$")
    s = s.replace(r"\!", "").replace(r"\,", " ").replace("~", " ").replace(r"\ ", " ")
    s = s.replace(r"\approx", "≈").replace(r"\sim", "~").replace(r"\times", "×")
    s = s.replace(r"\rightarrow", "→").replace(r"\le", "≤").replace(r"\ge", "≥").replace(r"\pm", "±")
    s = s.replace("--", "–").replace("$", "")
    s = re.sub(r"\\[\"'`^~]\{?([A-Za-z])\}?", r"\1", s)
    s = re.sub(r"[{}]", "", s)
    s = re.sub(r"\s+([,.;:)])", r"\1", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def parse_bib(paths: list[Path]) -> dict[str, dict]:
    bib_map: dict[str, dict] = {}
    for p in paths:
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8")
        for m in re.finditer(r"(@\w+\{([^,\s]+),(.*?)\n\})", text, re.S):
            raw, key, body = m.group(1), m.group(2).strip(), m.group(3)

            def field(name: str) -> str:
                fm = re.search(rf"\b{name}\s*=\s*\{{(.*?)\}}(?:,|\s*$)", body, re.S | re.I)
                if not fm:
                    fm = re.search(rf'\b{name}\s*=\s*"(.*?)"', body, re.S | re.I)
                return clean_tex(fm.group(1)) if fm else ""

            url = field("url")
            eprint = field("eprint")
            if not url and eprint:
                url = f"https://arxiv.org/abs/{eprint}"
            bib_map[key] = {
                "key": key,
                "title": field("title"),
                "authors": field("author"),
                "year": field("year"),
                "venue": field("booktitle") or field("journal") or ("arXiv" if eprint else ""),
                "eprint": eprint,
                "url": url,
                "bibtex": raw.strip(),
            }
    return bib_map


def get_cited_keys(bbl_path: Path) -> list[str]:
    if not bbl_path.exists():
        return []
    text = bbl_path.read_text(encoding="utf-8", errors="ignore")
    return re.findall(r"\\bibitem(?:\[[^\]]*\])?\{([^}]+)\}", text)


def classify_injection(inj: str) -> str:
    low = inj.lower()
    if any(k in low for k in ["h3", "ref.", "ref2va", "in-context", "seq.", "token concat", "ic-lora"]):
        return "In-Context / Ref Seq"
    if any(k in low for k in ["concat", "fusion", "additive", "latent"]):
        return "Input / Feature Fusion"
    if any(k in low for k in ["branch", "controlnet", "adapter", "vace", "lora"]):
        return "Control Branch / Adapter"
    if any(k in low for k in ["x-attn", "cross-attn", "attention"]):
        return "Cross-Attention"
    return "Other / Undisclosed"


def parse_master_table(tex_path: Path, bib: dict[str, dict], matrix_rows: dict[str, dict]) -> list[dict]:
    systems: list[dict] = []
    tier = "T3a"
    for line in tex_path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith(r"\cmpgroup"):
            if "Tier 3a" in s:
                tier = "T3a"
            elif "Tier 3b" in s:
                tier = "T3b"
            elif "Tiers 1" in s or "Tier 1" in s or "Tier~1" in s:
                tier = "T1-2"
            continue
        if r"\citep{" not in s or "&" not in s:
            continue
        s_clean = re.sub(r"\\\\\s*$", "", s)
        cols = [c.strip() for c in re.split(r"(?<!\\)&", s_clean)]
        if len(cols) < 7:
            continue
        km = re.search(r"\\citep\{([^}]+)\}", cols[0])
        key = km.group(1).split(",")[0].strip() if km else ""
        name = clean_tex(cols[0])
        binfo = bib.get(key, {})
        mrow = matrix_rows.get(name.lower(), {})
        rt_raw = cols[6]
        is_rt = r"\grmark" in rt_raw
        rt_note = clean_tex(rt_raw)
        systems.append({
            "kind": "system",
            "name": name,
            "tier": tier,
            "key": key,
            "title": binfo.get("title", name),
            "authors": binfo.get("authors", ""),
            "year": binfo.get("year", ""),
            "date": mrow.get("date", binfo.get("year", "")),
            "url": binfo.get("url", mrow.get("paper_url", "")),
            "eprint": binfo.get("eprint", ""),
            "project_url": mrow.get("project_url", ""),
            "backbone": mrow.get("backbone", ""),
            "upstream": clean_tex(cols[1]),
            "inputs": clean_tex(cols[2]),
            "state_owner": clean_tex(cols[3]),
            "injection": clean_tex(cols[4]),
            "injection_family": classify_injection(clean_tex(cols[4])),
            "training_data": clean_tex(cols[5]),
            "realtime": is_rt,
            "realtime_note": rt_note,
            "bibtex": binfo.get("bibtex", ""),
        })
    return systems


def parse_benchmarks(tex_path: Path, bib: dict[str, dict]) -> list[dict]:
    benches: list[dict] = []
    stage = "Stage 1: Specification Construction"
    for line in tex_path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith(r"\cmpgroup"):
            if "Stage 1" in s:
                stage = "Stage 1: Specification Construction"
            elif "Stage 2" in s:
                stage = "Stage 2: Rendering"
            elif "Stage 3" in s:
                stage = "Stage 3: Final Video / System"
            continue
        m = re.match(r"\\cmpmethod\{([^}]+)\}\{([^}]+)\}", s)
        if not m:
            continue
        name = clean_tex(m.group(1))
        key = m.group(2).split(",")[0].strip()
        cols = [c.strip() for c in re.split(r"(?<!\\)&", re.sub(r"\\\\\s*$", "", s))]
        binfo = bib.get(key, {})
        benches.append({
            "kind": "benchmark",
            "name": name,
            "tier": "Benchmark",
            "stage": stage,
            "key": key,
            "title": binfo.get("title", name),
            "authors": binfo.get("authors", ""),
            "year": binfo.get("year", ""),
            "url": binfo.get("url", ""),
            "eprint": binfo.get("eprint", ""),
            "output_type": clean_tex(cols[2]) if len(cols) > 2 else "",
            "reference": clean_tex(cols[3]) if len(cols) > 3 else "",
            "breakdown": clean_tex(cols[4]) if len(cols) > 4 else "",
            "cases": clean_tex(cols[5]) if len(cols) > 5 else "",
            "bibtex": binfo.get("bibtex", ""),
        })
    return benches


def build_library(cited_keys: list[str], bib: dict[str, dict], systems: list[dict], benches: list[dict]) -> list[dict]:
    sys_by_key = {x["key"]: x for x in systems if x["key"]}
    bench_by_key = {x["key"]: x for x in benches if x["key"]}

    papers: list[dict] = []
    seen: set[str] = set()
    for key in cited_keys:
        if key in seen or key not in bib:
            continue
        seen.add(key)
        b = bib[key]
        sx = sys_by_key.get(key)
        bx = bench_by_key.get(key)
        if sx:
            track = sx["tier"]
            badge = sx["name"]
            summary = f"{sx['upstream']} · {sx['inputs']} · {sx['injection']}"
            is_rt = sx["realtime"]
            rt_note = sx["realtime_note"]
        elif bx:
            track = "Benchmark"
            badge = bx["name"]
            summary = f"{bx['stage']} · {bx['reference']} · {bx['breakdown']}"
            is_rt = False
            rt_note = ""
        else:
            tlow = (b["title"] + " " + b["key"]).lower()
            if any(w in tlow for w in ["bench", "eval", "metric", "vbench", "score", "probe"]):
                track = "Benchmark"
            elif any(w in tlow for w in ["distill", "caus", "forcing", "stream", "real-time", "realtime", "kv", "cache", "vae", "codec", "flow", "attention", "serve"]):
                track = "Systems & Training"
            elif any(w in tlow for w in ["world model", "genie", "oasis", "gamengen", "lingbot", "matrix-game", "worldplay", "cosmos", "survey", "harness"]):
                track = "World Models & Surveys"
            else:
                track = "Foundations & Context"
            badge = ""
            summary = b["venue"]
            is_rt = False
            rt_note = ""

        papers.append({
            "key": key,
            "name": badge,
            "title": b["title"] or key,
            "authors": b["authors"],
            "year": b["year"],
            "venue": b["venue"],
            "eprint": b["eprint"],
            "url": b["url"],
            "track": track,
            "summary": summary,
            "realtime": is_rt,
            "realtime_note": rt_note,
            "bibtex": b["bibtex"],
        })
    return papers


def sync_assets() -> None:
    assets_dir = HUB_DIR / "docs/assets"
    lockups_dir = assets_dir / "lockups"
    assets_dir.mkdir(parents=True, exist_ok=True)
    lockups_dir.mkdir(parents=True, exist_ok=True)

    logo_pdf = SURVEY_DIR / "brand/VideoRender_logo.pdf"
    if logo_pdf.exists():
        tmp_logo = Path("/tmp/hub_logo_render")
        subprocess.run(
            ["pdftocairo", "-png", "-transp", "-r", "300", "-singlefile", str(logo_pdf), str(tmp_logo)],
            check=True,
        )
        logo_im = Image.open(f"{tmp_logo}.png").convert("RGBA")
        bbox = logo_im.getchannel("A").getbbox()
        if bbox:
            pad = 4
            logo_im = logo_im.crop((
                max(0, bbox[0] - pad),
                max(0, bbox[1] - pad),
                min(logo_im.width, bbox[2] + pad),
                min(logo_im.height, bbox[3] + pad),
            ))
        logo_im.thumbnail((1200, 300), Image.Resampling.LANCZOS)
        logo_im.save(assets_dir / "logo.png", optimize=True)
        icon_w = int(logo_im.width * 0.42)
        icon_crop = logo_im.crop((0, 0, icon_w, logo_im.height))
        ib = icon_crop.getchannel("A").getbbox()
        if ib:
            icon_crop = icon_crop.crop(ib)
        side = max(icon_crop.width, icon_crop.height) + 12
        sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        sq.paste(icon_crop, ((side - icon_crop.width) // 2, (side - icon_crop.height) // 2), icon_crop)
        sq.thumbnail((128, 128), Image.Resampling.LANCZOS)
        sq.save(assets_dir / "favicon.png", optimize=True)

    t_im = Image.open(SURVEY_DIR / "figures/generated/genrender_teaser_v19_transparent.png").convert("RGBA")
    t_im.thumbnail((1800, 900), Image.Resampling.LANCZOS)
    t_im.save(assets_dir / "teaser.png", optimize=True)

    ladder_pdf = SURVEY_DIR / "figures/generated/ch02_fig04_ladder.pdf"
    if ladder_pdf.exists():
        tmp_prefix = Path("/tmp/hub_ladder_render")
        subprocess.run(
            ["pdftoppm", "-png", "-r", "120", "-singlefile", str(ladder_pdf), str(tmp_prefix)],
            check=True,
        )
        l_im = Image.open(f"{tmp_prefix}.png").convert("RGB")
        l_im.thumbnail((1600, 900), Image.Resampling.LANCZOS)
        l_im.save(assets_dir / "ladder.png", optimize=True)

    for fp in sorted((SURVEY_DIR / "figures/logos/lockups").glob("*.png")):
        shutil.copy2(fp, lockups_dir / fp.name)


def export_csvs(systems: list[dict], benches: list[dict]) -> None:
    data_dir = HUB_DIR / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    with (data_dir / "systems.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["name", "tier", "year", "url", "settled_upstream", "renderer_inputs", "state_owner", "injection", "injection_family", "training_data", "realtime", "realtime_note"])
        for x in systems:
            w.writerow([x["name"], x["tier"], x["year"], x["url"], x["upstream"], x["inputs"], x["state_owner"], x["injection"], x["injection_family"], x["training_data"], x["realtime"], x["realtime_note"]])
    with (data_dir / "benchmarks.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["name", "stage", "year", "url", "output_type", "target", "breakdown", "cases"])
        for b in benches:
            w.writerow([b["name"], b["stage"], b["year"], b["url"], b["output_type"], b["reference"], b["breakdown"], b["cases"]])


def write_references_bib(papers: list[dict]) -> dict[str, tuple[int, int]]:
    """Write docs/references.bib and return exact (start_line, end_line) per citation key."""
    out_lines: list[str] = []
    line_map: dict[str, tuple[int, int]] = {}
    for p in papers:
        raw = p.get("bibtex", "").strip()
        if not raw:
            continue
        start = len(out_lines) + 1
        chunk = raw.splitlines()
        out_lines.extend(chunk)
        end = len(out_lines)
        line_map[p["key"]] = (start, end)
        out_lines.append("")
    (HUB_DIR / "docs/references.bib").write_text("\n".join(out_lines), encoding="utf-8")
    return line_map


def fmt_badges(
    key: str,
    eprint: str,
    url: str,
    bib_lines: dict[str, tuple[int, int]],
    paper_links: dict[str, dict],
) -> str:
    parts: list[str] = []
    extra = paper_links.get(key, {})
    web_u = extra.get("website", "")
    code_u = extra.get("code", "")

    if eprint:
        ep_esc = eprint.replace("-", "--")
        parts.append(f"[![arXiv](https://img.shields.io/badge/arXiv-{ep_esc}-b31b1b.svg)](https://arxiv.org/abs/{eprint})")
    elif url:
        if "github.com/" in url and ".github.io" not in url and not code_u:
            code_u = url
        elif not web_u:
            parts.append(f"[![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)]({url})")
    if web_u:
        parts.append(f"[![Website](https://img.shields.io/badge/Website-Link-1E5246.svg)]({web_u})")
    if code_u:
        parts.append(f"[![Code](https://img.shields.io/badge/Code-GitHub-2ea44f.svg)]({code_u})")
    if key in bib_lines:
        s, e = bib_lines[key]
        parts.append(f"[![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](docs/references.bib#L{s}-L{e})")
    return " ".join(parts)


def bullet_sys(x: dict, bib_lines: dict[str, tuple[int, int]], paper_links: dict[str, dict]) -> str:
    title = x.get("title") or x["name"]
    yr = f" ({x['year']})" if x.get("year") else ""
    badges = fmt_badges(x["key"], x.get("eprint", ""), x.get("url", ""), bib_lines, paper_links)
    return f"* **{x['name']}**{yr}, *\"{title}\"*. {badges}"


def bullet_bench(b: dict, bib_lines: dict[str, tuple[int, int]], paper_links: dict[str, dict]) -> str:
    title = b.get("title") or b["name"]
    yr = f" ({b['year']})" if b.get("year") else ""
    badges = fmt_badges(b["key"], b.get("eprint", ""), b.get("url", ""), bib_lines, paper_links)
    return f"* **{b['name']}**{yr}, *\"{title}\"*. {badges}"


def bullet_key(
    label: str,
    key: str,
    bib: dict[str, dict],
    bib_lines: dict[str, tuple[int, int]],
    paper_links: dict[str, dict],
) -> str:
    b = bib.get(key)
    if not b:
        return ""
    yr = f" ({b['year']})" if b.get("year") else ""
    badges = fmt_badges(key, b.get("eprint", ""), b.get("url", ""), bib_lines, paper_links)
    title = b["title"] or label
    return f"* **{label}**{yr}, *\"{title}\"*. {badges}"


def render_readme(
    systems: list[dict],
    benches: list[dict],
    cited_count: int,
    bib: dict[str, dict],
    bib_lines: dict[str, tuple[int, int]],
    paper_links: dict[str, dict],
) -> str:
    sys_by_key = {x["key"]: x for x in systems}
    t3b = [x for x in systems if x["tier"] == "T3b"]
    t3a = [x for x in systems if x["tier"] == "T3a"]
    t12 = [x for x in systems if x["tier"] == "T1-2"]

    # Thematic groupings of T3b (27) and T3a (27) — every system appears exactly once
    t3b_engines = [
        "zhang2026matrixgame4", "huang2026edenlive", "shin2026m2r", "lin2026memorenderer",
        "he2026gamewm", "wang2026cwm2", "wang2026contextrenderer", "lu2026streamrender",
        "lin2026alayaflash", "zhan2026magpie", "li2026fightwm", "liu2026realwonder",
        "beisswenger2025framediffuser",
    ]
    t3b_agents = [
        "wu2026wizard", "chi2026agentgarten", "wu2026boxworld", "huang2026pwm",
        "fang2026coder", "liu2026mallea", "chan2026statefulharness", "liao2026streamingcwm",
        "mao2026lynnreal",
    ]
    t3b_3d = [
        "yu2026gsexplorer", "zhang2026uniworld", "zhang2026playgen2",
        "lee2026dexplicit", "ma2026closingloop",
    ]
    # Catch any extra T3b not yet bucketed
    t3b_seen = set(t3b_engines + t3b_agents + t3b_3d)
    t3b_extra = [x["key"] for x in t3b if x["key"] not in t3b_seen]
    t3b_engines.extend(t3b_extra)

    t3a_code = [
        "chen2026cwm", "cvm2026codevideomodel", "wang2026videocoder", "fang2026solarrenderer",
        "liu2026anygamerenderer", "li2026cocodeworld", "tian2026eideticcwm", "li2026videococo",
    ]
    t3a_gbuffer = [
        "liang2025diffusionrenderer", "gu2025das", "chen2026dar", "zeng2026rgbxnext",
        "huang2025x2video", "huang2026gwr", "lu2026neuralsrender", "guo2026lightcrafter",
        "zheng2026versecrafter", "zhang2026gencine",
    ]
    t3a_sim = [
        "nvidia2025cosmostransfer1", "lin2025controlhair", "gomeznogales2026c2r",
        "cohenbar2026realmaster", "zhao2026drivectrl", "zhou2026proxyup",
        "huang2026worldweave", "xu2026proxy2world", "azer2026bodybridge",
    ]
    t3a_seen = set(t3a_code + t3a_gbuffer + t3a_sim)
    t3a_extra = [x["key"] for x in t3a if x["key"] not in t3a_seen]
    t3a_sim.extend(t3a_extra)

    def render_sys_group(keys: list[str]) -> list[str]:
        return [bullet_sys(sys_by_key[k], bib_lines, paper_links) for k in keys if k in sys_by_key]

    b_s1 = [b for b in benches if "Stage 1" in b["stage"]]
    b_s2 = [b for b in benches if "Stage 2" in b["stage"]]
    b_s3 = [b for b in benches if "Stage 3" in b["stage"]]

    commercial_items = [
        ("Seedance 2.5", "bytedance2026seedance25", "native clay render + multimodal references"),
        ("Kling 4.0", "kling2026kling4", "white-box video as spatial/motion reference"),
        ("MiniMax-H3", "minimax2026h3", "33B Ref2VA backbone powering 14 surveyed Tier-3 renderers"),
        ("NVIDIA DLSS 5", "nvidia2026dlss5", "real-time neural rendering layer over rasterized game frames"),
        ("Veo 3.1", "google2026veoreference", "multi-reference image conditioning"),
        ("VACE", "jiang2025vace", "unified video condition unit for reference & structural masks"),
    ]

    streaming_distill = [
        ("CausVid", "yin2025causvid", "bidirectional-to-causal AR distillation"),
        ("Self Forcing", "huang2025selfforcing", "train-test rollout alignment via DMD"),
        ("LongLive", "yang2025longlive", "frame sink + short-window interactive streaming"),
        ("Causal Forcing / CF++", "zhu2026causalforcing", "clean-history causal distillation"),
        ("Resampling Forcing", "guoyww2025resamplingforcing" if "guoyww2025resamplingforcing" in bib else "guo2025resamplingforcing", "self-resampling AR training"),
        ("AnyFlow", "gu2026anyflow", "teacher-forced streaming flow matching"),
        ("AAPT / APT2", "lin2025aapt", "autoregressive adversarial post-training"),
    ]

    codecs_serving = [
        ("TAEHV", "bohan2025taehv", "tiny autoencoder for real-time Wan decoding"),
        ("DWD", "chen2026dwd", "decoding without a VAE decoder"),
        ("PixVid", "song2026pixvid", "lightweight pixel-space head replacing 3D VAE"),
        ("JVT", "zhou2026jvt", "native pixel-space video transformer with disparity"),
        ("FastFrames", "chou2026fastframes", "36 ms framewise AR generation"),
        ("StreamDiffusion", "kodaira2023streamdiffusion", "stream-batch real-time diffusion pipeline"),
        ("StreamDiffusionV2", "feng2026streamdiffusionv2", "SLO-aware multi-GPU streaming orchestration"),
        ("PhysisServe", "physis2026physisserve", "fine-grained step-block virtual-rank serving"),
        ("TurboDiffusion", "zhang2025turbodiffusion" if "zhang2025turbodiffusion" in bib else "turbo2025", "SageAttention + W8A8 step distillation"),
    ]

    implicit_wms = [
        ("Genie 3", "deepmind2025genie3", "24 FPS 720p interactive implicit world model"),
        ("Genie 4", "deepmind2026genie4", "native audio/dialogue + Gemini guiding agent"),
        ("Cosmos 3", "nvidia2026cosmos3", "unified VLM, video generator, and world simulator"),
        ("HY-WorldPlay", "sun2025worldplay", "interactive action-conditioned world model"),
        ("LingBot-World 2.0", "gao2026lingbot2", "long-horizon interactive world simulation"),
        ("SolarWM", "huang2026solarwm", "causal interactive world model"),
        ("Alaya-EVOKE", "yin2026evoke", "implicit interactive video world model"),
        ("EchoWM", "zhang2026echowm", "implicit interactive video world model"),
        ("Matrix-Game 3.5", "qian2026matrixgame35", "implicit interactive game world model"),
        ("Hy-Nomas", "chen2026hynomas", "implicit interactive video world model"),
    ]

    code_native = [
        ("Code2Video", "chen2025code2video", "executable code-centric educational video"),
        ("Paper2Video", "zhu2025paper2video", "programmatic scientific presentation video"),
        ("VCode", "lin2025vcode", "SVG symbolic visual coding benchmark"),
        ("MeshAxiom", "yu2026meshaxiom", "agent-native editable low-poly 3D asset stack"),
        ("Claude Fable 5.2", "anthropic2026fable52", "procedural WebGL2/WebGPU 3D scenes & tool-use robotics"),
        ("PhysLoop", "chen2026physloop", "simulation-only vs. video-refined photorealism"),
    ]

    surveys = [
        ("Video Generation Meets Agent Harness", "fan2026harness", "agent runtime & explicit world state (§4.3)"),
        ("Agentic Visual Generation", "huang2026agenticvisual", "upstream controller autonomy (L0–L4)"),
        ("Interactive Video World Modeling", "liu2026interactivewmsurvey", "frontiers, challenges, and WM benchmarks"),
        ("Reading, Writing, Sharing, and Interacting", "wu2026videoworldsurvey", "world-centric video foundation models"),
        ("Visual World Simulation Roadmap", "yue2025roadmap", "end-to-end implicit video world models"),
        ("World Action Models Survey", "shen2026wamsurvey", "embodied predictive-action world models"),
        ("Controllable Video Generation Survey", "ma2025controllablesurvey", "conditioning modalities taxonomy"),
        ("3D and 4D World Modeling", "kong2025survey4d", "native 3D/4D world representations"),
    ]

    def render_curated(items: list[tuple[str, str, str]]) -> list[str]:
        out = []
        for lbl, k, _note in items:
            line = bullet_key(lbl, k, bib, bib_lines, paper_links)
            if line:
                out.append(line)
        return out

    lines = [
        '<div align="center">',
        "",
        "# Awesome Generative Renderers",
        "### *Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond*",
        "",
        '[![Awesome](https://awesome.re/badge-flat2.svg)](https://github.com/GenRender-Hub/Awesome-Generative-Renderers) '
        '[![Survey Hub](https://img.shields.io/badge/Survey_Hub-genrender--hub.github.io-1E5246?style=flat-square)](https://genrender-hub.github.io/) '
        f'[![Papers](https://img.shields.io/badge/Papers-{cited_count}-4E6E91?style=flat-square)](docs/references.bib) '
        '[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://github.com/GenRender-Hub/Awesome-Generative-Renderers/pulls)',
        "",
        "</div>",
        "",
        "![External specification in generative video rendering](docs/assets/teaser.png)",
        "",
        "## Overview",
        "",
        "Frontier video generation is shifting from open-ended content invention toward **faithful conditional rendering**: scene layout, identity, physics, rules, and timing move upstream into external specifications (prompts, reference images, 3D proxies, game engines, and simulators), leaving the video model to preserve what is specified and render the remaining visual detail.",
        "",
        f"This repository curates the living paper list accompanying our survey ***Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond***—tracking **{len(t3a)+len(t3b)} Tier-3 structure-conditioned renderers**, **18 representative reference-conditioned systems**, **30 evaluation benchmarks**, and **{cited_count} verified references**.",
        "",
        "* **Interactive Survey Hub & Searchable Library:** [genrender-hub.github.io](https://genrender-hub.github.io/)",
        f"* **One-Stop BibTeX Collection:** [`docs/references.bib`](docs/references.bib) ({cited_count} verified entries — every `BibTeX` badge below jumps directly to its entry)",
        "* **Machine-Readable Tables:** [`data/systems.csv`](data/systems.csv) · [`data/benchmarks.csv`](data/benchmarks.csv) · [`docs/data/catalog.json`](docs/data/catalog.json)",
        "* **Maintainers & Contributions:** Maintained by [Xinye Li](https://asdfo123.github.io/) ([xyli@se.cuhk.edu.hk](mailto:xyli@se.cuhk.edu.hk)) and the survey team. Missing a paper or spotted a metric update? [Open an issue](https://github.com/GenRender-Hub/Awesome-Generative-Renderers/issues/new?template=add-paper.yml) or submit a Pull Request.",
        "",
        "## Table of Contents",
        "",
        "- [1. Streamed & Stateful Generative Renderers (Tier 3b)](#1-streamed--stateful-generative-renderers-tier-3b)",
        "  - [1.1 Interactive Game Engines & Live Structure Streams](#11-interactive-game-engines--live-structure-streams)",
        "  - [1.2 Coding Agents & Executable Rule Harnesses](#12-coding-agents--executable-rule-harnesses)",
        "  - [1.3 Explicit 3D State & Learned-State Renderers](#13-explicit-3d-state--learned-state-renderers)",
        "- [2. Pre-Fixed Clip Generative Renderers (Tier 3a)](#2-pre-fixed-clip-generative-renderers-tier-3a)",
        "  - [2.1 Executable Code & Programmable Proxies](#21-executable-code--programmable-proxies)",
        "  - [2.2 G-Buffers, Intrinsic Rendering & 4D Scaffolds](#22-g-buffers-intrinsic-rendering--4d-scaffolds)",
        "  - [2.3 Simulators, Physics & Coarse-to-Real Proxies](#23-simulators-physics--coarse-to-real-proxies)",
        "- [3. Reference & Multimodal Conditioning (Tiers 1–2 & Products)](#3-reference--multimodal-conditioning-tiers-12--products)",
        "  - [3.1 Commercial Multi-Reference & Clay-Proxy Platforms](#31-commercial-multi-reference--clay-proxy-platforms)",
        "  - [3.2 Subject & Multimodal Reference Lineage](#32-subject--multimodal-reference-lineage)",
        "- [4. Streaming Distillation, Codecs & Serving Infrastructure](#4-streaming-distillation-codecs--serving-infrastructure)",
        "  - [4.1 Causal Training & Few-Step Distillation](#41-causal-training--few-step-distillation)",
        "  - [4.2 Streaming Codecs, Pixel-Space Heads & Serving](#42-streaming-codecs-pixel-space-heads--serving)",
        "- [5. Evaluation Benchmarks](#5-evaluation-benchmarks)",
        "  - [5.1 Stage 1: Specification Construction](#51-stage-1-specification-construction)",
        "  - [5.2 Stage 2: Specification Rendering](#52-stage-2-specification-rendering)",
        "  - [5.3 Stage 3: Final Video & Interactive World Models](#53-stage-3-final-video--interactive-world-models)",
        "- [6. Contrasting Paradigms](#6-contrasting-paradigms)",
        "  - [6.1 Implicit End-to-End Video World Models](#61-implicit-end-to-end-video-world-models)",
        "  - [6.2 Code-Native Video & Procedural 3D Worlds](#62-code-native-video--procedural-3d-worlds)",
        "- [7. Related Surveys & Roadmaps](#7-related-surveys--roadmaps)",
        "- [8. Citation](#8-citation)",
        "",
        "---",
        "",
        "## 1. Streamed & Stateful Generative Renderers (Tier 3b)",
        "",
        "Systems where externally constructed structure streams chunk by chunk or updates across interactive turns from an evolving world state.",
        "",
        "### 1.1 Interactive Game Engines & Live Structure Streams",
        "",
        *render_sys_group(t3b_engines),
        "",
        "### 1.2 Coding Agents & Executable Rule Harnesses",
        "",
        *render_sys_group(t3b_agents),
        "",
        "### 1.3 Explicit 3D State & Learned-State Renderers",
        "",
        *render_sys_group(t3b_3d),
        "",
        "---",
        "",
        "## 2. Pre-Fixed Clip Generative Renderers (Tier 3a)",
        "",
        "Systems where externally constructed structure (code, clay previs, G-buffers, or simulator rollouts) is finalized per clip before sampling.",
        "",
        "### 2.1 Executable Code & Programmable Proxies",
        "",
        *render_sys_group(t3a_code),
        "",
        "### 2.2 G-Buffers, Intrinsic Rendering & 4D Scaffolds",
        "",
        *render_sys_group(t3a_gbuffer),
        "",
        "### 2.3 Simulators, Physics & Coarse-to-Real Proxies",
        "",
        *render_sys_group(t3a_sim),
        "",
        "---",
        "",
        "## 3. Reference & Multimodal Conditioning (Tiers 1–2 & Products)",
        "",
        "### 3.1 Commercial Multi-Reference & Clay-Proxy Platforms",
        "",
        *render_curated(commercial_items),
        "",
        "### 3.2 Subject & Multimodal Reference Lineage",
        "",
        *[bullet_sys(x, bib_lines, paper_links) for x in t12],
        "",
        "---",
        "",
        "## 4. Streaming Distillation, Codecs & Serving Infrastructure",
        "",
        "### 4.1 Causal Training & Few-Step Distillation",
        "",
        *render_curated(streaming_distill),
        "",
        "### 4.2 Streaming Codecs, Pixel-Space Heads & Serving",
        "",
        *render_curated(codecs_serving),
        "",
        "---",
        "",
        "## 5. Evaluation Benchmarks",
        "",
        "### 5.1 Stage 1: Specification Construction",
        "",
        *[bullet_bench(b, bib_lines, paper_links) for b in b_s1],
        "",
        "### 5.2 Stage 2: Specification Rendering",
        "",
        *[bullet_bench(b, bib_lines, paper_links) for b in b_s2],
        "",
        "### 5.3 Stage 3: Final Video & Interactive World Models",
        "",
        *[bullet_bench(b, bib_lines, paper_links) for b in b_s3],
        "",
        "---",
        "",
        "## 6. Contrasting Paradigms",
        "",
        "### 6.1 Implicit End-to-End Video World Models",
        "",
        *render_curated(implicit_wms),
        "",
        "### 6.2 Code-Native Video & Procedural 3D Worlds",
        "",
        *render_curated(code_native),
        "",
        "---",
        "",
        "## 7. Related Surveys & Roadmaps",
        "",
        *render_curated(surveys),
        "",
        "---",
        "",
        "## 8. Citation",
        "",
        "If you find this repository or survey useful, please consider citing:",
        "",
        "```bibtex",
        SURVEY_BIBTEX,
        "```",
        "",
    ]
    return "\n".join(lines)


def main() -> None:
    sync_assets()
    bib = parse_bib([SURVEY_DIR / "references.bib", SURVEY_DIR / "references_extra.bib"])
    cited_keys = get_cited_keys(SURVEY_DIR / "main.bbl")
    matrix_rows: dict[str, dict] = {}
    mpath = SURVEY_DIR / "data/literature_matrix.csv"
    if mpath.exists():
        with mpath.open(encoding="utf-8") as f:
            for row in csv.DictReader(f):
                matrix_rows[row["system"].strip().lower()] = row

    systems = parse_master_table(SURVEY_DIR / "sections/appendix_master_table.tex", bib, matrix_rows)
    benches = parse_benchmarks(SURVEY_DIR / "tables/benchmark_scope.tex", bib)
    papers = build_library(cited_keys, bib, systems, benches)
    export_csvs(systems, benches)

    catalog = {
        "meta": {
            "title": "Video Models as Generative Renderers",
            "subtitle": "Foundations, Interfaces, Systems, and Beyond",
            "updated": "2026-12-01",
            "contact": "xyli@se.cuhk.edu.hk",
            "homepage": "https://genrender-hub.github.io/",
            "repo": "https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
            "counts": {
                "cited_works": len(papers),
                "systems_total": len(systems),
                "tier3_total": sum(1 for x in systems if x["tier"] in ("T3a", "T3b")),
                "tier3a": sum(1 for x in systems if x["tier"] == "T3a"),
                "tier3b": sum(1 for x in systems if x["tier"] == "T3b"),
                "tier12": sum(1 for x in systems if x["tier"] == "T1-2"),
                "benchmarks": len(benches),
            },
        },
        "systems": systems,
        "benchmarks": benches,
        "papers": papers,
    }

    out_json = HUB_DIR / "docs/data/catalog.json"
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")

    bib_lines = write_references_bib(papers)

    (HUB_DIR / "citation.bib").write_text(SURVEY_BIBTEX + "\n", encoding="utf-8")

    pl_path = HUB_DIR / "data/paper_links.json"
    paper_links = json.loads(pl_path.read_text(encoding="utf-8")) if pl_path.exists() else {}
    readme = render_readme(systems, benches, len(papers), bib, bib_lines, paper_links)
    (HUB_DIR / "README.md").write_text(readme, encoding="utf-8")
    print("Synced Awesome README:", catalog["meta"]["counts"], f"bib_anchors={len(bib_lines)} verified_links={len(paper_links)}")


if __name__ == "__main__":
    main()
