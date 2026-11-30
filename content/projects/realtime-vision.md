---
title: "200 Hz multi-camera tracking in C++"
slug: realtime-vision
summary: "A concurrent C++ capture pipeline and a CPU tracker, both running at 200 Hz."
tags:
  - C++
  - tracking
  - ONNX
period: "MotionX Studio, 2023–2025"
order: 3
status: shipped
---

## Problem

Multi-camera tracking had to fuse several cameras and IMUs at 200 Hz, and the tracker had to keep that rate on CPU.

## What I built

A concurrent C++ capture pipeline fusing multiple cameras and IMUs at 200 Hz. A PyTorch multi-object tracker with 1% error, served at 200 Hz on CPU through ONNX Runtime.

## Result

Capture and tracking both held 200 Hz, with the tracker served on CPU, at MotionX Studio from 2023 to 2025.
