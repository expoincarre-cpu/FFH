/* eslint-disable @next/next/no-img-element */
import type { Business } from '@/content/types'
import type { Locale } from '@/i18n/config'

/**
 * Company logo. Original colours on white grounds; the all-white version on
 * dark or photographic grounds (dark theme, green sections, image sections) —
 * the switch is done in CSS so it follows the theme without a re-render.
 * Falls back to the company name set in the display face when no logo exists.
 */
export function CompanyLogo({
  business,
  locale,
  size = 'm',
  className = '',
}: {
  business: Pick<Business, 'name' | 'logo'>
  locale: Locale
  size?: 's' | 'm' | 'l'
  className?: string
}) {
  return (
    <span className={`company-logo company-logo--${size} ${className}`}>
      {business.logo ? (
        <>
          <img className="company-logo__img company-logo__img--color" src={business.logo.src} alt={business.logo.alt[locale]} decoding="async" />
          {business.logo.onDark && (
            <img className="company-logo__img company-logo__img--white" src={business.logo.onDark} alt={business.logo.alt[locale]} decoding="async" />
          )}
        </>
      ) : (
        <span className="company-logo__name">{business.name}</span>
      )}
    </span>
  )
}
