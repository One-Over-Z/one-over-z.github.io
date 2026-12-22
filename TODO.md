# One Over Z · Sampling & Counting

An English guide for readers who know basic probability and algorithms. The first four chapters follow one ladder graph with 41 independent sets.

**Private draft.** Keep GitHub Pages and automatic publishing off during review. Use the checkboxes in the two issues below to track progress.

## [#1 · First reading path](https://github.com/One-Over-Z/one-over-z.github.io/issues/1)

The English Quarto draft, references and three interactive examples are ready locally. Bring the sources into the repository, check the preview and agree on access, bylines and reuse terms.

| Review | Question for the reader |
| --- | --- |
| Start Here | What are we counting, and how can counts guide a random choice? |
| Independent sets and the hard-core model | Why can all sets be equally likely while their sizes have different probabilities? |
| Self-reduction and Glauber dynamics | How do samples help estimate a count? Why does a local update preserve the target law without necessarily drawing a fresh sample? |

Ask two newcomers to read independently for 30 minutes. Revise the passages that trip them up. Finish when both can explain the two directions between sampling and counting and the difference between **Sample** and **Step**.

## [#2 · Second reading path](https://github.com/One-Over-Z/one-over-z.github.io/issues/2)

Compare rapid mixing and correlation decay through a shared hard-core model overview. Give the graph family, parameter range, guarantee, runtime and original reference for each result. Try the structure on a second model before adding indexes by model and by method.

## Publication is on hold

- [ ] Agree on what to share. Review the sources, history and discussions before changing repository visibility. Decide separately who should be able to read the website.
- [ ] If the team chooses GitHub Pages, check the publishing settings and the build output in `dist/` before enabling deployment.
- [ ] Once released, check navigation, equations, search for “Glauber”, **Sample**, the activity slider and **Step**. Add the verified URL to the repository description.
