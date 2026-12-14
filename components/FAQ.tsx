import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    question: "Is SecureStor really free?",
    answer: "Yes. The Community edition is open source under AGPL-3.0 and free forever, with unlimited users, all package formats, vulnerability scanning and SBOM generation. You can self-host it on Docker or Kubernetes today."
  },
  {
    question: "What do the paid plans add?",
    answer: "Team adds a commercial license, policy gates that block vulnerable or non-compliant artifacts, SAML SSO, audit log export and guaranteed support. Enterprise adds high availability, multi-region replication, air-gapped deployment, compliance reporting and a 24/7 SLA."
  },
  {
    question: "Do I need a commercial license because of the AGPL?",
    answer: "Using SecureStor internally does not require one. If you modify SecureStor and offer it to others over a network, the AGPL requires you to publish your changes. If your legal team can't accept that, the Team and Enterprise plans include a commercial license without AGPL obligations."
  },
  {
    question: "Is there a free trial or discount?",
    answer: "Team comes with a 30-day free trial. Public open source projects, schools and non-profits get Team for free, and startups with under 20 employees get 50% off their first year."
  },
  {
    question: "How does migration from JFrog Artifactory or Nexus work?",
    answer: "We provide a dedicated CLI tool 'securestor-migrate' that connects to your existing registry and seamlessly replicates artifacts, checksums, and metadata. On the Enterprise plan, our solution engineering team handles the entire migration for you."
  },
  {
    question: "Can I host SecureStor on my own infrastructure?",
    answer: "Yes. Every edition is self-hosted and supports Kubernetes (Helm charts), OpenShift, and bare metal Docker deployments. Air-gapped installations are supported on the Enterprise plan."
  },
  {
    question: "Does SecureStor help with SOC 2 or ISO 27001 audits?",
    answer: "Yes. SecureStor runs in your own environment, so it falls under your existing controls and audit scope. It supplies the evidence auditors ask for: immutable audit logs, role-based access control, encryption, vulnerability scan history and SBOMs for every artifact. SecureStor itself does not currently hold a SOC 2 or ISO 27001 certification."
  },
  {
    question: "How do you handle high availability?",
    answer: "SecureStor uses a distributed architecture with Redis Sentinel for metadata clustering and supports S3-compatible object storage (AWS S3, MinIO, GCS) for artifact data, so you can run it highly available with no single point of failure."
  },
  {
    question: "Do you support OIDC/SAML for Single Sign-On?",
    answer: "Absolutely. We integrate natively with Keycloak, Okta, Auth0, and Microsoft Entra ID (Azure AD) to map your existing groups to SecureStor RBAC policies."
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
                  <ChevronUp className="h-5 w-5 text-indigo-400" />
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