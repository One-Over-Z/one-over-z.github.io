# One Over Z · Sampling & Counting

[Read the English guide](https://one-over-z.github.io/) · [First reading path](https://github.com/One-Over-Z/one-over-z.github.io/issues/1) · [Second reading path](https://github.com/One-Over-Z/one-over-z.github.io/issues/2)

The current preview follows one ladder graph through four chapters. The intended reader knows basic probability and algorithms. Check the boxes in the linked issues as the work progresses.

## [#1 · First reading path](https://github.com/One-Over-Z/one-over-z.github.io/issues/1)

- [x] Draft the overview, four chapters and further reading in English.
- [x] Verify the ladder counts, all internal links and the three interactive examples in the local build.
- [x] Make the original repository public and add the compiled website for GitHub Pages.
- [x] Add a collapsible sidebar, adjustable text size and a light/dark toggle. Keep reader preferences across chapters and show the step count at intermediate widths.
- [x] Remove the right-hand contents list and let all six pages fill the space when the sidebar closes. Pair diagrams with their explanations on wide screens.
- [x] Explain the uniform draw from 41 sets on the overview and when larger sets get more weight.
- [x] Organize the [editable pages](pages/) by topic and [build the site](README.md#preview-and-publish) from source with GitHub Actions.
- [x] Keep the search index in sync with the articles, including formulas and interactive sections.

### Before the first reader test

| Page | What to check |
| --- | --- |
| [Overview](https://one-over-z.github.io/) | Can a reader use the example to explain the difference between counting and sampling? |
| [Independent sets](https://one-over-z.github.io/independent-sets.html) | Can a reader derive 17/41 for an empty first column? |
| [The hard-core model](https://one-over-z.github.io/hard-core.html) | Why does each set have probability 1/41 at λ = 1 while size two has probability 18/41? |
| [Self-reduction](https://one-over-z.github.io/self-reduction.html) | Connect the two definitions of Z and illustrate how to estimate the count from a product of probabilities. |
| [Glauber dynamics](https://one-over-z.github.io/glauber.html) | Compare Step with Sample. Explain why the first step from the empty set is biased. |

Ask two newcomers to read independently for 30 minutes. Record the first sentence that stops each reader. Revise shared sticking points and check that both readers can explain how counting and sampling help each other.

## [#2 · Second reading path](https://github.com/One-Over-Z/one-over-z.github.io/issues/2)

Compare rapid mixing and correlation decay through a shared hard-core model overview. State the graph family, parameter range, guarantee, runtime and original reference for each result. Try the structure on a second model before adding indexes by model and method.

## Publishing

Edit the [Quarto pages](pages/) and publish via Git. The team still needs to agree on authorship and reuse terms. Verify navigation, search, formulas, Sample, the activity slider and Step after each release.
