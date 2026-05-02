import LegalLayout from '../../../components/legal/LegalLayout';

export const metadata = { title: 'Disclaimer — TripReview.ae' };

export default function DisclaimerPage() {
  return (
    <LegalLayout title="Disclaimer" lastUpdated="07-04-2026" breadcrumb="Disclaimer">
      <p>TripReview.ae is an independent platform that provides <strong>user-generated reviews and information about travel-related services and experiences in the UAE</strong>.</p>

      <h2>No Direct Service Provision</h2>
      <p>TripReview does <strong>not provide, operate, or control</strong> any of the services listed on the platform, including:</p>
      <ul>
        <li>tours and activities</li>
        <li>car rentals</li>
        <li>transportation services</li>
        <li>attractions or experiences</li>
      </ul>
      <p>All services are offered by third-party providers.</p>

      <h2>Accuracy of Information</h2>
      <p>While we aim to provide useful and up-to-date information:</p>
      <ul>
        <li>Reviews are submitted by users</li>
        <li>Experiences may vary</li>
        <li>Information may change over time</li>
      </ul>
      <p>TripReview does <strong>not guarantee the accuracy, completeness, or reliability</strong> of any content.</p>

      <h2>User Responsibility</h2>
      <p>Users are responsible for:</p>
      <ul>
        <li>verifying details before booking</li>
        <li>confirming pricing, availability, and policies with providers</li>
        <li>making independent decisions</li>
      </ul>
      <p>We strongly recommend checking multiple sources before making a booking.</p>

      <h2>Limitation of Liability</h2>
      <p>TripReview.ae is not responsible for:</p>
      <ul>
        <li>service quality issues</li>
        <li>booking disputes</li>
        <li>financial losses</li>
        <li>damages resulting from third-party services</li>
      </ul>
      <p>Any issues should be resolved directly with the service provider.</p>

      <h2>External Links</h2>
      <p>TripReview.ae may contain links to third-party websites. We do not endorse and are not responsible for the content, privacy practices, or terms of these external sites.</p>

      <h2>No Professional Advice</h2>
      <p>The content on TripReview.ae is for informational purposes only and should not be considered as professional, legal, financial, or travel advice.</p>

      <h2>Changes to This Disclaimer</h2>
      <p>TripReview.ae may update this Disclaimer at any time. Continued use of the platform constitutes acceptance of any changes.</p>

      <h2>Contact</h2>
      <p>For questions regarding this Disclaimer, contact us at <strong>support@tripreview.ae</strong>.</p>
    </LegalLayout>
  );
}
