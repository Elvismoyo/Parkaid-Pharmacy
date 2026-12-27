import { useRef, useState, useEffect } from 'react'
import { PHARMACY_INFO as info } from '../data/pharmacyData'
import { brooklynHours } from '../data/hours'
import { Clock3, ChevronDown, X, Phone } from 'lucide-react'

function useHours() {
  const [result, setResult] = useState(() => brooklynHours(new Date()))
  useEffect(() => {
    const update = () => setResult(brooklynHours(new Date()))
    const interval = setInterval(update, 15000)
    window.addEventListener('focus', update)
    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', update)
    }
  }, [])
  return result
}

export function Hours() {
  const { today, open, next } = useHours()
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        type="button"
        className="fact hours-button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-controls="hours-dialog"
        title="See all pharmacy hours"
      >
        <Clock3 aria-hidden="true" />
        <span>
          <strong>
            Today’s hours <ChevronDown aria-hidden="true" size={17} />
          </strong>
          <span>
            {today.time === 'Closed' ? 'Closed today' : today.time.replaceAll(' ', '\u00a0')}
          </span>
        </span>
      </button>
      <dialog
        ref={dialog}
        id="hours-dialog"
        className="popup"
        aria-labelledby="hours-name"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <div className="pop-inside">
          <button
            type="button"
            className="close"
            onClick={() => dialog.current?.close()}
            aria-label="Close pharmacy hours"
          >
            <X size={22} />
          </button>
          <p className="eyebrow">Park Avenue · Brooklyn</p>
          <h2 id="hours-name">Pharmacy hours</h2>
          <p className="today-message">{open ? next : 'Closed · ' + next}</p>
          <dl className="week">
            {info.hours.map((d) => (
              <div key={d.day} className={d.day === today.day ? 'highlight' : ''}>
                <dt>
                  {d.day}
                  {d.day === today.day ? ' (today)' : ''}
                </dt>
                <dd>{d.time}</dd>
              </div>
            ))}
          </dl>
          <p className="quiet">
            Regular hours in New York time. Please call ahead for holiday hours.
          </p>
          <a href={info.phoneHref} className="btn btn-solid">
            <Phone size={17} />
            Call {info.phoneDisplay}
          </a>
        </div>
      </dialog>
    </>
  )
}
