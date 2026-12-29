import TextPage from '../components/TextPage';
import { CONTACT_URL } from '../lib/site';

const sections = [
  ['Using this site', 'AgeFlow is a free age calculator for personal and general use. By using it, you agree to these terms. Please do not misuse the site or try to disrupt it.'],
  ['Accuracy', 'We aim for correct results, but we provide the calculator "as is" and without warranties. Rules for counting age differ between countries and organizations. Check important legal, medical or financial dates with the relevant authority.'],
  ['Liability', 'To the extent the law allows, we are not liable for losses that result from relying on this site.'],
  ['Ads and external links', 'The site shows third-party ads and links to other websites. We are not responsible for the content of third-party sites.'],
  ['Changes', 'We may update the site or these terms. The date above shows the latest version.'],
  ['Contact', <>For questions, <a href={CONTACT_URL} className="text-blue-700 underline">open an issue on GitHub</a>.</>],
];

export default function TermsOfService() {
  return (
    <TextPage
      title="Terms of Service"
      description="The terms for using the free AgeFlow age calculator, including accuracy, liability and external links."
      path="/terms-of-service"
      updated="December 29, 2026"
      sections={sections}
    />
  );
}
