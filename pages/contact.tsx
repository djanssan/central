import { FC } from 'react'
import Head from 'next/head'
import CalendarBooking from '~/components/General/CalendarBooking'
import ContactHeader from '~/components/Pages/Contact/Header'
import MapSection from '~/components/Pages/Contact/MapSection'
import { SEO } from '~/components/SEO'

const ContactPage: FC = () => {
  return (
    <>
      <Head>
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="preconnect" href="https://www.google.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://maps.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <SEO title="Contact" />
      <ContactHeader />
      <CalendarBooking />
      <MapSection />
    </>
  )
}

export default ContactPage
