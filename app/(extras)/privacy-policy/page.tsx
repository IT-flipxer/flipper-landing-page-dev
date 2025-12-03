import { Font } from "@/components/ui/typography";

export default function PrivacyPolicy() {
  return (
    <main className="px-[5%] lg:px-[10%] pb-10 lg:pb-16">
      <section className="pt-20">
        <Font fontType="bricolage700" className="text-center" size="xxl">
          Privacy Policy
        </Font>
      </section>

      <section className="flex justify-end">
        <Font>Last Updated: Mon, 21 Dec 2025</Font>
      </section>

      <section className="py-4 mb-5">
        <Font fontType="satoshi500">
          This Privacy Policy explains how Flipxer handles your data when you
          use our website or services.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">1. Information We Collect</Font>

        <Font>We may collect:</Font>

        <Font>
          <b>Account Information</b>
        </Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Email</Font>
          </li>
          <li>
            <Font>
              You are responsible for keeping your login details secure.
            </Font>
          </li>
          <li>
            <Font>Username</Font>
          </li>{" "}
          <li>
            <Font>Password (encrypted)</Font>
          </li>
        </ul>
        <Font>
          <b>Usage Information</b>
        </Font>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Email</Font>
          </li>
          <li>
            <Font>
              You are responsible for keeping your login details secure.
            </Font>
          </li>
          <li>
            <Font>Username</Font>
          </li>
          <li>
            <Font>Password (encrypted)</Font>
          </li>
        </ul>
        <Font>
          <b>Transaction Information</b>
        </Font>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Buy/sell records</Font>
          </li>
          <li>
            <Font>Wallet addresses</Font>
          </li>
          <li>
            <Font>Transfer history</Font>
          </li>
        </ul>
        <Font>We do not view or access private keys.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">2. How We Use Your Information</Font>

        <Font>We use your data to:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Create and manage your account</Font>
          </li>
          <li>
            <Font>Process transactions</Font>
          </li>
          <li>
            <Font>Improve platform performance</Font>
          </li>
          <li>
            <Font>Provide customer support</Font>
          </li>
          <li>
            <Font>Maintain security and prevent fraud</Font>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">3. How We Protect Your Data</Font>

        <Font>We use industry-standard security measures such as:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Encryption</Font>
          </li>{" "}
          <li>
            <Font>Secure servers</Font>
          </li>{" "}
          <li>
            <Font>Access controls</Font>
          </li>
        </ul>

        <Font>However, no system is completely risk-free.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">4. Sharing of Information</Font>

        <Font>We do not sell your data.</Font>
        <Font>We may share information only with:</Font>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Compliance partners (where required by law)</Font>
          </li>
          <li>
            <Font>Analytics tools that help improve the platform</Font>
          </li>
          <li>
            <Font>Service providers involved in processing transactions</Font>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">5. Your Choices</Font>

        <Font>You can:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Update your account information</Font>
          </li>
          <li>
            <Font>Request data deletion</Font>
          </li>
          <li>
            <Font>Disable marketing communications</Font>
          </li>
        </ul>
      </section>
      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">6. International Access</Font>

        <Font>
          Flipxer operates globally. Your data may be processed in regions
          outside your country, following applicable privacy laws.
        </Font>
      </section>
      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500"> 7. Children’s Privacy</Font>

        <Font>
          Flipxer is not intended for children below the legal age required for
          crypto use in your country.
        </Font>
      </section>
      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">8. Changes to This Policy</Font>

        <Font>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page.
        </Font>
      </section>
      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">9. Contact Us</Font>

        <Font>
          For privacy questions or data requests:{" "}
          <a href="mailto:privacy@flipxer.com">privacy@flipxer.com</a>
        </Font>
      </section>
    </main>
  );
}

// 📘 PRIVACY POLICY — Flipxer
// Last Updated: [Insert Date]
// This Privacy Policy explains how Flipxer handles your data when you use our website or services.
// 1. Information We Collect
// We may collect:
// Account Information
// Email
// Username
// Password (encrypted)
// Usage Information
// App activity
// Device information
// Log data
// Transaction Information
// Buy/sell records
// Wallet addresses
// Transfer history
// We do not view or access private keys.
// 2. How We Use Your Information
// We use your data to:
// Create and manage your account
// Process transactions
// Improve platform performance
// Provide customer support
// Maintain security and prevent fraud
// 3. How We Protect Your Data
// We use industry-standard security measures such as:
// Encryption
// Secure servers
// Access controls
// However, no system is completely risk-free.
// 4. Sharing of Information
// We do not sell your data.
// We may share information only with:
// Compliance partners (where required by law)
// Analytics tools that help improve the platform
// Service providers involved in processing transactions
// 5. Your Choices
// You can:
// Update your account information
// Request data deletion
// Disable marketing communications
// 6. International Access
// Flipxer operates globally. Your data may be processed in regions outside your country, following applicable privacy laws.
// 7. Children’s Privacy
// Flipxer is not intended for children below the legal age required for crypto use in your country.
// 8. Changes to This Policy
// We may update this Privacy Policy from time to time. Changes will be posted on this page.
// 9. Contact
// For privacy questions or data requests:
// privacy@flipxer.com
