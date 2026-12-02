---
title: Building a Cinema-Grade Digital Human Pipeline with ComfyUI + MiniMaxH3
date: 2026-12-01T20:00:00
category: ai
tags: [Digital Human, ComfyUI, MiniMaxH3, Ref2V, AI Video, Workflow]
cover: /images/digital-human/night-city-9s-4k-12frames-qa.png
coverAlt: 12-frame 4K QA contact sheet of the 9-second night-city digital human video
coverFit: cover
coverPosition: center top
excerpt: A complete engineering breakdown of my ComfyUI + MiniMaxH3 digital human pipeline—from multi-reference outfit keyframing (1344×2400) and 480p 4-step Turbo LoRA parallel sampling to 20-step HD refinement and 4K social-ready video delivery.
dek: Reliable digital humans aren't slot machines—they are a staged engineering pipeline separating identity lock, motion validation, and 4K refinement.
---

> Generating an AI video clip is easy. Keeping the **exact same face, outfit, lighting, and natural micro-expressions** across 9 to 15 seconds—without ghosting or long-shot face distortion—is an engineering problem. This post breaks down the 9 production ComfyUI workflows I built around **MiniMaxH3** to generate 4K night-city digital human videos.

![4K 9-second night-city tracking shot: 12-frame QA contact sheet from 0.4s close-up to 8.9s full-body turn](/images/digital-human/night-city-9s-4k-12frames-qa.png)

## 1. Core Model Stack & 4-Stage Pipeline

Everything runs locally in **ComfyUI** sharing a unified multimodal encoder (`qwen3vl_32b_minimax_h3_int8_convrot`), ensuring consistent interpretation of `<Picture 1/2/3>` and `<Video 1>` references across both image and video stages:

- **Stage 1 — Multi-Reference Outfit Keyframing (`01_Image`)**: Combine face reference `<Picture 1>` and outfit reference `<Picture 2>` in `MiniMaxH3ImageConditioning` to render crisp `1344×2400` 9:16 portrait keyframes in 6 Euler steps.
- **Stage 2 — 480p 3-Way Parallel Turbo Sampling (`03_Turbo_4step`)**: Attach `minimax_h3_ref2v_turbo_4step_v0.1` LoRA (`448×800`, 4 beta steps) across 3 parallel `RandomNoise` samplers to validate camera pacing and body proportions at low compute cost.
- **Stage 3 — 16-Step Zero-Ghosting & Dual-Segment Anti-Distortion (`04 / 05 / 06`)**: Drop the Turbo LoRA and switch to `res_multistep` (`16–20` beta steps) while splitting close-up interaction and low-angle full-body movement into two dedicated HD passes so faces never degrade on zoom-out.
- **Stage 4 — 15s Pure Close-Up 20-Step Cinema Refinement (`07 / 08 / 09`)**: Generate three consecutive `124`-frame (`768×1344`, 24fps) narrative beats with explicit second-by-second micro-expression timelines, refine motion fluidity via V2V, upscale to `2160×3840` 4K, and verify every output with an automated 12-frame QA contact sheet.

![Full-body keyframe anchor for low-angle night-city street tracking](/images/digital-human/night-kf-fullbody.png)
