import Head from 'next/head';
import AdUnit from '../components/AdUnit';
import Calculator from '../components/Calculator';
import Layout from '../components/Layout';
import Seo from '../components/Seo';
import { SITE_URL } from '../lib/site';

const title = 'Age Calculator: Exact Age in Years, Months & Days';
const description =
  'Free age calculator. Find your exact age in years, months and days, your total days lived, the weekday you were born and a countdown to your next birthday.';

const linkClass = 'font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900';
const h2Class = 'scroll-mt-24 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl';

const WishLink = ({ children }) => (
  <a href="https://wishqr.com/" target="_blank" rel="noopener" className={linkClass}>{children}</a>
);

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AgeFlow Age Calculator',
  url: `${SITE_URL}/`,
  description,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const uses = [
  ['Official documentation', 'School, job and government forms, and insurance policies, often ask for your age on a specific date.'],
  ['Retirement planning', 'Check when you reach the age that a pension or benefit requires.'],
  ['Medical records', 'Exact age matters when tracking developmental milestones in children.'],
  ['Academic admissions', 'Many schools have strict cut-offs. Set "Age on this date" to the cut-off date to check.'],
  ['Legal purposes', 'Confirm how old someone is, or was, on the date of a contract or agreement.'],
];

const faqs = [
  ['Is this age calculator free to use?', 'Yes. It is completely free, with no sign-up, and you can use it as many times as you like.'],
  ['Do you store my date of birth?', 'No. The calculation runs in your web browser and your date of birth is not sent to us. If you copy a link to your result, the link contains the date, so share it only with people you trust.'],
  ['How accurate is this age calculator?', 'It works from calendar dates, so leap years and the different lengths of the months are counted correctly. It does not use your time of birth, so total hours are based on whole days.'],
  ['Can I calculate my age on a past or future date?', 'Yes. Change "Age on this date" to any date on or after the date of birth. This is useful for school cut-offs, retirement dates and visa forms.'],
  ['How is age counted for someone born on 29 February?', 'In years without a 29 February, this calculator counts the birthday on 28 February. Some countries use 1 March for legal purposes, so check your local rules if the exact day matters.'],
  ['Can I calculate the age of someone else?', 'Yes. Enter their date of birth. You can also use it for a pet, a company or any anniversary.'],
  [
    'How can I send a birthday greeting to someone far away?',
    <>A digital greeting arrives instantly, wherever they live. You can <WishLink>send personalized birthday wishes online</WishLink> through WishQR by adding a message and photos, then sharing the link on WhatsApp or any other chat app.</>,
  ],
];

export default function HomePage() {
  return (
    <Layout>
      <Seo title={title} description={description} />
      <Head>
        <script key="schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <div className="mx-auto mb-8 max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Age Calculator</h1>
        <p className="mt-4 text-lg">
          Find your exact age in years, months and days, today or on any date. You also get your total days lived and a countdown to your next birthday.
        </p>
      </div>

      <Calculator />

      <div className="no-print mx-auto max-w-2xl leading-relaxed">
        <AdUnit id="adsense-init-1" slot="5092115319" style={{ display: 'block', width: '100%', height: '90px', margin: '0 auto' }} />

        <section className="space-y-4">
          <h2 id="how-it-works" className={h2Class}>How the age calculator works</h2>
          <p>The calculator counts the full years since your date of birth, then the full months since your last birthday, then the days left over.</p>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-semibold text-slate-900">Example</h3>
            <p className="mt-1">Someone born on 15 January 2000 is <strong>25 years, 6 months and 6 days</strong> old on 21 July 2025:</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>15 January 2000 to 15 January 2025 is 25 years.</li>
              <li>15 January to 15 July 2025 is 6 months.</li>
              <li>15 July to 21 July 2025 is 6 days.</li>
            </ul>
          </div>
          <p>Leap years and months of 28, 29, 30 or 31 days are all taken into account. If you were born on the 31st, shorter months are counted from their last day.</p>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className={h2Class}>Why calculate your exact age?</h2>
          <ul className="space-y-3">
            {uses.map(([name, text]) => (
              <li key={name}><strong className="text-slate-900">{name}:</strong> {text}</li>
            ))}
            <li>
              <strong className="text-slate-900">Personal milestones:</strong> See when you turn 10,000 days old or how long is left until your next birthday. For a party invitation or gift tag, you can also <WishLink>create a birthday QR code</WishLink> that opens a personal greeting when scanned.
            </li>
          </ul>
        </section>

        <AdUnit id="adsense-init-2" slot="2103167504" style={{ display: 'inline-block', width: '300px', height: '250px', margin: '0 auto' }} />

        <section className="space-y-4">
          <h2 className={h2Class}>Turn a birthday milestone into a surprise</h2>
          <p>
            Is someone close to you about to turn 18, 30 or 50? Use the <a href="#dob" className={linkClass}>age calculator</a> to confirm the milestone, then mark it with something more personal than a standard text message. With WishQR, our sister site, you can <WishLink>create a personalized birthday website</WishLink> with your own photos, message and animations, then share it as a link or a QR code.
          </p>
        </section>

        <section className="mt-12">
          <h2 id="faq" className={h2Class}>Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(([question, answer]) => (
              <details key={question} className="py-4">
                <summary className="cursor-pointer font-semibold text-slate-900 hover:text-blue-700">{question}</summary>
                <p className="mt-3">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <AdUnit id="adsense-init-3" slot="6449429019" style={{ display: 'block', textAlign: 'center' }} data-ad-format="auto" data-full-width-responsive="true" />
      </div>
    </Layout>
  );
}
