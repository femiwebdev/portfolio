---
title: Type that reacts to velocity
date: 2026-06-14
tag: Motion
intro: For years, motion on the web meant moving boxes around. But the most expressive element on any page is usually just sitting still: the type.
---

For years, motion on the web meant moving boxes around. But the most expressive element on any page is usually just sitting still: the type. With variable fonts, a single file carries a continuous range of weight, width and slant — which means letterforms can *respond* rather than just animate between fixed states.

## Reading scroll velocity

The trick is to measure how fast the reader is moving, not just where they are. Sample `scrollTop` each frame, take the delta, and decay it back toward zero. That single number drives everything — the font axes and the chromatic split.

```
let vel = 0, last = 0;
onScroll(e) {
  const d = Math.abs(e.target.scrollTop - last);
  last = e.target.scrollTop;
  vel = Math.max(vel, Math.min(1, d / 55));
}
// each frame: vel *= 0.9; setVar('--vel', vel);
```

From there it is pure CSS. The headline stacks three copies of itself — one mint, one coral, one bone — and offsets the colour channels by a distance proportional to velocity. Stop scrolling and they snap back into register.

## Respecting the reader

None of this should fight the content. Honour `prefers-reduced-motion`, settle the type to a crisp static state, and dial the whole effect down to nothing on long-form pages — like this one.
