import { FC } from 'react'
import Head from 'next/head'
import CalendarBooking from '~/components/General/CalendarBooking'
import MapSection from '~/components/Pages/Contact/MapSection'
import ContactHeader from '~/components/Pages/Contact/Header'
import { SEO } from '~/components/SEO'

const BookingPage: FC = () => {
  return (
    <>
      <Head>
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="preconnect" href="https://www.google.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://maps.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <SEO title="Booking" />
      <CalendarBooking />
      <MapSection />
      <ContactHeader />
    </>
  )
}

export default BookingPage
