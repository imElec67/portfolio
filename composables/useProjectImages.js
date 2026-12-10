/**
 * Resolves project images that actually exist in public/projects/<id>/.
 * The list is computed at build time in nuxt.config.ts.
 */
export const useProjectImages = () => {
  const available = new Set(useRuntimeConfig().public.projectImages)

  const imageFor = (id, file) => (available.has(`${id}/${file}`) ? `/projects/${id}/${file}` : null)

  const coverFor = (project) => imageFor(project.id, 'cover.webp')

  // Every project has one: its site's favicon, or a drawn icon when it has no site
  const iconFor = (project) => imageFor(project.id, 'icon.png')

  const screenshotsFor = (project) =>
    project.screenshots
      .map((shot) => ({ ...shot, src: imageFor(project.id, shot.file) }))
      .filter((shot) => shot.src)

  return { coverFor, iconFor, screenshotsFor }
}
