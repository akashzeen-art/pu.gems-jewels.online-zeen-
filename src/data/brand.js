export const BRAND_NAME = 'Gems & Jewels'
export const BRAND_LOGO = 'https://gems.b-cdn.net/gems-and-jewels-logo.png'
export const PRELOADER_LOGO = 'https://gems.b-cdn.net/gems_and_jewels.webp'
export const INDIA_FLAG = 'https://gems.b-cdn.net/india.svg'
export const COMPANY_NAME = 'Zeen Digital Solutions LLP'
export const CALL_NUMBER = '+918929836907'
export const CALL_NUMBER_LABEL = '+91 89298 36907'
export const COMPANY_EMAIL = 'reetesh.kumar@zeendigital.com'
export const COMPANY_ADDRESS =
  '418, 4th Floor SPAZE I Tech Park, Sohna Road, Sector 49, Gurugram, Haryana, 122018'

/**
 * Image onError → brand logo once. If the logo itself fails, stop (no loop).
 */
export function onBrandLogoFallback(event) {
  const img = event?.currentTarget || event?.target
  if (!img || typeof img !== 'object') return
  if (img.dataset?.fallbackApplied === '1' || img.getAttribute?.('src') === BRAND_LOGO) {
    img.onerror = null
    try {
      img.removeAttribute('src')
    } catch {
      /* ignore */
    }
    img.alt = img.alt || BRAND_NAME
    img.style.visibility = 'hidden'
    return
  }
  if (img.dataset) img.dataset.fallbackApplied = '1'
  img.src = BRAND_LOGO
}
