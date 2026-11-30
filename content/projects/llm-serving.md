---
title: "Serving a 12B dialogue LLM on one GPU"
slug: llm-serving
summary: "A self-hosted 12B dialogue model, quantized for one GPU, with provider routing and conversation memory."
tags:
  - vLLM
  - quantization
  - routing
period: "Studio Neiro, 2025–present"
order: 1
status: shipped
---

## Problem

Paying users of a consumer AI app needed a dialogue model that could be served on a single GPU, a way to choose among providers by language and cost, and conversations that kept their context.

## What I built

Quantized a self-hosted 12B dialogue model to AWQ 4-bit and INT8 for single-GPU serving with vLLM. Routed traffic across 5 LLM providers by language and cost. Added conversation memory and proactive messaging.

## Result

The dialogue stack runs as a single-GPU service, with provider routing, conversation memory, and proactive messaging, at Studio Neiro.
