/** Absolute site URL without trailing slash, from runtimeConfig.public.siteUrl. */
export const getSiteUrl = () => useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
