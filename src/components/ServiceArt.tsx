import type { ServiceItem } from '../data/pharmacyData'
import './ServiceArt.css'

// The small interface icon and the illustrated courier both have the rear box
// and low-slung battery of the Park Avenue delivery bike.
export function BikeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 25"
      width="26"
      height="22"
      className="bike-glyph"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="6.7" cy="17.8" r="5.1" />
      <circle cx="25.6" cy="17.8" r="5.1" />
      <path d="m6.7 17.8 6.1-8.2 8-3 4.8 11.2M14.6 17.8H6.7m8 0L11.6 6.7M10 6.5h4.3M21 7l-1.5-4.5H16M2 4h5.5v5H2Z" />
      <path fill="currentColor" stroke="none" d="m19.6 9-4.1 5h2.1l-1 4.6 4.5-6h-2.4L20.5 9Z" />
    </svg>
  )
}

function Spark({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className="s-spark"
        fill="var(--gold)"
        stroke="none"
        d="M0-8Q1.2-1.1 7 0Q1.1 1 0 8Q-1 1-7 0Q-1-1 0-8Z"
      />
    </g>
  )
}

function Prescription() {
  return (
    <>
      <Spark x={79} y={17} />
      <g className="s-bottle">
        <rect x="22" y="21" width="40" height="52" rx="7" fill="#ed9843" />
        <path d="M29 30v35" stroke="#ffc974" strokeWidth="4" />
        <rect x="20" y="11" width="44" height="14" rx="4" fill="#83d2b0" />
        <path d="M27 15v6m6-6v6m6-6v6m6-6v6m6-6v6m6-6v6" stroke="#267165" strokeWidth="1.6" />
        <path fill="#fffcf0" d="M22 36h40v27H22Z" />
        <path d="M34 55V42h5a4 4 0 0 1 0 8h-5m5 0 10 10m-8 0 8-8" strokeWidth="2.85" />
      </g>
      <g transform="translate(71 59) rotate(36)">
        <g className="s-pill">
          <rect x="-9" y="-18" width="18" height="36" rx="9" fill="#fffdf6" />
          <path fill="#56a9f7" d="M-9 0v-9a9 9 0 0 1 18 0v9Z" />
          <path stroke="#fff" d="M-4-9q0-4 4-4" strokeWidth="2" />
        </g>
      </g>
    </>
  )
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 58)`}>
      <circle r="15" fill="#fcf9ed" strokeWidth="4.5" />
      <g className="s-spokes" stroke="#87ada7" strokeWidth="1.7">
        <path d="M-12 0h24M0-12v24m-8.5-3.5 17-17m-17 0 17 17" />
      </g>
      <circle r="2.4" fill="#f6c45b" strokeWidth="1.7" />
    </g>
  )
}

function Courier() {
  return (
    <>
      <path className="s-speed" d="M1 23h7M2 31h4" stroke="var(--small-ink)" strokeWidth="2.5" />
      <g className="s-courier">
        <Wheel x={24} />
        <Wheel x={82} />
        <path stroke="var(--small-ink)" d="M9 39h27l6 6M82 58 67 19H56" strokeWidth="3.2" />
        <path d="m24 58 18-21 28-9-18 30H24L42 37 39 28" strokeWidth="5.8" />
        <path d="m24 58 18-21 28-9-18 30H24L42 37 39 28" stroke="#27be90" strokeWidth="2.4" />
        <rect
          x="54"
          y="34"
          width="10"
          height="25"
          rx="3"
          fill="#1d4947"
          transform="rotate(32 59 46.5)"
        />
        <path d="m61 39-6 8h4l-3 7 7-9h-4Z" fill="#ffdb72" stroke="none" />
        <path stroke="var(--small-ink)" d="M34 28h12m10-9h6" strokeWidth="4.8" />
        <circle cx="50" cy="58" r="4" fill="#ffe5a2" />
        <rect x="12" y="17" width="25" height="21" rx="3" fill="#ffe4a2" />
        <path d="M12 22h25M21 29h7m-3.5-3.5v7" strokeWidth="2.25" />
        <path d="M77 36h3" stroke="#f1ad24" strokeWidth="4" />
        <path
          className="s-lamp"
          d="M84 32l8-3m-7 7h10m-11 4 8 3"
          stroke="#ecab34"
          strokeWidth="2.2"
        />
      </g>
    </>
  )
}

function Wellness() {
  return (
    <>
      <Spark x={21} y={21} />
      <rect x="32" y="18" width="44" height="55" rx="10" fill="#fbfcf3" />
      <path d="M32 36h44v26H32Z" fill="#b8e9ca" />
      <path d="M57 42h12m-11 6h8m-10 6h12" stroke="#367e65" strokeWidth="2.2" />
      <rect x="33" y="10" width="42" height="13" rx="3.5" fill="#47bd97" />
      <path d="M40 15h19" stroke="#b8f1d9" strokeWidth="2.6" />
      <g className="s-leaves">
        <path fill="#7ed481" d="M38 69Q10 70 10 45q26 0 28 24Z" />
        <path fill="#44c18a" d="M38 69Q25 45 50 33q12 25-12 36Z" />
        <path d="M22 56 38 69l6-21" strokeWidth="2.15" />
      </g>
      <g fill="#ffc95a">
        <ellipse cx="78" cy="66" rx="11.5" ry="7" transform="rotate(-19 78 66)" />
        <path d="m73 61 9 10" strokeWidth="2" />
      </g>
    </>
  )
}

function Supplies() {
  return (
    <>
      <Spark x={84} y={28} />
      <path stroke="var(--small-ink)" d="M43 64c0 18 38 18 38-1V49" fill="none" />
      <path d="M70 48h7" stroke="#76beeb" strokeWidth="5" />
      <rect x="77" y="44" width="8" height="12" rx="2" fill="#fff6db" />
      <path fill="#a3dafa" d="M39 56h8v11h-8Z" />
      <path
        fill="#fcfcf4"
        d="M21 22q0-9 10-9h4C35 2 51 2 51 13h5q10 0 10 9v30q0 9-10 9H31q-10 0-10-9Z"
      />
      <circle cx="43" cy="13" r="2.7" stroke="none" fill="#28675c" />
      <path d="M22.5 33q10-6 21 0t21 0v18q0 8-8 8H31q-8 0-8-8Z" fill="#86d3f6" stroke="none" />
      <path d="M28 25h6m-6 7h4m-4 7h6m-6 7h4" strokeWidth="2" />
      <g className="s-drop">
        <path d="M47 25c-2.3 4-10 12-10 17a10 10 0 0 0 20 0c0-5-7.6-13-10-17Z" fill="#4b9cec" />
        <path d="M42 43q0 4 4 4" strokeWidth="2.6" stroke="#effbff" />
      </g>
    </>
  )
}

function Consult() {
  return (
    <>
      <path
        className="s-chat"
        d="M56 33h21q14 0 14 14v4q0 9-10 13l3 11-15-9H54q-13 0-13-14v-5q0-14 15-14Z"
        fill="#8fc7fc"
      />
      <path
        d="M29 12h22q17 0 17 18v4q0 18-17 18H37L20 63l3-12Q11 47 11 34v-4q0-18 18-18Z"
        fill="#9de1c7"
      />
      <path d="M36 20h8v8h8v8h-8v8h-8v-8h-8v-8h8Z" strokeWidth="2.3" fill="#fffdf0" />
      <g fill="#1a5049" stroke="none">
        {[0, 1, 2].map((i) => (
          <circle key={i} className="s-dot" cx={62 + 9 * i} cy="56" r="2.5" />
        ))}
      </g>
      <Spark x={82} y={16} />
    </>
  )
}

function Parcel() {
  return (
    <>
      <path d="m17 25 35-14 35 14v37L52 76 17 62Z" fill="#eb9a49" />
      <path d="m17 25 35 14v37L17 62Z" fill="#ffca7c" />
      <path d="M17 25 52 11 87 25 52 39Z" fill="#ffdfa3" />
      <path d="m31.5 19 12-4 34 14v13l-11 4V33Z" fill="#63c8a5" strokeWidth="2" />
      <g transform="translate(22 37) skewY(21)">
        <rect width="25" height="17" rx="2" fill="#fffdf4" strokeWidth="1.7" />
        <path d="M4 3v11m4-11v11m4-11v11m6-11v11m3-11v11" strokeWidth="1.7" />
        <path className="s-scan" d="M-3 4h31" stroke="#e9472d" strokeWidth="2.8" />
      </g>
      <path d="m61 64 10-4" strokeWidth="2.2" />
      <Spark x={12} y={13} />
    </>
  )
}

const art = {
  prescriptions: Prescription,
  'otc-delivery': Courier,
  wellness: Wellness,
  'iv-supplies': Supplies,
  pharmacist: Consult,
  'access-points': Parcel,
}
export function ServiceArt({ id }: { id: ServiceItem['id'] }) {
  const Drawing = art[id]
  return (
    <svg
      className="service-art"
      viewBox="0 0 104 84"
      fill="none"
      stroke="var(--outline)"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse
        cx="52"
        cy="75"
        rx="39"
        ry="3.6"
        fill="var(--brand)"
        fillOpacity=".14"
        stroke="none"
      />
      <Drawing />
    </svg>
  )
}
