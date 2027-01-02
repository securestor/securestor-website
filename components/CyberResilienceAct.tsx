import React from 'react';
import { PackageCheck, Siren, Archive, ArrowRight } from 'lucide-react';
import { LINKS, selectPlan } from '../constants';

interface Item {
  text: string;
  plan: 'Free' | 'Enterprise';
}

// Only what SecureStor does, as of version 0.3.0.
const STAGES: { icon: typeof Siren; title: string; intro: string; items: Item[] }[] = [
  {
    icon: PackageCheck,
    title: 'Before you ship',
    intro: 'Collect the evidence while you build.',
    items: [
      { text: 'Scan results and an SBOM for the packages, images and firmware in a release', plan: 'Free' },
      { text: 'Technical file with a checklist that names what is missing', plan: 'Enterprise' },
      { text: 'Guided cybersecurity risk assessment', plan: 'Enterprise' },
      { text: 'A page with the information your users must get', plan: 'Free' },
    ],
  },
  {
    icon: Siren,
    title: 'When a vulnerability is attacked',
    intro: 'Know early, and have the report ready.',
    items: [
      { text: 'A warning when something you store has a vulnerability that attackers use', plan: 'Free' },
      { text: 'A prepared report with the 24-hour, 72-hour and final deadlines', plan: 'Enterprise' },
      { text: 'Security advisories as CSAF, which programs can read', plan: 'Enterprise' },
      { text: 'Messages to your customers, with a record of who was told and when', plan: 'Enterprise' },
    ],
  },
  {
    icon: Archive,
    title: 'For years afterwards',
    intro: 'Still be able to show it when somebody asks.',
    items: [
      { text: 'The support period and its end for every release', plan: 'Free' },
      { text: 'Released files that cannot be deleted by mistake for ten years', plan: 'Free' },
      { text: 'Signed copies of the technical file that stay as they were', plan: 'Enterprise' },
    ],
  },
];

const DATES = [
  { date: '11 September 2026', state: 'In force', text: 'Report actively exploited vulnerabilities and severe incidents, the first time within 24 hours.' },
  { date: '11 December 2027', state: 'Coming', text: 'All other main duties: secure design, updates, technical file and declaration of conformity.' },
];

const tag = 'rounded px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap';

const CyberResilienceAct: React.FC = () => (
  <section id="cra" className="py-24 bg-slate-900 border-b border-slate-800 scroll-mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-base font-semibold text-blue-400 tracking-wide uppercase">EU Cyber Resilience Act</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
          From the first build to the last year of support
        </p>
        <p className="mt-4 max-w-3xl text-xl text-slate-400 mx-auto">
          If you sell software, firmware or connected devices in the EU, the Cyber Resilience Act (CRA) is about you.
          SecureStor already holds the files you ship, so it can keep the evidence next to them.
        </p>
      </div>

      <dl className="grid md:grid-cols-2 gap-6 mb-12">
        {DATES.map((d) => (
          <div key={d.date} className="bg-slate-950 border border-slate-800 rounded-xl p-6">
            <dt className="flex flex-wrap items-center gap-3">
              <span className="text-xl font-bold text-white">{d.date}</span>
              <span className={`${tag} ${d.state === 'In force' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'}`}>{d.state}</span>
            </dt>
            <dd className="mt-2 text-slate-400">{d.text}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {STAGES.map((stage) => (
          <div key={stage.title} className="bg-slate-950 border border-slate-800 rounded-2xl p-8">
            <stage.icon className="h-8 w-8 text-blue-400 mb-4" aria-hidden="true" />
            <h3 className="text-xl font-bold text-white">{stage.title}</h3>
            <p className="mt-1 mb-6 text-slate-400">{stage.intro}</p>
            <ul className="space-y-5">
              {stage.items.map((item) => (
                <li key={item.text}>
                  <p className="text-sm text-slate-200">{item.text}</p>
                  <p className="mt-1.5 flex flex-wrap gap-2">
                    <span className={`${tag} ${item.plan === 'Free' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-blue-500/15 text-blue-300'}`}>{item.plan}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a href="#contact" onClick={() => selectPlan('Enterprise')} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-colors">
          Talk to us about your product
        </a>
        <a href={LINKS.craGuide} target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-2">
          Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-8 max-w-3xl mx-auto text-center text-sm text-slate-400">
        SecureStor prepares documents and reports. You check them, and you send the reports to the authorities yourself. It does
        not decide whether a product conforms, and this page is not legal advice. Dates: Regulation (EU) 2024/2847, Article 71.
      </p>
    </div>
  </section>
);

export default CyberResilienceAct;
