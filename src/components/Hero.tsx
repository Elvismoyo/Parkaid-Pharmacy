import { BikeIcon } from './ServiceArt'
import { Link } from 'react-router-dom'
import { MapPin, Map as FoldedMap, Phone } from 'lucide-react'
import { PHARMACY_INFO as info, deliveryPath } from '../data/pharmacyData'
import { StreetScene } from './PharmacyArtwork'
import { Hours } from './Hours'
export function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <StreetScene />
        <div className="wrap hero-content">
          <div className="hero-copy">
            <p className="eyebrow town">
              <MapPin size={17} aria-hidden="true" />
              Park Avenue · Brooklyn, NY
            </p>
            <h1 id="hero-title">
              Your neighborhood
              <br />
              <em>
                pharmacy.
                <svg viewBox="0 0 340 24" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 16C89 0 237 0 337 15C255 9 143 5 25 18L11 18L20 16L2 19Z" />
                </svg>
              </em>
            </h1>
            <p className="lead">
              Call for a refill, ask about kosher remedies, or get free local delivery of
              <span style={{ whiteSpace: 'nowrap' }}>over-the-counter</span> essentials.
            </p>
            <div className="actions">
              <Link className="btn btn-solid" to={deliveryPath}>
                <BikeIcon />
                Request delivery
              </Link>
              <a className="btn btn-outline" href={info.mapsUrl} target="_blank" rel="noreferrer">
                <FoldedMap size={19} aria-hidden="true" />
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="quick" id="visit" aria-label="Plan your visit">
        <div className="wrap facts">
          <a className="fact" href={info.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" />
            <span>
              <strong>Visit us</strong>
              <span>{info.address}</span>
            </span>
          </a>
          <Hours />
          <a className="fact" href={info.phoneHref}>
            <Phone aria-hidden="true" />
            <span>
              <strong>Call the pharmacy</strong>
              <span>{info.phoneDisplay}</span>
            </span>
          </a>
        </div>
      </section>
    </>
  )
}
