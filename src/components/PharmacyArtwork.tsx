import { Link } from 'react-router-dom'
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Parkaid Pharmacy home">
      <img width="49" height="49" alt="" src="/parkaid.svg" />
      <span>
        Parkaid<small>Pharmacy</small>
      </span>
    </Link>
  )
}
export function StreetScene() {
  return (
    <div
      className="street-scene"
      role="img"
      aria-label="Illustration of the brick Parkaid storefront at 517 Park Avenue, with the blue and green cross, a glass door on the right and a delivery e-bike outside."
    >
      <div className="street-frame">
        <img
          width="1536"
          height="1024"
          className="street-day"
          loading="eager"
          alt=""
          src="/park-avenue.webp"
        />
        <img
          width="1536"
          height="1024"
          className="street-night"
          loading="eager"
          alt=""
          src="/park-evening.webp"
        />
        <i className="glow" />
        <i className="bike-light" />
        <i className="glass-light" />
        <i className="leaf" />
        <i className="leaf two" />
      </div>
    </div>
  )
}
