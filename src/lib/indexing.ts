/* The whole site is noindex unless SITE_INDEXABLE=1 (go.cvat.ai must not compete with cvat.ai in search). */
export const INDEXABLE = process.env.SITE_INDEXABLE === "1";
