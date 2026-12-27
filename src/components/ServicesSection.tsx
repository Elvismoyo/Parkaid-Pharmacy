import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link } from 'react-router-dom'
import { Plus, X, Phone, Mail } from 'lucide-react'
import { SERVICES_DATA as services, barcodeRule } from '../data/pharmacyData'

import { ServiceArt, BikeIcon } from './ServiceArt'
import { DropOffNotice } from './DropOffNotice'

export function ServicesSection() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, select] = useState(0)
  const service = services[active]
  function open(index: number) {
    flushSync(() => select(index))
    dialog.current?.showModal()
  }
  return (
    <section id="services" className="services" aria-labelledby="services-title" tabIndex={-1}>
      <DropOffNotice banner />
      <div className="wrap">
        <div className="section-head">
          <h2 id="services-title">Our services</h2>
        </div>
        <div className="service-grid">
          {services.map((s, i) => (
            <button
              type="button"
              aria-label={s.title}
              aria-description={
                s.id === 'access-points'
                  ? s.summary + ' ' + barcodeRule + ' No QR codes accepted.'
                  : s.summary
              }
              aria-haspopup="dialog"
              key={s.id}
              id={s.id}
              className="service"
              onClick={() => open(i)}
            >
              <ServiceArt id={s.id} />
              <span className="more">
                <Plus size={19} aria-hidden="true" />
              </span>
              <strong>{s.title}</strong>
              <span className="service-blurb">{s.summary}</span>
              {s.id === 'access-points' && (
                <span className="package-label">Barcoded labels only</span>
              )}
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="popup service-popup"
        aria-labelledby="service-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <div className="pop-inside">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="close"
            aria-label="Close service details"
          >
            <X size={22} />
          </button>
          <ServiceArt id={service.id} />
          <h2 id="service-title">{service.title}</h2>
          {service.id === 'access-points' && <DropOffNotice />}
          <p className="service-details">{service.details}</p>
          <p className="service-note">{service.note}</p>
          {service.href.startsWith('tel:') ? (
            <a className="btn btn-solid" href={service.href}>
              <Phone size={18} aria-hidden="true" />
              {service.action}
            </a>
          ) : (
            <Link
              className="btn btn-solid"
              to={service.href}
              onClick={() => dialog.current?.close()}
            >
              {service.id === 'otc-delivery' ? <BikeIcon /> : <Mail size={18} />}
              {service.action}
            </Link>
          )}
        </div>
      </dialog>
    </section>
  )
}
