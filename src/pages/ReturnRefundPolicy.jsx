import { Link } from 'react-router-dom'
import LegalContactBlock from '../components/LegalContactBlock'
import '../App.css'

export default function ReturnRefundPolicy() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Return and Refund Policy</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Return and Refund Policy</h1>
            <p className="rc-page-desc">Effective Date: 15th December 2026</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            At Gems &amp; Jewels, customer satisfaction is important to us. We offer a 48 hours
            return policy to ensure that customers have sufficient time to review their purchased
            products after delivery.
          </p>
          <p>
            Please read the following policy carefully before requesting a return or refund.
          </p>

          <h2>1. Return Period</h2>
          <p>
            Gems &amp; Jewels offers a return policy starting from the date you receive your order.
          </p>
          <p>
            Customers can request a return within India 48 hours and Outside India 48 hours of
            receiving the product.
          </p>

          <h2>2. Refund Eligibility</h2>
          <p>
            Customers are eligible for a full refund of the product price for items returned within
            the applicable within India 48 hours and Outside India 48 hours of receiving the
            product.
          </p>
          <p>
            <strong>Refund Processing Time:</strong> 10 Business Days
          </p>
          <p>
            Please note that shipping charges are excluded from the refund amount.
          </p>

          <h2>3. Open Box Delivery</h2>
          <p>
            Certain high-value products will be non-refundable. Additionally, we will have an Open
            Box Delivery policy in place to allow customers to inspect eligible products at the time
            of delivery.
          </p>
          <p>
            Delayed damage claims may not be accepted, i.e. No Refund for High Value Open Box
            Delivery.
          </p>

          <h2>4. Refund Processing</h2>
          <p>
            Once a return or refund request has been reviewed and approved, the applicable refund
            will be processed.
          </p>
          <p>
            Refunds will cover the product price, excluding shipping charges.
          </p>
          <p>
            The time taken for the refunded amount to reflect in your account may depend on the
            payment method and the processing timelines of the respective bank or payment service
            provider.
          </p>

          <h2>5. Shipping Charges</h2>
          <p>
            Original shipping charges are non-refundable and will not be included in the refund
            amount.
          </p>

          <h2>6. How to Request a Return or Refund</h2>
          <p>
            To initiate a return or refund request, customers can contact our support team using the
            contact details provided below.
          </p>
          <p>
            Please share your order details and relevant information so that our team can assist
            with the request.
          </p>

          <h2>7. Contact Us</h2>
          <p>For return, replacement or refund-related assistance, please contact:</p>
          <LegalContactBlock />

          <hr className="legal-divider" />

          <h2 id="cancellation">Cancellation Policy</h2>
          <p className="legal-effective">Effective Date: 15th December 2026</p>
          <p>
            At Gems &amp; Jewels, we aim to provide a smooth and convenient shopping experience.
            This Cancellation Policy explains how customers can request the cancellation of their
            orders.
          </p>

          <h3>1. Order Cancellation</h3>
          <p>
            Customers who wish to cancel an order are requested to contact our customer support team
            as soon as possible after placing the order.
          </p>
          <p>
            Cancellation requests will be reviewed based on the current order processing and
            shipment status.
          </p>

          <h3>2. Cancellation Before Shipment</h3>
          <p>
            Customers may request cancellation before their order has been shipped.
          </p>
          <p>
            If the cancellation request is accepted before dispatch, the order will be cancelled and
            the applicable refund will be initiated if payment has already been received.
          </p>

          <h3>3. Cancellation After Shipment</h3>
          <p>
            Once an order has been shipped, it may no longer be eligible for cancellation.
          </p>
          <p>
            In such cases, customers may refer to our Return and Refund Policy, which provides a 48
            hours return facility from the date of receipt of the product.
          </p>

          <h3>4. Refund for Cancelled Orders</h3>
          <p>
            If an order is successfully cancelled before shipment and payment has already been made,
            the applicable refund will be processed.
          </p>
          <p>
            The time required for the refund to reflect in the customer&apos;s account may depend on
            the payment method, bank and payment service provider.
          </p>

          <h3>5. How to Request Cancellation</h3>
          <p>
            To request an order cancellation, customers should contact our support team and provide
            their order details.
          </p>
          <p>
            We recommend submitting cancellation requests as early as possible to avoid delays in
            processing.
          </p>

          <h3>6. Contact Us</h3>
          <p>For order cancellation requests or assistance, please contact:</p>
          <LegalContactBlock />
        </article>
      </section>
    </div>
  )
}
