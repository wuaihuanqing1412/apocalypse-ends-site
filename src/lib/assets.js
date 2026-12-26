export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\.?\//, '')}`

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max)
