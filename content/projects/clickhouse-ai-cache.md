---
title: "Open source: a result cache for ClickHouse AI functions"
slug: clickhouse-ai-cache
summary: "A server-wide C++ result cache for ClickHouse AI functions, currently in review."
tags:
  - ClickHouse
  - C++
  - open source
links:
  - label: "Pull request"
    href: "https://github.com/ClickHouse/ClickHouse/pull/124076"
order: 4
status: in-review
---

## Problem

ClickHouse AI functions repeated the same work for identical calls. A shared cache had to respect per-user keys, expire, and stay out of the way when sampling should not be reused.

## What I built

A server-wide result cache for ClickHouse's AI functions, written in C++. It is an SLRU cache with time-to-live and per-user keys. Requests with temperature above 0 bypass the cache. `SYSTEM CLEAR AI FUNCTION RESULT CACHE` clears the cache and has its own access right. The change adds metrics, memory accounting, integration and stateless tests, and docs.

## Result

The change is in review. The pull request is public, and this page does not treat the work as accepted upstream.
