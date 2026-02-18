import { PageLink } from '~/components/General/PageLink'
import { socialLinks as businessSocialLinks } from '~/config/business'

export const linkStyles = 'hover:border-b-dark-grey border-b border-transparent w-max transition-colors'

// Re-export socialLinks for backward compatibility
export const socialLinks = businessSocialLinks

export const footerColumns = [
  {
 
    items: [
      <PageLink
        key="services"
        href="/services"
        className={linkStyles}
      >
        <span>Services</span>
      </PageLink>,
      <PageLink
        key="gallery"
        href="/gallery"
        className={linkStyles}
      >
        <span>Gallery</span>
      </PageLink>,
      <PageLink
        key="booking"
        href="/contact"
        className={linkStyles}
      >
        <span>Booking</span>
      </PageLink>,
    ],
  },
  {
   
    items: [
      <PageLink
        key="contact"
        href="/contact"
        className={linkStyles}
      >
        <span>Contact Us</span>
      </PageLink>,
      <PageLink
        key="map"
        href="/contact"
        className={linkStyles}
      >
        <span>Find Us</span>
      </PageLink>,
    ],
  },
]
