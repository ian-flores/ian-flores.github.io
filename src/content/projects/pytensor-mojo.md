---
title: pytensor-mojo
description: "Takes your PyMC model as it is and samples it faster, by compiling the math to Mojo."
repo: https://github.com/ian-flores/pytensor-mojo
language: Python
category: data-bayesian
featured: true
order: 1
---

You write a PyMC model the way you always do. `pytensor-mojo` compiles the math
to [Mojo](https://www.modular.com/mojo) and samples it with NUTS.

```python
idata = sample(model)   # your model, unchanged
```

On models with a lot of data it's 2.1 to 5.5 times faster than nutpie, with
matching results. On tiny models it's no faster. It's a research prototype, so
check the [docs](https://ian-flores.github.io/pytensor-mojo/) for what
compiles today.
