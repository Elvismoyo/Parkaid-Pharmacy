// Both endpoints are public, absolute HTTPS URLs supplied at build time.
export function publicEndpoint(value?: string) {
  if (!value?.trim()) return
  try {
    const url = new URL(value.trim())
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch {
    // Invalid configuration uses the same fallback as a missing URL.
  }
}

export function contactConfig(host: string, configuredKey?: string, configuredUrl?: string) {
  // Local builds and preview hosts must never send a message, even with a populated .env.
  if (host !== 'parkaidpharmacy.com' && host !== 'www.parkaidpharmacy.com') return
  const siteKey = configuredKey?.trim()
  const endpoint = publicEndpoint(configuredUrl)
  if (siteKey && endpoint) return { siteKey, endpoint }
}
