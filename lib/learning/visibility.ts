// Owner approved content and official v1.9 release on 2026-12-22.
const approved = true;
export const isLearningPublished = () => approved;
export const showLearning = () => approved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
