---
title: blockqr
description: "Base R's lm(), cor(), dist() and friends, rewritten to be much faster and give exactly the same answers."
repo: https://github.com/ian-flores/blockqr
language: R
category: data-bayesian
order: 2
---

Base R does a lot of its number crunching one column at a time, so extra cores
mostly sit idle. `blockqr` redoes `lm()`, `qr()`, `cor()`, `dist()`, and a few
others to use them.

```r
fit <- blm(mpg ~ wt + hp, data = mtcars)   # lm()
bcor(x)                                    # cor()
```

Same arguments, same results, often 5 to 50 times faster on large inputs.
`blockqr_enable()` switches the base functions over for a whole session.
Benchmarks are in the [docs](https://ian-flores.github.io/blockqr/).
