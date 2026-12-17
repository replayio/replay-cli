// Replay generates personal API keys with the `ruk_` prefix and team API keys with `rwk_`
export function isPersonalApiKey(apiKey: string) {
  return apiKey.trim().startsWith("ruk_");
}
