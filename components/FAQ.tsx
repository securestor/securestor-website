import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    question: "Does SecureStor make my product CRA compliant?",
    answer: "No tool can do that alone. SecureStor keeps the evidence for each release, warns you about exploited vulnerabilities and, on the Enterprise plan, prepares the reports, the technical file and security advisories. You still design the product securely, check the documents, send the reports and sign the declaration of conformity."
  },
  {
    question: "Is SecureStor really free?",
    answer: "Yes. The Community edition is open source under the Apache License 2.0 and free forever, with unlimited users, all package formats, vulnerability scanning and SBOM generation. You can self-host it on Docker or Kubernetes today."
  },
  {
    question: "What do the paid plans add?",
    answer: "Team adds SAML single sign-on, compliance policies with starter templates, and support. Enterprise adds SCIM, Cyber Resilience Act reports and technical files, evidence export, signed transfer bundles for air-gapped sites, replication to additional storage nodes and priority support with response times agreed in your contract. Blocking downloads with critical vulnerabilities is free in every edition."
  },
  {
    question: "Which parts are open source?",
    answer: "The core is on GitHub under the Apache License 2.0: all package formats, scanning, SBOMs, the download gate, tenants, OIDC sign-in and the audit log. It builds and runs on its own. The features that only Team and Enterprise have are developed separately under a commercial license. Moving to a paid plan keeps your database and artifacts, and if a plan ends, your data stays readable."
  },
  {
    question: "Can I use the open source core in my company?",
    answer: "Yes, for free and without a paid plan. Under the Apache License 2.0 you may use and change it, also commercially, and you don't have to publish your changes. If you pass it on, keep the license and notices. You need a plan only for the Team and Enterprise features and for our support. Bundled third-party tools, such as scanners, keep their own open-source licenses."
  },
  {
    question: "Is there a free trial or discount?",
    answer: "Team comes with a 30-day free trial. Public open source projects, schools and non-profits get Team for free, and startups with under 20 employees get 50% off their first year."
  },
  {
    question: "How does migration from JFrog Artifactory or Nexus work?",
    answer: "The included securestor-migrate tool, currently in beta, copies npm, PyPI, Docker, Maven and generic repositories from Artifactory or Nexus, verifying checksums and resuming where it left off, and every copied artifact is scanned on arrival. Your existing registry is only read, so you can try it with a few packages and keep both systems running side by side until you're ready. On the Enterprise plan, we plan and run the migration with you."
  },
  {
    question: "Can I host SecureStor on my own infrastructure?",
    answer: "Yes. Every edition is self-hosted and runs on Kubernetes (official Helm chart) or plain Docker / Docker Compose. For sites without a network, the Enterprise plan adds signed transfer bundles that carry artifacts in and are checked on arrival."
  },
  {
    question: "Does SecureStor help with SOC 2 or ISO 27001 audits?",
    answer: "Yes. SecureStor runs in your own environment, so it falls under your existing controls and audit scope. It supplies the evidence auditors ask for: tamper-evident audit logs, role-based access control, encryption, vulnerability scan history and SBOMs for every artifact. SecureStor itself does not currently hold a SOC 2 or ISO 27001 certification."
  },
  {
    question: "How do you handle high availability?",
    answer: "Run several API servers behind a load balancer, with shared or object storage (S3, Google Cloud Storage or Azure), your own highly available PostgreSQL and Redis Sentinel. The Helm chart supports this in every edition, and on the Enterprise plan we help you plan and run it."
  },
  {
    question: "Do you support OIDC/SAML for Single Sign-On?",
    answer: "OIDC is supported today in every edition and works with Keycloak, Okta, Auth0 and Microsoft Entra ID (Azure AD), with optional MFA enforcement and email-domain restrictions. SAML 2.0 is part of the Team and Enterprise plans and is supported for standard identity providers such as Okta, Microsoft Entra ID, ADFS, Ping Identity and OneLogin, with signed assertions, replay protection and the same MFA and domain policies."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-950 scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white text-center mb-12">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="border border-slate-800 rounded-lg bg-slate-900 overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-slate-200">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-blue-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-500" />
                )}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;