/**
 * robots.txt — everything is open to every crawler, including AI crawlers
 * (search, assistant and training bots). They are listed explicitly so the
 * intent is unambiguous, even for bots that treat a missing entry cautiously.
 *
 * Note: Cloudflare can block AI bots at the edge regardless of this file
 * ("Block AI bots" / "AI Crawl Control" in the dashboard) — keep it disabled.
 */
const AI_CRAWLERS = [
  // OpenAI
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  // Anthropic
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  // Google (Gemini / AI training) and Apple Intelligence
  'Google-Extended', 'Applebot', 'Applebot-Extended',
  // Perplexity
  'PerplexityBot', 'Perplexity-User',
  // Meta, Microsoft, Amazon, Mistral, DuckDuckGo, You.com
  'meta-externalagent', 'meta-externalfetcher', 'FacebookBot', 'Bingbot', 'Amazonbot', 'MistralAI-User', 'DuckAssistBot', 'YouBot',
  // Common Crawl (used to train most open models), ByteDance, Cohere, AI2
  'CCBot', 'Bytespider', 'cohere-ai', 'cohere-training-data-crawler', 'AI2Bot'
]

export default defineEventHandler((event) => {
  const siteUrl = getSiteUrl()
  const aiRules = AI_CRAWLERS.map((bot) => `User-agent: ${bot}\nAllow: /`).join('\n\n')

  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return `# Every crawler, search engine and AI agent is welcome here.
User-agent: *
Allow: /

${aiRules}

Sitemap: ${siteUrl}/sitemap.xml
`
})
