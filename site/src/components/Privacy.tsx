import type { ReactNode } from 'react';

const LAST_UPDATED = '29 November 2026';
const CONTACT_EMAIL = 'hello@rectocrm.com';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-slate-900 mb-3">{title}</h2>
      <div className="space-y-3 text-slate-600 leading-relaxed">{children}</div>
    </section>
  );
}

function Mail() {
  return <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal-700 underline">{CONTACT_EMAIL}</a>;
}

export function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-900 no-underline">← RectoCRM</a>

        <h1 className="mt-8 text-3xl font-bold text-slate-900">Privacy notice</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated {LAST_UPDATED}</p>

        <p className="mt-6 text-slate-600 leading-relaxed">
          This notice explains what we do with your personal information when you visit rectocrm.com or use
          RectoCRM. It covers people who sign up for, or are invited to, a RectoCRM account.
        </p>

        <Section title="Who we are">
          <p>Contact: <Mail /></p>
        </Section>

        <Section title="Candidate and contact records held by agencies">
          <p>
            Recruitment agencies use RectoCRM to store their own records: candidates, CVs, clients, contacts and
            emails. For that information the agency is the controller and we process it only on their instructions,
            under our data processing terms. If an agency holds your details in RectoCRM, please contact that agency
            to exercise your rights. If you contact us instead, we will pass your request to them.
          </p>
        </Section>

        <Section title="What we collect and why">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Account details</strong> – your name, email address, password (stored only in hashed form by our login provider), your organisation and your role in it. We use these to create and run your account.</li>
            <li><strong>Billing details</strong> – your organisation's plan and subscription. Payments are taken by Stripe; we never see or store card numbers.</li>
            <li><strong>Emails we send you</strong> – sign-up confirmations, invitations, password resets and billing notices.</li>
            <li><strong>Support messages</strong> – anything you send us when you get in touch.</li>
            <li><strong>Technical data</strong> – IP address, browser and request logs created automatically by our hosting providers, used to keep the service running and secure.</li>
          </ul>
        </Section>

        <Section title="Our lawful bases">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Contract</strong> – to provide the account and service you or your organisation signed up for.</li>
            <li><strong>Legal obligation</strong> – to keep billing and tax records.</li>
            <li><strong>Legitimate interests</strong> – to send service and account emails, keep the service secure, prevent abuse and answer support requests.</li>
          </ul>
        </Section>

        <Section title="Where we get your information">
          <p>
            From you, when you sign up or use RectoCRM, or from your organisation's administrator, who adds your
            email address when they invite you.
          </p>
        </Section>

        <Section title="How long we keep it">
          <ul className="list-disc pl-5 space-y-2">
            <li>Account information: while your account is open. If you are removed from an organisation, your account is deleted. When an organisation closes its account, we delete its data within 30 days.</li>
            <li>Billing records: six years, as UK tax law requires.</li>
            <li>Technical logs: a short period, normally no more than 30 days.</li>
          </ul>
        </Section>

        <Section title="Who we share it with">
          <p>We use these service providers (data processors), who handle information only on our instructions:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Supabase</strong> – database, login and file storage. Data is stored in the EU (Ireland).</li>
            <li><strong>Vercel</strong> – hosts the website and web application.</li>
            <li><strong>Google</strong> (Google Workspace) – our email.</li>
            <li><strong>Stripe</strong> – payment processing. Stripe also acts as an independent controller for fraud prevention and its own legal duties; see <a href="https://stripe.com/privacy" className="text-teal-700 underline">Stripe's privacy policy</a>.</li>
          </ul>
          <p>
            We may also share information with our professional advisers (such as our accountant), with regulators
            and tax authorities (such as HMRC and the ICO), with fraud or financial investigation authorities, and
            with anyone we are legally required to share it with. We do not sell personal information.
          </p>
        </Section>

        <Section title="Transfers outside the UK">
          <p>
            Some of our providers, or their own suppliers and support teams, are based outside the UK, including in
            the EU and the USA. Transfers to the EU are covered by UK adequacy regulations. Transfers to the USA are
            covered by the EU Standard Contractual Clauses with the UK International Data Transfer Addendum, included
            in each provider's data processing agreement.
          </p>
        </Section>

        <Section title="Cookies and similar technologies">
          <p>
            We don't use advertising or analytics cookies. When you sign in, your browser stores a login token so
            you stay signed in; this is strictly necessary for the service to work. Our pages load fonts from Google
            Fonts, which means Google receives your IP address.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You have the right to ask for a copy of your information, to have it corrected or deleted, to restrict or
            object to how we use it, and to have it transferred to you or another organisation. Some rights depend on
            the lawful basis we rely on. Email <Mail /> and we will respond within one month.
          </p>
        </Section>

        <Section title="How to complain">
          <p>
            If you have a concern, please contact us first at <Mail />. If you are still unhappy, you can complain to
            the Information Commissioner's Office: ICO, 4th Floor, No.3 Circle Square, 5 Hawkshaw Street, Manchester
            M1 7BL · 0303 123 1113 · <a href="https://ico.org.uk/make-a-complaint" className="text-teal-700 underline">ico.org.uk/make-a-complaint</a>.
          </p>
        </Section>
      </div>
    </div>
  );
}
