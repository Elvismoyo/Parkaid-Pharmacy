import { barcodeRule } from '../data/pharmacyData'
import './DropOffNotice.css'

function Barcode() {
  return (
    <svg
      viewBox="0 0 36 30"
      className="barcode"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        d="M2 8V5a3 3 0 0 1 3-3h4m18 0h4a3 3 0 0 1 3 3v3M2 22v3a3 3 0 0 0 3 3h4m18 0h4a3 3 0 0 0 3-3v-3"
      />
      <path d="M7 7v16M13 7v16M16 7v16M24 7v16M29 7v16" />
      <path strokeWidth="1" d="M10 7v16m10-16v16m2-16v16m5-16v16" />
      <path className="bar-scan" strokeLinecap="round" d="M1.8 8H34.2" />
    </svg>
  )
}
export function DropOffNotice({ banner = false }: { banner?: boolean }) {
  return (
    <span className={banner ? 'barcode-notice barcode-strip' : 'barcode-notice'}>
      <Barcode />
      <span className="barcode-copy">
        {banner && <b>Package drop-offs</b>}
        <span>
          <strong>{barcodeRule}</strong> No QR codes accepted.
        </span>
      </span>
    </span>
  )
}
