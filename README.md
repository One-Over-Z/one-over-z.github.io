# One Over Z

[Read Sampling & Counting](https://one-over-z.github.io/) · [Browse the pages](pages/) · [Review checklist](TODO.md)

## Where to edit

The English articles live in `pages/`. Each `.qmd` file is a Markdown page with LaTeX math.

| Topic | Source |
| --- | --- |
| Introduction | [Overview](pages/introduction/index.qmd) |
| Independent sets | [The counting problem](pages/problems/independent-sets/independent-sets.qmd) · [The hard-core model](pages/problems/independent-sets/hard-core.qmd) |
| Shared tools | [Self-reduction](pages/tools/self-reduction.qmd) · [Glauber dynamics](pages/tools/glauber.qmd) |
| References | [Further reading](pages/references/reading.qmd) |

Start each new topic under `pages/problems/`. Keep results and proofs with their problem. For example, a result about independent sets can go in `pages/problems/independent-sets/results/`. When another proof needs the same idea, link to its explanation in [tools](pages/tools/) or add one there.

## Adding a page

1. Choose a unique, lowercase filename such as `tree-recursion.qmd`. Its public URL will be `/tree-recursion.html` even if you move the source between folders.
2. Start with a level-one heading. Use a stable identifier for any section other pages cite, such as `## Why 41? {#why-41}`.
3. Add the filename under `book.chapters` in [site/_quarto.yml](site/_quarto.yml). The build stages the chapters together, so links use filenames, as in `[the count](independent-sets.qmd#why-41)`.

Shared diagrams and controls live in [site/components](site/components/). Styles, scripts, fonts and images live in [site/assets](site/assets/).

## Preview and publish

With Python 3.9+ and Quarto 1.11.10 on your path, run these commands from the repository root.

```sh
python3 scripts/build.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory _build/site
```

Open [the local preview](http://127.0.0.1:8000/). Rebuild after editing. The generated pages, search index and third-party libraries stay in the ignored `_build/site/` directory.

[GitHub Actions](.github/workflows/pages.yml) builds on every branch push. Only `main` publishes to GitHub Pages. Check the [latest deployment](https://github.com/One-Over-Z/one-over-z.github.io/actions/workflows/pages.yml) and the live page after pushing.
