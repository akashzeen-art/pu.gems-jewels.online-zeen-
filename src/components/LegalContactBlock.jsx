import {
  CALL_NUMBER,
  CALL_NUMBER_LABEL,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
} from '../data/brand'

/** Shared contact footer for policy pages — always Zeen Digital. */
export default function LegalContactBlock() {
  return (
    <div className="legal-contact">
      <p>
        <strong>Company Name:</strong> {COMPANY_NAME}
      </p>
      <p>
        <strong>Email:</strong>{' '}
        <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
      </p>
      <p>
        <strong>Phone:</strong>{' '}
        <a href={`tel:${CALL_NUMBER}`}>{CALL_NUMBER_LABEL}</a>
      </p>
      <p>
        <strong>Address:</strong> {COMPANY_ADDRESS}
      </p>
    </div>
  )
}
