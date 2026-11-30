---
title: "Rebuilding a character recommender"
slug: recommender
summary: "Revenue-aware recommendations with image and bio embeddings, shadowed before a test on 11K users."
tags:
  - recommendations
  - embeddings
  - experimentation
order: 2
status: shipped
---

## Problem

Character recommendations needed labels that reflected revenue, and they needed to use each character's image and bio, not only a click history.

## What I built

Built revenue-aware LightFM labels, image and bio embeddings, and scheduled retraining. Ran a shadow deployment before A/B tests on 11K users.

## Result

The recommender was shadowed and then tested on 11K users at Studio Neiro.
