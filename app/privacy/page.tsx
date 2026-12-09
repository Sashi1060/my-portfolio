import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Sashank Yeturi",
  description: "How Sashank Yeturi's portfolio handles contact information, browser storage, external services, and advertising.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" intro="This policy explains how information is handled when you visit my personal portfolio at yeturifamily.com or contact me through it.">
      <section>
        <h2>Who operates this site</h2>
        <p>This portfolio is operated by Trilochan Sashank Yeturi, based in Rajasthan, India. For privacy questions or requests, email <a href="mailto:sashankyeturi6@gmail.com">sashankyeturi6@gmail.com</a>.</p>
        <p>This policy covers this portfolio. Linked blogs, subdomains, and other websites may have their own privacy policies; review those when visiting them.</p>
      </section>
      <section>
        <h2>Information you provide</h2>
        <p>When you use the contact form, the information you enter, including your name, email address, and message, is sent through FormSubmit to my email inbox. I use it to respond to your enquiry and manage any resulting correspondence. Please do not include passwords, financial details, or other sensitive information.</p>
        <p>FormSubmit processes the submission as a third-party service. You can read its <a href="https://formsubmit.co/privacy.pdf">privacy policy</a>. Email providers also process correspondence sent to or from my inbox.</p>
      </section>
      <section>
        <h2>Technical information and external services</h2>
        <p>Hosting and service providers may process technical information such as your IP address, browser details, request time, and requested URL to deliver the site, diagnose problems, and protect against abuse.</p>
        <p>The portfolio requests public project and blog information from supporting APIs. Your browser may also request images from external hosts. Those services receive the technical information needed to answer the request. Following a link to CausalBlogs, Blogger, GitHub, LinkedIn, or another site takes you to a service governed by its own policies.</p>
      </section>
      <section>
        <h2>Browser storage and cookies</h2>
        <p>The portfolio saves your animation preference in your browser using local storage under the key <code>realm-motion</code>. This remembers whether you paused site animations. You can remove it by clearing this site&apos;s data in your browser; the preference then resets.</p>
        <p>The current portfolio does not load the AdSense advertising script. Its AdSense verification tag and ads.txt entry identify the publisher account and do not display ads. External services you choose to visit or use may apply their own cookies and storage practices.</p>
      </section>
      <section>
        <h2>Advertising</h2>
        <p>If Google AdSense advertising is enabled on this portfolio in the future, this policy and the relevant consent controls will be updated before it is introduced. Google and its partners may then use cookies, web beacons, IP addresses, or other identifiers to deliver and measure ads, prevent fraud, and, where permitted with the required consent, personalize advertising.</p>
        <p>Learn <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a> and manage Google ad preferences through <a href="https://myadcenter.google.com/">My Ad Center</a>. Advertising on a linked blog is covered by that blog&apos;s disclosures and consent choices.</p>
      </section>
      <section>
        <h2>Retention, sharing, and your choices</h2>
        <p>Contact messages may remain in my inbox and in the systems of the providers handling them. Retention varies by service and the purpose of the correspondence. Information may be shared with providers needed to deliver these services, or where required by law.</p>
        <p>You can choose not to submit a form and can contact me directly by email instead. To request access, correction, or deletion of information you have sent me, email the address above. I will review your request, subject to applicable law and any information that needs to be retained for legitimate recordkeeping or legal reasons. Providers may process information outside your country.</p>
      </section>
      <section>
        <h2>Security and updates</h2>
        <p>No internet transmission or storage system can be guaranteed completely secure. This policy may change as the site&apos;s features and services change; the date above identifies the latest revision.</p>
      </section>
    </LegalPage>
  );
}
