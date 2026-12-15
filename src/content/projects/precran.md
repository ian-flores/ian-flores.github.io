---
title: precran
description: "Checks an R package against CRAN's policies before you submit, including the ones R CMD check doesn't cover."
repo: https://github.com/ian-flores/precran
language: Python
category: r-cran
order: 1
---

A package can pass `R CMD check` cleanly and still come back from CRAN with
changes requested, because CRAN has policies the checker doesn't cover.
`precran` checks 155 of them before you submit.

The rules come from CRAN's policy and from review feedback posted to the R
mailing lists since 2015. It runs as a Claude Code plugin or as a GitHub
Action.
