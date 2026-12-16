import { Link } from 'react-router-dom'
import {
  BRAND_LOGO,
  CALL_NUMBER,
  CALL_NUMBER_LABEL,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  onBrandLogoFallback,
} from '../data/brand'
import '../App.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src={BRAND_LOGO} alt="Gems & Jewels" onError={onBrandLogoFallback} />
          <p>
            Authentic Rudraksha, gemstones, yantras and idols —
            guided by tradition and care.
          </p>
        </div>

        <div className="footer-grid footer-grid-3">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/rudraksha">Rudraksha</Link></li>
              <li><Link to="/p/natural-jyotish-gemstones">Gemstones</Link></li>
              <li><Link to="/yantra">Yantras</Link></li>
              <li><Link to="/idols">Idols</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
              <li><Link to="/terms-of-sale">Terms and Conditions</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/shipping-policy">Shipping Policy</Link></li>
              <li><Link to="/return-and-refund-policy">Return and Refund Policy</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Reach Us</h4>
            <p className="footer-addr">
              {COMPANY_NAME}<br />
              Address: {COMPANY_ADDRESS}<br />
              Email:{' '}
              <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a><br />
              Call:{' '}
              <a href={`tel:${CALL_NUMBER}`}>{CALL_NUMBER_LABEL}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>All Rights Reserved | Copyright © Gems & Jewels</p>
      </div>
    </footer>
  )
}
