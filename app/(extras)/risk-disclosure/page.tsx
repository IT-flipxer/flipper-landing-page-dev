import { Font } from "@/components/ui/typography";

export default function RiskDisclosure() {
  return (
    <main className="px-[5%] lg:px-[10%] pb-10 lg:pb-16">
      <section className="pt-20">
        <Font fontType="bricolage700" className="text-center" size="xxl">
          Risk Disclosure
        </Font>
      </section>

      <section className="flex justify-end">
        <Font>Last Updated: Mon, 21 Dec 2025</Font>
      </section>

      <section className="py-4 mb-5">
        <Font fontType="satoshi500">
          Using Flipxer involves risks associated with cryptocurrencies. Please
          read this Risk Disclosure carefully.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">1. Market Risk</Font>

        <Font>
          Cryptocurrency prices are highly volatile. The value of your assets
          may rise or fall significantly and quickly.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">2. No Guaranteed Returns</Font>
        <Font>
          Crypto markets are unpredictable. Flipxer does not guarantee profits,
          returns, or future performance.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">3. Technology Risk</Font>

        <Font>Blockchain networks may experience:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Congestion</Font>
          </li>
          <li>
            <Font>Delays</Font>
          </li>
          <li>
            <Font>High network fees</Font>
          </li>
          <li>
            <Font>Technical failures</Font>
          </li>
        </ul>

        <Font>These are outside Flipxer’s control.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">4. Security Risk</Font>
        <Font>While we take security seriously, risks such as:</Font>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Phishing</Font>
          </li>
          <li>
            <Font>Unauthorized access</Font>
          </li>
          <li>
            <Font>Device compromise</Font>
          </li>
        </ul>
        <Font>
          can affect your assets if your personal security is weak. Always:
        </Font>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Enable two-factor authentication</Font>
          </li>
          <li>
            <Font>Keep your device secure</Font>
          </li>
          <li>
            <Font>Avoid sharing login details</Font>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">5. Regulatory Risk</Font>

        <Font>Crypto regulations vary by country.</Font>
        <Font>Access to some services may change if regulations change.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">6. Operational Risk</Font>

        <Font>
          System maintenance, outages, or unexpected errors may temporarily
          affect your ability to use the platform.
        </Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">7. User Responsibility</Font>

        <Font>You are responsible for:</Font>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Font>Understanding the cryptocurrencies you buy</Font>
          </li>
          <li>
            <Font>Managing your account security</Font>
          </li>
          <li>
            <Font>Following your local laws and regulations</Font>
          </li>
        </ul>

        <Font>Flipxer does not provide financial or investment advice.</Font>
      </section>

      <section className="flex flex-col gap-y-3 mb-8">
        <Font fontType="bricolage500">8. Contact</Font>

        <Font>
          Questions about risks? contact us at:{" "}
          <a href="mailto:support@flipxer.com">support@flipxer.com</a>
        </Font>
      </section>
    </main>
  );
}
