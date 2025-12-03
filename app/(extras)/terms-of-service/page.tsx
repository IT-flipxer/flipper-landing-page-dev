import { Font } from "@/components/ui/typography";

export default function TermsOfService() {
  return (
    <main className="px-[5%] lg:px-[10%] pb-10 lg:pb-16">
      <section className="pt-20">
        <Font fontType="bricolage700" className="text-center" size="xxl">
          Terms of Service
        </Font>
      </section>

      <section className="flex justify-end">
        <Font>Last Updated: Mon, 21 Dec 2025</Font>
      </section>

      <section className="py-4 mb-5">
        <Font fontType="satoshi500">
          Welcome to <b>Flipxer</b> (“we”, “our”, “us”). By creating an account
          or using our website or services, you agree to the following Terms of
          Service. If you do not agree, please do not use Flipxer.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">1. About Flipxer</Font>

        <Font>
          Flipxer is a platform that allows users to buy, sell, store, transfer,
          and swap cryptocurrencies, send funds globally, and track their
          portfolio in real time. Availability depends on regional regulations.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">2. Eligibility</Font>

        <Font>
          To use Flipxer, you must meet the minimum age required in your country
          to use cryptocurrency platforms. If you are under the legal age, you
          may only use Flipxer with the involvement of a parent or legal
          guardian.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">3. Account Registration</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>
              You must provide accurate and complete information when creating
              an account.
            </Font>
          </li>
          <li>
            <Font>
              You are responsible for keeping your login details secure.
            </Font>
          </li>
          <li>
            <Font>You must immediately report any unauthorized access.</Font>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">4. Services We Provide</Font>

        <Font>Flipxer enables users to:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Buy and sell supported cryptocurrencies</Font>
          </li>
          <li>
            <Font>Store crypto in a secure digital wallet</Font>
          </li>
          <li>
            <Font>Transfer crypto to other users or external wallets</Font>
          </li>
          <li>
            <Font>Swap one cryptocurrency for another</Font>
          </li>
          <li>
            <Font>Track real-time portfolio performance</Font>
          </li>
        </ul>
        <Font>Services may vary depending on your region.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">5. Prohibited Activities</Font>

        <Font>You agree not to:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Use Flipxer for illegal activities</Font>
          </li>
          <li>
            <Font>Attempt to breach platform security</Font>
          </li>
          <li>
            <Font>Create multiple accounts to abuse promotions</Font>
          </li>
          <li>
            <Font>Misrepresent your identity</Font>
          </li>
        </ul>
        <Font>We may suspend or close accounts that violate these rules.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">6. Fees</Font>

        <Font>
          Some activities may include fees (e.g., swaps, transfers). Fees will
          always be shown before confirming a transaction.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">
          7. No Financial or Investment Advice
        </Font>

        <Font>Flipxer does not provide financial advice.</Font>
        <Font>
          Cryptocurrency involves risks, and users should research before
          investing.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">8. Service Availability</Font>

        <Font>
          We aim to keep Flipxer available at all times, but we may experience
          downtime due to maintenance or technical issues.
        </Font>
      </section>
      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">9. Termination</Font>

        <Font>We may suspend or close your account if:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>You break these terms</Font>
          </li>
          <li>
            <Font>We detect suspicious or harmful activity</Font>
          </li>
          <li>
            <Font>Required by law</Font>
          </li>
        </ul>
        <Font>You may delete your account anytime from your settings.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">10. Changes to These Terms</Font>

        <Font>
          We may update these Terms from time to time. Updates will be posted on
          this page with a new “Last Updated” date.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">11. Contact Us</Font>

        <Font>
          If you have any questions, contact us at:{" "}
          <a href="mailto:support@flipxer.com">support@flipxer.com</a>
        </Font>
      </section>
    </main>
  );
}
