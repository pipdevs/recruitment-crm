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

export function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-900 no-underline">← RectoCRM</a>

        <h1 className="mt-8 text-3xl font-bold text-slate-900">Terms of service</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated {LAST_UPDATED}</p>

        <Section title="1. About these terms">
          <p>
            These terms are an agreement between us and the business that creates a RectoCRM account ("you").
          </p>
          <p>
            By creating an account you accept these terms on behalf of your business and confirm you have authority
            to do so. RectoCRM is for business use only; it is not offered to consumers.
          </p>
        </Section>

        <Section title="2. Your account">
          <p>
            You must give accurate details and keep your login secure. You can invite team members; you are
            responsible for what they do in your account. Tell us straight away if you think your account has been
            accessed without permission.
          </p>
        </Section>

        <Section title="3. Plans and payment">
          <p>
            The Free plan has the limits shown on our pricing page. Paid plans are billed monthly in advance through
            Stripe, in pounds sterling, until you cancel. If VAT applies, it is added to the price.
          </p>
          <p>
            We may change our prices. We will email you at least 30 days before a change affects you, and you can
            cancel before it takes effect. If a payment fails and is not resolved within 14 days of us telling you,
            we may move your account to the Free plan.
          </p>
        </Section>

        <Section title="4. Cancelling">
          <p>
            You can cancel a paid plan at any time by emailing <Mail />. Your plan stays active until the end of the
            month you have paid for, then moves to the Free plan. We don't refund part months, except where the law
            requires it.
          </p>
          <p>
            You can also ask us to close your account completely. We delete your account and its data within 30 days
            of closing it.
          </p>
        </Section>

        <Section title="5. Your data">
          <p>
            You own the data you put into RectoCRM, including candidate, contact and company records and CVs. You
            give us permission to store and process it only so we can provide the service to you.
          </p>
          <p>
            You are responsible for having a lawful basis to hold and use the personal data you add, and for
            telling the people concerned how you use it. Section 12 sets out how we handle that data on your behalf.
          </p>
          <p>
            You can ask for a copy of your data at any time, and we will send it to you as CSV files within 30 days.
          </p>
        </Section>

        <Section title="6. Acceptable use">
          <p>You must not use RectoCRM to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>break any law, including data protection and anti-spam law;</li>
            <li>store material you have no right to hold, or that is unlawful or harmful;</li>
            <li>try to get around plan limits, access other customers' data, or interfere with the service or its security;</li>
            <li>resell or provide the service to anyone outside your business.</li>
          </ul>
        </Section>

        <Section title="7. The service">
          <p>
            RectoCRM is in beta. We work to keep it running and your data safe, but we provide it as it is, without
            a guarantee that it will be uninterrupted or error-free. We may add, change or remove features; if we
            remove something you pay for, we will tell you first.
          </p>
          <p>We recommend you keep your own copies of anything critical to your business.</p>
        </Section>

        <Section title="8. Suspension and closure">
          <p>
            We may suspend or close your account if you seriously or repeatedly break these terms, or if you don't
            pay. Where we reasonably can, we will warn you first and give you a chance to fix the problem. If we
            close your account, we will give you a reasonable chance to get a copy of your data before deleting it.
          </p>
        </Section>

        <Section title="9. Liability">
          <p>
            Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or
            for anything else that cannot be limited by law.
          </p>
          <p>
            Otherwise, we are not liable for loss of profits, revenue, fees, placements, business, goodwill or data,
            or for any indirect or consequential loss. Our total liability to you under or in connection with these
            terms in any 12-month period is limited to the greater of £100 and the amount you paid us in that period.
          </p>
        </Section>

        <Section title="10. Changes to these terms">
          <p>
            We may update these terms. We will email you at least 30 days before a significant change takes effect.
            If you keep using RectoCRM after that, the new terms apply; if you don't agree, you can cancel.
          </p>
        </Section>

        <Section title="11. Law">
          <p>These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction.</p>
        </Section>

        <Section title="12. Data processing">
          <p>
            This section applies to personal data you add to RectoCRM ("your personal data") and forms our data
            processing agreement under Article 28 of the UK GDPR. You are the controller of your personal data and we
            are your processor.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>What we process:</strong> names, contact details, CVs, employment history, notes, emails and other details you add about candidates, client contacts and your own team, for as long as you use RectoCRM, only to provide the service.</li>
            <li><strong>Instructions:</strong> we process your personal data only on your documented instructions, which are these terms and your use of the service, unless the law requires otherwise. We will tell you if we think an instruction breaks the law.</li>
            <li><strong>Confidentiality:</strong> anyone we authorise to access your personal data is bound by confidentiality.</li>
            <li><strong>Security:</strong> we use appropriate technical and organisational measures, including encryption in transit, access controls, and separation of each customer's data at database level.</li>
            <li><strong>Sub-processors:</strong> you authorise us to use Supabase (database and file storage, hosted in Ireland) and Vercel (hosting). We will give you at least 30 days' notice by email before adding or replacing a sub-processor, and you may object by cancelling. We impose data protection terms on each sub-processor equivalent to these and remain responsible for them.</li>
            <li><strong>Transfers:</strong> where your personal data is transferred outside the UK, we make sure a lawful safeguard is in place, such as adequacy regulations or the UK International Data Transfer Addendum.</li>
            <li><strong>Helping you:</strong> we will help you, as far as reasonably possible, to respond to requests from people exercising their data protection rights, and with security, breach notification and data protection impact assessments.</li>
            <li><strong>Breaches:</strong> we will tell you without undue delay after becoming aware of a personal data breach affecting your personal data, with the information we have.</li>
            <li><strong>End of service:</strong> when your account closes, we delete your personal data within 30 days, unless the law requires us to keep it. You can ask for a copy before then.</li>
            <li><strong>Audits:</strong> we will give you the information reasonably needed to show we meet this section, and allow audits on reasonable notice, at your cost.</li>
          </ul>
        </Section>

        <Section title="13. Contact">
          <p>Questions about these terms: <Mail /></p>
        </Section>
      </div>
    </div>
  );
}
