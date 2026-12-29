import TextPage from '../components/TextPage';
import { CONTACT_URL } from '../lib/site';

const A = ({ href, children }) => <a href={href} className="text-blue-700 underline">{children}</a>;

const sections = [
  ['Your date of birth', 'Ages are calculated in your browser. The dates you enter are not sent to us or stored by us. If you copy a link to your result, that link contains the dates, and anyone who has the link can see them.'],
  ['Advertising and cookies', <>This site shows ads through Google AdSense. Google and other third-party vendors may use cookies and similar technologies to serve ads based on your visits to this and other websites, and to measure those ads. You can manage personalized advertising in <A href="https://adssettings.google.com/">Google Ads Settings</A> and read <A href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</A>.</>],
  ['Hosting', <>This site is hosted on GitHub Pages. GitHub may log technical data such as your IP address for security purposes. See the <A href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</A>.</>],
  ['Links to other sites', 'We link to other websites, including our sister site WishQR. Their own privacy policies apply when you visit them.'],
  ['Contact', <>For privacy questions, <A href={CONTACT_URL}>open an issue on GitHub</A>. Issues are public, so please do not include personal information.</>],
];

export default function PrivacyPolicy() {
  return (
    <TextPage
      title="Privacy Policy"
      description="How the AgeFlow age calculator handles your date of birth, advertising cookies and hosting data."
      path="/privacy-policy"
      updated="December 29, 2026"
      sections={sections}
    />
  );
}
