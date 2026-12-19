// Hide the proposed methodology on production until the owner approves wording.
const approved = true; // Owner approved 2026-12-19.
export const isMethodologyPublished = () => approved;
export const showMethodology = () => approved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
