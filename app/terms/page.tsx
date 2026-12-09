import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | Sashank Yeturi",
  description: "Terms for using Sashank Yeturi's personal portfolio, its content, project links, and contact features.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" intro="These terms apply to your use of my personal portfolio at yeturifamily.com, operated by Trilochan Sashank Yeturi.">
      <section>
        <h2>Purpose of the portfolio</h2>
        <p>This site presents my professional background, projects, publications, and writing, and provides ways to contact me. Its content is for general information. Viewing the site or sending a message does not create an employment, consulting, or other professional engagement; any such engagement requires a separate agreement.</p>
      </section>
      <section>
        <h2>Content and intellectual property</h2>
        <p>Unless otherwise stated, original portfolio content belongs to me. You may view it, link to it, and download the resume for personal or professional evaluation. Other reuse requires permission unless permitted by applicable law or an expressly stated license.</p>
        <p>Third-party names, logos, publications, images, and other materials remain the property of their respective owners. Source code and projects linked from this site are governed by their own licenses. Listing an organization or project does not imply its endorsement of this portfolio.</p>
      </section>
      <section>
        <h2>Acceptable use and contact</h2>
        <p>Use this site lawfully. Do not attempt unauthorized access, disrupt its services, submit malicious code or spam, impersonate another person, or send content that infringes another person&apos;s rights.</p>
        <p>When contacting me, provide accurate details and only information you are entitled to share. Please do not send confidential or sensitive material through the contact form. A submission does not guarantee a response or acceptance of a proposal.</p>
      </section>
      <section>
        <h2>External links and blog content</h2>
        <p>Blog previews and project links may lead to independently operated websites. Their content, availability, terms, and privacy practices are controlled by their operators. A link is provided for reference and does not guarantee the accuracy or suitability of the destination.</p>
      </section>
      <section>
        <h2>Accuracy, availability, and responsibility</h2>
        <p>I aim to keep this portfolio useful and accurate, but information may become outdated or contain errors. Content and features may change or become unavailable. Verify information independently before relying on it for an important decision.</p>
        <p>To the extent permitted by applicable law, the site is provided as available without warranties of uninterrupted operation, accuracy, or fitness for a particular purpose. To that same extent, I am not responsible for loss arising from reliance on site content, service interruptions, or third-party websites. Nothing in these terms excludes rights or liability that cannot lawfully be excluded.</p>
      </section>
      <section>
        <h2>Privacy</h2>
        <p>The <Link href="/privacy">Privacy Policy</Link> explains how contact information, technical requests, and browser storage are handled.</p>
      </section>
      <section>
        <h2>Changes and questions</h2>
        <p>These terms may be revised as the portfolio changes. The date above shows the latest revision. For questions, permissions, or concerns about content, email <a href="mailto:sashankyeturi6@gmail.com">sashankyeturi6@gmail.com</a>.</p>
      </section>
    </LegalPage>
  );
}
