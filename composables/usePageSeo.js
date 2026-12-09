import { site } from '~/data/site.js'

/**
 * Per-page SEO: title, description, canonical URL, Open Graph and Twitter tags.
 * `path` is the route path ("/projects"), `image` an absolute or root-relative URL.
 */
export const usePageSeo = ({
  title,
  description,
  path,
  image = '/og-image.png',
  imageWidth = 1200,
  imageHeight = 630,
  type = 'website'
}) => {
  const siteUrl = useRuntimeConfig().public.siteUrl
  const url = `${siteUrl}${path === '/' ? '/' : path}`
  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: url,
    ogImage: imageUrl,
    ogImageWidth: imageWidth,
    ogImageHeight: imageHeight,
    ogImageAlt: `${site.name} — Full Stack Developer & Entrepreneur`,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl
  })

  useHead({ link: [{ rel: 'canonical', href: url }] })
}
