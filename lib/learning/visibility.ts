// The owner approved scope, not public content. Publish only after content acceptance.
const approved = false;
export const isLearningPublished = () => approved;
export const showLearning = () => approved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
