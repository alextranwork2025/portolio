// Hide the proposed methodology on production until the owner approves wording.
const approved = false;
export const isMethodologyPublished = () => approved;
export const showMethodology = () => approved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
