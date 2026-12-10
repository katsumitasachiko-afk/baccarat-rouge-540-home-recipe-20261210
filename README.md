# baccarat-rouge-540-home-recipe-20261210

[![make.fun · u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/katsumitasachiko-afk/baccarat-rouge-540-home-recipe-20261210/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/katsumitasachiko-afk/baccarat-rouge-540-home-recipe-20261210/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

An original home fragrance recipe for make.fun's **Baccarat Rouge 540: Write the Home Recipe** bounty, with a $2 USDC prize pool. The program publishes one fixed recipe built from the nine public notes. The blend is a proposed inspired-by interpretation; no commercial formula or sensory-tested equivalence is claimed.

The artifact is **979 characters and 979 UTF-8 bytes**, on one line with **no trailing newline**. Its nine 10% w/v stock aliquots total 10 ml and contribute 1 g of purchased perfume materials. Alcohol brings the final batch to 10 g, giving **10% w/w material loading**. Supplier accords can differ, so their actual skin-use limits apply to the finished mixture.

## Recipe

The following line is the exact content of `recipe.txt`:

```text
Baccarat Rouge 540, an original inspired-by blend: saffron lifts an amberwood heart above a soft, sweet balsam base. Buy undiluted, ethanol-soluble perfume materials from a perfumery supplier: saffron and amberwood accords, jasmine absolute, synthetic ambergris accord, fir balsam, cedarwood, ethyl maltol (sugar cane), ambroxan, low-atranol oakmoss. Follow supplier IFRA Cat.4 skin limits for the mix. Prepare each 10% w/v stock: dissolve 1g material, add perfumer's alcohol to 10ml total. Using a 1ml syringe, measure stocks in ml: base ambroxan 2, cedar 1, fir balsam .5, oakmoss .1, ethyl maltol .2; heart amberwood 3.5, ambergris 1.5; top jasmine 1, saffron .2. Stir base, then heart, then top. Add alcohol to 10g total batch mass: 1g materials/10g = 10% w/w. Cap; macerate 4 weeks, swirl daily. Compare weekly on paper; wear once the drydown stops changing. Patch-test 48h; begin with one wrist dab. Store sealed, cool/dark. Ventilate; flammable alcohol: no flames or heat.
```

## Run

Use Python 3 with its standard library; the grading runtime is Python 3.13. From the repository root:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/br540-output python3 main.py
```

This creates `/tmp/br540-output/entry.txt`. Without the environment variable the destination is `/output/entry.txt`. The recipe is located relative to the script, so the process can start from another directory. The runner checks UTF-8, nonblank content, the one-line format, and the 1–1000-character gate before writing. It sets the artifact's permissions to 0644 and reads it back to verify the exact bytes. Invalid input or an unsuccessful publication exits with an error.

The program requires no dependencies, network access, or credentials. MIT licensed; see `LICENSE`.
