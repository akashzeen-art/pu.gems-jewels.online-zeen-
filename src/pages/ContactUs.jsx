import { Link } from 'react-router-dom'
import { CALL_NUMBER, CALL_NUMBER_LABEL } from '../data/brand'
import '../App.css'

export default function ContactUs() {
  return (
    <div className="contact-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Contact Us</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Contact Us</h1>
            <p className="rc-page-desc">
              Reach Gems & Jewels for product orders, puja services, and consultation enquiries.
            </p>
          </div>
        </div>
      </div>

      <section className="contact-section">
        <div className="contact-card">
          <h2>Company</h2>
          <p className="contact-company">Zeen Digital Solutions LLP</p>

          <div className="contact-rows">
            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">📍</span>
              <div>
                <h3>Address</h3>
                <p>
                  418, 4th Floor SPAZE I Tech Park, Sohna Road, Sector 49,
                  Gurugram, Haryana, 122018
                </p>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">✉️</span>
              <div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:reetesh.kumar@zeendigital.com">
                    reetesh.kumar@zeendigital.com
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-icon" aria-hidden="true">📞</span>
              <div>
                <h3>Call</h3>
                <p>
                  <a href={`tel:${CALL_NUMBER}`}>{CALL_NUMBER_LABEL}</a>
                </p>
              </div>
            </div>

          </div>

          <div className="contact-actions">
            <a className="pd-btn pd-btn-outline" href={`tel:${CALL_NUMBER}`}>
              Call Us
            </a>
            <Link to="/consultation" className="pd-btn pd-btn-solid">
              Speak with Panditji
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
