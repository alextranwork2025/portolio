// Publication requires owner review; public repository only contains fictional examples.
const approved = false;
export function isArtifactLibraryPublished() {return approved;}
export function showArtifactLibrary() {return approved || process.env.VERCEL_ENV==="preview" || process.env.NODE_ENV==="development";}
