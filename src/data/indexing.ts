// Search engines may index the site only when ALLOW_INDEXING=true at build time.
// Default is off, so a work-in-progress deployment is never indexed by accident.
export const INDEXABLE = (import.meta.env.ALLOW_INDEXING ?? process.env.ALLOW_INDEXING) === 'true';
