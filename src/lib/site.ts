// Public origin + base path of the deployed site (set by the Pages workflow).
const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://poolcenterusa.example.com";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const SITE_URL = `${origin}${BASE_PATH}`;

// Prefix a public-folder path with the deploy base path (plain <img> tags are not auto-prefixed).
export const asset = (path: string) => `${BASE_PATH}${path}`;
