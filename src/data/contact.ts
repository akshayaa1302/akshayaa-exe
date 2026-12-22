// These are deliberately blank until you provide the public-safe details.
// Only put information here that you are comfortable making public.
export const contact = {
  email: '',
  linkedin: '',
  github: '',
}

export function publicEmail(value: string) {
  return /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value.trim()) ? value.trim() : ''
}

export function publicProfileUrl(value: string, domain: 'linkedin.com' | 'github.com') {
  try {
    const url = new URL(value)
    const validDomain = url.hostname === domain || url.hostname === `www.${domain}`
    return url.protocol === 'https:' && validDomain && !url.username && !url.password && url.pathname.length > 1 ? url.href : ''
  } catch {
    return ''
  }
}
