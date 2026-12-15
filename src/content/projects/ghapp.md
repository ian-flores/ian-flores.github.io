---
title: ghapp
description: "GitHub App tokens from R, for CI jobs that shouldn't run on someone's personal token."
repo: https://github.com/ian-flores/ghapp
language: R
category: r-cran
order: 3
---

CI jobs shouldn't run on somebody's personal token. GitHub App tokens are
short-lived and don't belong to a person, and `ghapp` gets you one from R.

```r
token <- get_github_app_token()
```

It reads its settings from environment variables, works with GitHub
Enterprise, and caches the token until it's close to expiring.
