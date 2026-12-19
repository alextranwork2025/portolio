// Separate release gate: owner must approve publication of the three new simulations.
const approved = true; // Owner approved all three new labs 2026-12-19.
export const isDemoCenterPublished = () => approved;
export const showDemoCenter = () => approved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
