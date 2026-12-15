---
title: ptd
description: "The tool that builds the AWS or Azure account a Posit Team deployment lives in. A Go CLI on top of Pulumi."
repo: https://github.com/posit-dev/ptd
language: Go
category: posit-infra
order: 3
---

Before an operator can run anything, somebody has to build the cluster, the
databases, and the storage. `ptd` does that on AWS and Azure. It's a Go
command-line tool on top of Pulumi.

```bash
ptd ensure my-workload   # make the cloud match what you declared
```

[team-operator](/projects/team-operator) takes over from there. We
open-sourced the two together.
