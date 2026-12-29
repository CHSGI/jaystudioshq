// Paths in src/data/projects.js are relative to public/ (e.g. "media/loore/cover.webp").
export const mediaUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
