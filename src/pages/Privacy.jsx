import { company } from '../data/company.js';
import './Marketing.css';

// ⚠ Plain-language starter notice. Have it reviewed against the Digital
// Personal Data Protection Act, 2023 and your actual data practices.
export default function Privacy() {
  return (
    <article className="container">
      <div className="guide">
        <h1>Privacy Policy</h1>
        <p className="guide__meta">{company.legalName} · Last updated 18 December 2026</p>

        <h2>What we collect</h2>
        <p>When you fill in a form on this website (contact, free estimate, demo or custom request) we collect the details you enter: typically your name, phone number, email, business name and requirement. We also record which page and campaign brought you to the site (for example a Google or Instagram ad), so we can measure which marketing works.</p>
        <p>If analytics is enabled, Google Analytics may collect usage information such as pages visited, device type and approximate location, using cookies.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry by phone, WhatsApp or email and prepare a quote.</li>
          <li>To provide and support software you buy from us.</li>
          <li>To improve our website and marketing.</li>
        </ul>
        <p>We do not sell your personal data. We only send you marketing messages if you have asked us to or subscribed, and you can opt out at any time.</p>

        <h2>Sharing</h2>
        <p>We use service providers to run this website and our communication tools (for example hosting, database, analytics and WhatsApp/email services). They process data only on our instructions.</p>

        <h2>Retention</h2>
        <p>Enquiry data is kept for as long as needed to respond and follow up, and deleted or anonymised when no longer needed, unless the law requires us to keep it.</p>

        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete your personal data, or withdraw consent for marketing, by contacting us{company.email ? <> at <a href={`mailto:${company.email}`}>{company.email}</a></> : ' through the contact page'}.</p>
      </div>
    </article>
  );
}
