---
title: vip
description: "A test suite that logs in to your Posit Team deployment like a real user and tells you what's broken."
repo: https://github.com/posit-dev/vip
language: Python
category: posit-infra
featured: true
order: 2
---

"It's installed" and "it works" are different claims. VIP opens a browser,
logs in, and does what your users will do on Connect, Workbench, and Package
Manager. Then it tells you what broke.

```bash
uv tool install posit-vip
vip verify --connect-url https://connect.example.com --interactive-auth
```

I wrote it and still maintain it. It's now the standard check for every Posit
Team install. Docs are at
[posit-dev.github.io/vip](https://posit-dev.github.io/vip/).
