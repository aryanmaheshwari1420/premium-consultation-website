export const metadata = {
  title: "Privacy Policy | Consultation & Services",
  description: "Our privacy policy and how we protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-secondary-950 pt-24">
      <div className="container-custom py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-secondary-950 dark:text-white mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-secondary-700 dark:text-secondary-300">
          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              1. Introduction
            </h2>
            <p>
              At Consultation & Services ("we," "our," or "us"), we are committed to protecting
              your privacy. This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you visit our website and use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              2. Information We Collect
            </h2>
            <p>We may collect information about you in a variety of ways:</p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>Personal Information: Name, email address, phone number, and company details</li>
              <li>Payment Information: Billing address and payment methods</li>
              <li>Usage Data: Information about how you interact with our website</li>
              <li>Cookies: Automatically collected data through cookies and similar technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              3. Use of Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>Provide, operate, and maintain our consultation services</li>
              <li>Process your bookings and payments</li>
              <li>Send you administrative information and updates</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Monitor and analyze usage trends and improve our services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              4. Security of Your Information
            </h2>
            <p>
              We implement appropriate technical and organizational measures to protect your
              personal information against unauthorized access, alteration, disclosure, or
              destruction. However, no method of transmission over the internet or electronic
              storage is completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              5. Disclosure of Your Information
            </h2>
            <p>
              We may disclose your information when required by law or in good faith believing
              that such action is necessary to comply with legal obligations, enforce our Terms
              of Service, or protect our rights and safety.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              6. Third-Party Links
            </h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for
              the privacy practices of these websites. We encourage you to review the privacy
              policies of any third-party sites before providing your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              7. Your Privacy Rights
            </h2>
            <p>
              You have the right to access, update, or delete your personal information at any
              time by contacting us. In certain circumstances, you may have additional rights
              including the right to data portability and the right to object to processing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              8. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on
              this page with an updated revision date. Your continued use of our website following
              the posting of revised Privacy Policy means that you accept and agree to the changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4">
              9. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or our privacy practices, please
              contact us at:
            </p>
            <div className="mt-4 p-4 bg-secondary-100 dark:bg-secondary-800 rounded-lg">
              <p>
                Email: privacy@consultation.com
                <br />
                Phone: +1 (234) 567-890
                <br />
                Address: 123 Business Avenue, San Francisco, CA 94105
              </p>
            </div>
          </section>

          <section>
            <p className="text-sm text-secondary-500">
              Last Updated: January 2024
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
