import { BikeIcon } from '../components/ServiceArt'
import { Link } from 'react-router-dom'
import { PHARMACY_INFO as info, deliveryPath } from '../data/pharmacyData'
import { Phone, Plus } from 'lucide-react'

const questions = [
  [
    'How do I transfer a prescription?',
    'Call us with the name and phone number of your current pharmacy. We’ll check the prescription with you and explain the next steps.',
  ],
  [
    'Do you accept my insurance?',
    'We accept most major insurance plans. Call the pharmacy with your insurance card handy and we’ll check yours.',
  ],
  [
    'Can you check a kosher product for me?',
    'Yes. Tell us the brand, formulation, and any particular kosher marking you’re looking for. We can check the label and availability before you make a trip.',
  ],
  [
    'When should I visit before Shabbos?',
    'Our regular Friday hours are 10 AM to 2 PM. We’re closed on Saturdays and reopen on Sundays at 11 AM. Please call ahead for holiday hours.',
  ],
  [
    'Can I bring a QR code for a return?',
    'Please print and attach a shipping label with a barcode and seal the package before drop-off. We can’t accept QR codes. We take UPS, FedEx Ground, FedEx Express, and PUDO packages.',
  ],
]

export function AboutPage() {
  return (
    <>
      <section className="about wrap">
        <div>
          <p className="eyebrow">About Parkaid</p>
          <h1>
            Here on <em>Park Avenue.</em>
          </h1>
          <p>
            Parkaid is an independent, Jewish-owned pharmacy at 517 Park Avenue in Brooklyn. We
            serve our neighbors here at the counter, over the phone, and through free local delivery
            of over-the-counter essentials.
          </p>
          <p>
            Sometimes you just need to pick up a refill. Other days you want someone to walk you
            through a new prescription or check the kosher marking on a particular vitamin. Either
            way, we’re glad you stopped by.
          </p>
          <div className="actions">
            <a className="btn btn-solid" href={info.phoneHref}>
              <Phone size={18} />
              Call the pharmacy
            </a>
            <Link className="btn btn-outline" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
        <img
          src="/counter.webp"
          width="1536"
          height="1024"
          alt="Watercolor of a pharmacy counter with daisies and a delivery bag."
        />
      </section>
      <section className="faq" aria-labelledby="questions">
        <div className="wrap faq-row">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2 id="questions">Before you visit</h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q} <Plus aria-hidden="true" size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap delivery">
        <h2>Need something delivered?</h2>
        <Link to={deliveryPath} className="btn btn-solid">
          <BikeIcon />
          Request delivery
        </Link>
      </div>
    </>
  )
}
