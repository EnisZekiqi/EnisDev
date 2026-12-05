export const ease = [0.22, 1, 0.36, 1];                                 // long ease-out, like a tide settling
export const calm = { duration: 0.9, ease };                            // large things: images, headlines, sections
export const settle = { type: "spring", stiffness: 120, damping: 26 };  // soft move, no overshoot
export const snap = { type: "spring", stiffness: 400, damping: 40 };