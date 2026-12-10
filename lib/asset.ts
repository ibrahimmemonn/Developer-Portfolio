// Set in next.config.js. next/image, plain <a> tags and CSS url() do not add
// basePath on their own, so public files and the home link need it.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string): string => `${basePath}${path}`;
