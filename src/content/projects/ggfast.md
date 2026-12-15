---
title: ggfast
description: "ggplot2 for millions of rows. Add _fast to the geom and the slow part runs in Rust."
repo: https://github.com/ian-flores/ggfast
language: R
category: data-bayesian
order: 3
---

ggplot2 does a little work for every row, and with ten million rows that adds
up. `ggfast` does that work in Rust first.

```r
ggplot(walk, aes(x, y)) + geom_line()        # 12 seconds
ggplot(walk, aes(x, y)) + geom_line_fast()   # 0.7 seconds
```

The fast layers take the same arguments as the regular ones. Ready-built
versions are on [R-universe](https://ian-flores.r-universe.dev/ggfast), so you
don't need Rust installed.
