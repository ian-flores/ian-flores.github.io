---
title: team-operator
description: "The Kubernetes operator behind Posit's managed service. One custom resource in, a full Posit Team deployment out."
repo: https://github.com/posit-dev/team-operator
language: Go
category: posit-infra
featured: true
order: 1
---

You write one `Site` resource that says which Posit Team products you want.
The operator handles the rest: databases, secrets, ingress, shared storage,
and login through Keycloak. It's written in Go.

It runs Posit Team Dedicated, our managed service, in production. I maintained
it for two years, got it open-sourced, and led the deployments into customer
accounts. The repo is public but moving fast, so talk to Posit before you run
it yourself.
