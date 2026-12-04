## What this PR adds or changes

<!-- e.g., Add FastCWM (arXiv:2612.01144) to 1.2 Coding Agents & Executable Rule Harnesses -->

## Checklist

- [ ] The README entry follows the format below and sits in the right subsection (newest first).
- [ ] Badges are in this order: arXiv or Paper → Website → Code → BibTeX. Website and Code link to the authors' own pages, and Code only once the repository contains code.
- [ ] The BibTeX entry is appended to `references.bib` (copied from arXiv or the venue), and the README's `BibTeX` badge points to its line range.
- [ ] Project page and code links are also added to `data/paper_links.json` under the BibTeX key.
- [ ] For Tier 1–3 systems: a row in `data/systems.csv` and an entry with `"community": true` in `data/catalog.json` (`systems` and `papers`), so the Survey Hub shows the addition. Maintainers can help with this part.

## Entry format

```markdown
* **ShortName** (2026), *"Full Paper Title"*. [![arXiv](https://img.shields.io/badge/arXiv-XXXX.XXXXX-b31b1b.svg)](https://arxiv.org/abs/XXXX.XXXXX) [![Website](https://img.shields.io/badge/Website-Link-1E5246.svg)](https://project.page) [![Code](https://img.shields.io/badge/Code-GitHub-2ea44f.svg)](https://github.com/OWNER/REPO) [![BibTeX](https://img.shields.io/badge/BibTeX-Link-lightgrey.svg)](references.bib#L100-L108)
```

Papers without an arXiv version use `[![Paper](https://img.shields.io/badge/Paper-Link-4E6E91.svg)](URL)` in place of the arXiv badge.
