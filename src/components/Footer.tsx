import { PHARMACY_INFO as info, deliveryPath } from '../data/pharmacyData'
import { Link } from 'react-router-dom'
import { Wordmark } from './PharmacyArtwork'
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="columns">
          <div className="col-brand">
            <Wordmark />
            <a href={info.mapsUrl} target="_blank" rel="noreferrer">
              517 Park Avenue
              <br />
              Brooklyn, NY 11205
            </a>
          </div>
          <div className="col-contact">
            <h3>Get in touch</h3>
            <a href={info.phoneHref}>Call {info.phoneDisplay}</a>
            <span>Fax {info.faxDisplay}</span>
            <a href={'mailto:' + info.email}>{info.email.toLowerCase()}</a>
          </div>
          <div className="col-hours">
            <h3>Regular hours</h3>
            <dl>
              {[0, 4, 5, 6].map((i) => (
                <div key={i}>
                  <dt>{i === 0 ? 'Mon – Thu' : info.hours[i].day}</dt>
                  <dd>{info.hours[i].time}</dd>
                </div>
              ))}
            </dl>
            <span>Please call for holiday hours.</span>
          </div>
          <div className="col-links">
            <h3>Quick links</h3>
            <Link to="/#services">Our services</Link>
            <Link to={deliveryPath}>Request delivery</Link>
            <Link to="/about">About us</Link>
            <Link to="/#reviews">Google reviews</Link>
            <Link to="/contact">Contact us</Link>
          </div>
        </div>
        <div className="end">
          <span>© {new Date().getFullYear()} Parkaid Pharmacy</span>
          <span>Brooklyn, New York</span>
        </div>
      </div>
    </footer>
  )
}
