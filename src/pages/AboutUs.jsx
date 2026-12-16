import { Link } from 'react-router-dom'
import {
  CALL_NUMBER,
  CALL_NUMBER_LABEL,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
} from '../data/brand'
import '../App.css'

export default function AboutUs() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>About Us</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">About Us</h1>
            <p className="rc-page-desc">Welcome to Gems &amp; Jewels</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            Gems &amp; Jewels is an online retail platform operated by {COMPANY_NAME}, focused on
            offering gemstones, Rudraksha, Yantras, and spiritual products and services.
          </p>
          <p>
            Our objective is to bring a diverse range of traditional, spiritual, and
            gemstone-related offerings together on one convenient online platform. We aim to make
            these products and services accessible to customers through a simple shopping
            experience, transparent business practices, and reliable customer support.
          </p>
          <p>
            We understand that customers look for convenience, clear product information, and trust
            when purchasing online. At Gems &amp; Jewels, we strive to provide a smooth and
            dependable shopping experience while helping customers explore products according to
            their individual interests and preferences.
          </p>

          <h2>Who We Are</h2>
          <p>
            Gems &amp; Jewels is a digital commerce platform established to serve customers
            interested in gemstones, traditional spiritual products, and related services.
          </p>
          <p>
            Operated by {COMPANY_NAME}, our business focuses on providing customers with access to
            a variety of products and services through our website.
          </p>
          <p>
            We are committed to maintaining transparency in our business operations, providing
            relevant product information, offering convenient payment options, and assisting
            customers throughout their purchasing journey.
          </p>

          <h2>Our Business Overview</h2>
          <p>Gems &amp; Jewels offers products and services across the following categories:</p>

          <h3>1. Rudraksha</h3>
          <p>
            We offer a selection of Rudraksha products for customers interested in traditional,
            cultural, and spiritual practices.
          </p>

          <h3>2. Gemstones</h3>
          <p>
            Our platform features a variety of gemstones for personal interest, traditional use,
            and gifting purposes.
          </p>

          <h3>3. Yantras</h3>
          <p>
            We provide access to traditional Yantras associated with spiritual and religious
            practices.
          </p>

          <h3>4. Idols</h3>
          <h3 className="legal-subhead">1. Bronze Idols</h3>
          <p>
            Explore our collection of bronze God Idols, crafted with traditional appeal and
            timeless elegance. Ideal for home temples, daily worship, and spiritual décor.
          </p>
          <h3 className="legal-subhead">2. Brass Idols</h3>
          <p>
            Discover beautifully designed brass God Idols that reflect traditional Indian
            craftsmanship. Suitable for pooja spaces, home decor, festive occasions, and gifting.
          </p>
          <h3 className="legal-subhead">3. Silver Idols</h3>
          <p>
            Our collection of silver God Idols brings together elegance and traditional
            significance. These idols are ideal for home temples, religious ceremonies, special
            occasions, and meaningful gifts.
          </p>

          <h2>Our Mission</h2>
          <p>
            Our mission is to make Gemstones, Rudraksha, Yantras, and related services accessible
            through a convenient and customer-friendly online platform.
          </p>
          <p>
            We aim to achieve this by providing clear product information, a straightforward
            purchasing process, convenient payment facilities, and responsive customer assistance.
          </p>

          <h2>Our Vision</h2>
          <p>
            Our vision is to establish Gems &amp; Jewels as a reliable online destination for
            gemstones, Rudraksha, Yantras, and spiritual services.
          </p>
          <p>
            We aspire to build long-term customer relationships through transparent business
            practices, consistent service quality, and continuous improvements in our online
            shopping experience.
          </p>

          <h2>Our Core Values</h2>
          <ul>
            <li>
              <strong>Trust and Transparency:</strong> We believe in maintaining clear
              communication and transparent business practices throughout the customer journey.
            </li>
            <li>
              <strong>Customer Satisfaction:</strong> We value our customers and strive to provide
              timely assistance with product enquiries, orders, payments, and other concerns.
            </li>
            <li>
              <strong>Convenience:</strong> We aim to make browsing, selecting, and purchasing
              products simple and accessible through our website.
            </li>
            <li>
              <strong>Reliability:</strong> We are committed to providing a dependable shopping
              experience through clear policies and responsible business operations.
            </li>
          </ul>

          <h2>Why Choose Gems &amp; Jewels?</h2>
          <ul>
            <li>
              <strong>Diverse Product Categories:</strong> Explore gemstones, Rudraksha, Yantras,
              and spiritual services on one platform.
            </li>
            <li>
              <strong>Convenient Online Experience:</strong> Browse offerings and place orders
              through our website.
            </li>
            <li>
              <strong>Multiple Payment Options:</strong> Complete purchases using the available
              payment methods offered at checkout.
            </li>
            <li>
              <strong>Customer Assistance:</strong> Get support for product enquiries, payments,
              orders, shipping, and refunds.
            </li>
            <li>
              <strong>Transparent Policies:</strong> We provide clear information regarding our{' '}
              <Link to="/terms-of-sale">Terms and Conditions</Link>,{' '}
              <Link to="/privacy-policy">Privacy Policy</Link>,{' '}
              <Link to="/shipping-policy">Shipping Policy</Link>,{' '}
              <Link to="/return-and-refund-policy">Return and Refund Policy</Link>, and Cancellation
              Policy.
            </li>
          </ul>

          <h2>Our Commitment to Customers</h2>
          <p>
            At Gems &amp; Jewels, we believe that customer trust is essential to building a
            sustainable business.
          </p>
          <p>
            We strive to provide accurate and relevant product information, a convenient ordering
            process, secure payment experiences through available payment service providers, and
            customer support whenever assistance is required.
          </p>
          <p>
            We continuously work towards improving our website, product offerings, and customer
            service to make the overall shopping experience more convenient and reliable.
          </p>

          <h2>Business Information</h2>
          <p>
            <strong>Website Name:</strong> Gems &amp; Jewels
          </p>
          <p>
            <strong>Registered Business Name:</strong> {COMPANY_NAME}
          </p>
          <p>
            <strong>Business Type:</strong> Online Retail – Gemstones, Rudraksha, Yantras, and
            Spiritual Products and Services.
          </p>

          <h2>Contact Us</h2>
          <p>
            For product enquiries, order-related questions, payment assistance, or any other
            support, please contact our team:
          </p>
          <p>
            <strong>Company Name:</strong> {COMPANY_NAME}
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
          </p>
          <p>
            <strong>Contact Number:</strong>{' '}
            <a href={`tel:${CALL_NUMBER}`}>{CALL_NUMBER_LABEL}</a>
          </p>
          <p>
            <strong>Registered Office Address:</strong> {COMPANY_ADDRESS}
          </p>
          <p>Thank you for choosing Gems &amp; Jewels.</p>
          <p>We appreciate your trust and look forward to serving you.</p>
        </article>
      </section>
    </div>
  )
}
