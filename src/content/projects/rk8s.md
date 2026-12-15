---
title: rk8s
description: "A Kubernetes client for R. If kubectl works on your machine, so does this."
repo: https://github.com/ian-flores/rk8s
language: R
category: r-cran
order: 2
---

`rk8s` reads your kubeconfig the way kubectl does. If `kubectl get pods`
works, so does this.

```r
k <- kube()
kube_get(k, "pods")
kube_logs(k, "deployment/nginx", tail = 50)
```

It has the everyday verbs, plus a `Manager` for writing a Kubernetes operator
in R, with leader election and health probes handled for you.
