---
title: Variable fonts in production
date: 2026-04-19
tag: CSS
intro: One file, a continuous design space, and a few gotchas around loading and fallbacks.
---

A variable font trades a handful of static weights for one file that interpolates across whole axes. The payoff is expressive range; the cost is a little care around loading.

## Self-host and subset

Serve the font from your own origin, subset it to the characters you actually use, and preload it. The continuous axes are worthless if the first paint flashes a fallback.
