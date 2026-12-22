// Turn away AI crawlers that say who they are (the ones robots.txt asks to stay out of /patangbaaz/).
const AI = /GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|Google-Extended|GoogleOther|Applebot-Extended|CCBot|PerplexityBot|Perplexity-User|Bytespider|meta-externalagent|Meta-ExternalFetcher|FacebookBot|Amazonbot|cohere-ai|cohere-training-data-crawler|Diffbot|YouBot|DuckAssistBot|MistralAI-User|AI2Bot|Ai2Bot-Dolma|omgili|Timpibot|ImagesiftBot|PetalBot|Kangaroo Bot|img2dataset|Scrapy|python-requests|aiohttp|HeadlessChrome/i;

export default async (request, context) => {
  const ua = request.headers.get('user-agent') || '';
  if (AI.test(ua)) return new Response('Access denied.', { status: 403, headers: { 'content-type': 'text/plain' } });
  const res = await context.next();
  res.headers.set('X-Robots-Tag', 'noai, noimageai');
  return res;
};

// The policy pages and app-ads.txt stay open: Google Play and AdMob must be able to read them.
export const config = {
  path: ['/patangbaaz', '/patangbaaz/*'],
  excludedPath: ['/patangbaaz/privacy.html', '/patangbaaz/terms.html', '/patangbaaz/delete-data.html', '/patangbaaz/app-ads.txt'],
};
