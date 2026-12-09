import { projects } from '~~/data/projects.js'
import { site } from '~~/data/site.js'

/** llms.txt (https://llmstxt.org): a plain-markdown summary of the site for AI assistants. */
export default defineEventHandler((event) => {
  const siteUrl = getSiteUrl()

  const projectLines = projects
    .map((p) => `- [${p.title}](${siteUrl}/projects/${p.id}): ${p.shortDescription}${p.url ? ` Live site: [${new URL(p.url).hostname}](${p.url})` : ''}`)
    .join('\n')

  setResponseHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  return `# ${site.name}

> ${site.name} is a Full Stack Developer and Entrepreneur based in ${site.location}. He holds a Master 2 from Epitech (including a year abroad at Epitech Barcelona) and is the founder of Affluence Store, a sneaker and streetwear resale business in Strasbourg, for which he built the whole software ecosystem.

Core stack: Node.js, Vue.js, MongoDB. Also works with React, React Native, Flutter, Python, Go, C and C++.

## Pages

- [Home / resume](${siteUrl}/): about, skills, experience and education
- [Projects](${siteUrl}/projects): every project, filterable by technology
- [Contact](${siteUrl}/contact): contact form, email and social profiles

## Projects

${projectLines}

## Contact

- Email: ${site.email}
- [GitHub](${site.github})
- [LinkedIn](${site.linkedin})
`
})
