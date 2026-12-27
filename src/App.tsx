import { useEffect, useLayoutEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { contactConfig } from './data/publicConfig'
import { PHARMACY_INFO } from './data/pharmacyData'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (key !== 'default') document.querySelector('main')?.focus({ preventScroll: true })
    }
  }, [key, pathname, hash])
  useEffect(() => {
    const prefix = pathname.startsWith('/about')
      ? 'About us | '
      : pathname.startsWith('/contact')
        ? 'Contact & delivery | '
        : ''
    document.title = prefix + 'Parkaid Pharmacy | 517 Park Avenue, Brooklyn'
  }, [pathname])
  return null
}

function Contact() {
  const config = contactConfig(
    window.location.hostname,
    import.meta.env.VITE_RECAPTCHA_SITE_KEY,
    import.meta.env.VITE_CONTACT_URL,
  )
  if (!config) return <ContactPage />
  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={config.siteKey}
      container={{ element: 'contact-captcha', parameters: { badge: 'inline' } }}
    >
      <ContactPage endpoint={config.endpoint} />
    </GoogleReCaptchaProvider>
  )
}
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <ScrollManager />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Pharmacy',
          name: PHARMACY_INFO.name,
          url: 'https://parkaidpharmacy.com/',
          telephone: PHARMACY_INFO.phoneHref.slice(4),
          address: {
            '@type': 'PostalAddress',
            streetAddress: '517 Park Avenue',
            addressLocality: 'Brooklyn',
            addressRegion: 'NY',
            postalCode: '11205',
            addressCountry: 'US',
          },
          openingHours: ['Mo-Th 10:00-19:00', 'Fr 10:00-14:00', 'Su 11:00-17:00'],
        })}
      </script>
    </>
  )
}
