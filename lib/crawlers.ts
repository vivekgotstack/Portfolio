// Keep robots.txt and the request filter in sync. General search engines
// remain allowed. Google-Extended is a robots token only.
export const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "CCBot", "Bytespider", "Amazonbot", "Applebot-Extended",
  "Google-Extended", "Meta-ExternalAgent", "Meta-ExternalFetcher",
  "PerplexityBot", "Perplexity-User", "cohere-ai", "Diffbot",
  "YouBot", "MistralAI-User", "AI2Bot",
];
