import React, { useState } from 'react';
import { Check, Minus, Github, Heart, GraduationCap, Rocket } from 'lucide-react';
import { LINKS, selectPlan } from '../constants';

type Billing = 'annual' | 'monthly';

interface Tier {
  id: string;
  name: string;
  tagline: string;
  price: { annual: string; monthly: string };
  period?: { annual: string; monthly: string };
  footnote?: { annual: string; monthly: string };
  features: string[];
  cta: { label: string; href: string; external?: boolean };
  highlighted?: boolean;
  badge?: string;
}

// Prices in USD. Edit here to change what the site shows.
const TIERS: Tier[] = [
  {
    id: 'community',
    name: 'Community',
    tagline: 'Open source, self-hosted. Free forever.',
    price: { annual: '$0', monthly: '$0' },
    period: { annual: 'forever', monthly: 'forever' },
    footnote: { annual: 'AGPL-3.0 licensed', monthly: 'AGPL-3.0 licensed' },
    features: [
      'Unlimited users and repositories',
      'Docker/OCI, npm, PyPI, NuGet, Maven, Helm, Generic',
      'Vulnerability scanning (Grype, Trivy, OSV, dep-scan)',
      'Download gate: block artifacts with critical CVEs',
      'SBOM generation (CycloneDX)',
      'Proxy caching for public registries',
      'OIDC login, roles & tenant isolation',
      'Tamper-evident audit log with export',
      'Community support on GitHub',
    ],
    cta: { label: 'Deploy from GitHub', href: LINKS.github, external: true },
  },
  {
    id: 'team',
    name: 'Team',
    tagline: 'For teams shipping to production.',
    price: { annual: '$249', monthly: '$299' },
    period: { annual: '/month', monthly: '/month' },
    footnote: {
      annual: 'Billed $2,990/year · up to 25 users · +$10/user after',
      monthly: 'Billed monthly · up to 25 users · +$12/user after',
    },
    features: [
      'Everything in Community, plus:',
      'Commercial license for SecureStor instead of the AGPL',
      'SAML single sign-on',
      'Compliance policies with starter templates (CRA, NIS2, ISO 27001)',
      'Signed builds & security updates',
      'Email support, next-business-day response',
    ],
    cta: { label: 'Start 30-day free trial', href: '#contact' },
    highlighted: true,
    badge: 'Most popular',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For regulated and large-scale organizations.',
    price: { annual: '$15,000', monthly: 'Custom' },
    period: { annual: '/year starting', monthly: '' },
    footnote: { annual: 'Unlimited users · annual contract', monthly: 'Annual contracts only' },
    features: [
      'Everything in Team, plus:',
      'CRA reports, technical file & CSAF advisories',
      'Evidence export for audits (signed bundles)',
      'SCIM user provisioning',
      'Signed transfer bundles for air-gapped sites',
      'Replication to additional storage nodes',
      'Priority support, response times agreed in your contract',
      'Help with setup and migration',
    ],
    cta: { label: 'Talk to sales', href: '#contact' },
  },
];

type Cell = boolean | string;
const MATRIX: { group: string; rows: [string, Cell, Cell, Cell][] }[] = [
  {
    group: 'Artifact management',
    rows: [
      ['All package formats', true, true, true],
      ['Proxy / remote caching', true, true, true],
      ['Users & repositories', 'Unlimited', '25 incl.', 'Unlimited'],
      ['Erasure-coded storage', true, true, true],
      ['High availability setup', 'Self-managed', 'Self-managed', 'With our help'],
      ['Replication to additional storage nodes', false, false, true],
      ['Signed transfer bundles for air-gapped sites', false, false, true],
    ],
  },
  {
    group: 'Security & compliance',
    rows: [
      ['Vulnerability scanning', true, true, true],
      ['SBOM generation', true, true, true],
      ['Download gate (block on CVEs)', true, true, true],
      ['AI model & dataset scanning', true, true, true],
      ['Tamper-evident audit log', true, true, true],
      ['Compliance policy management', false, true, true],
      ['CRA reports, technical file, CSAF', false, false, true],
      ['Evidence export for audits', false, false, true],
    ],
  },
  {
    group: 'Identity & access',
    rows: [
      ['OIDC login', true, true, true],
      ['SAML SSO', false, true, true],
      ['SCIM provisioning', false, false, true],
    ],
  },
  {
    group: 'Licensing & support',
    rows: [
      ['License', 'AGPL-3.0', 'Commercial', 'Commercial'],
      ['Support', 'GitHub', 'Email, next business day', 'Priority, agreed in contract'],
      ['Migration from Artifactory / Nexus', 'Migration tool (beta), self-serve', 'Migration tool (beta), self-serve', 'Done with you'],
    ],
  },
];

const PROGRAMS = [
  {
    icon: Heart,
    title: 'Open source projects',
    text: 'Team plan free for public OSS projects and foundations.',
  },
  {
    icon: Rocket,
    title: 'Startups',
    text: '50% off Team for your first year if you have under 20 employees.',
  },
  {
    icon: GraduationCap,
    title: 'Education & non-profit',
    text: 'Team plan free for universities, schools and registered non-profits.',
  },
];

const renderCell = (value: Cell) => {
  if (value === true) return <Check className="h-5 w-5 text-emerald-400 mx-auto" aria-label="Included" />;
  if (value === false) return <Minus className="h-5 w-5 text-slate-700 mx-auto" aria-label="Not included" />;
  return <span className="text-sm text-slate-300">{value}</span>;
};

const Pricing: React.FC = () => {
  const [billing, setBilling] = useState<Billing>('annual');

  return (
    <section id="pricing" className="py-24 bg-slate-900 scroll-mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base font-semibold text-indigo-400 tracking-wide uppercase">Pricing</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Free to self-host. Paid when you need more.
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto">
            The core is open source and stays that way. Paid plans add a commercial license, governance and
            support for teams running SecureStor in production.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center rounded-full bg-slate-950 border border-slate-800 p-1" role="radiogroup" aria-label="Billing period">
            {(['annual', 'monthly'] as Billing[]).map((b) => (
              <button
                key={b}
                role="radio"
                aria-checked={billing === b}
                onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  billing === b ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {b === 'annual' ? 'Annual' : 'Monthly'}
                {b === 'annual' && (
                  <span className={`ml-2 text-xs ${billing === b ? 'text-indigo-200' : 'text-emerald-400'}`}>2 months free</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                tier.highlighted
                  ? 'border-indigo-500 bg-slate-800 shadow-2xl shadow-indigo-500/20 lg:-my-4 lg:py-12'
                  : 'border-slate-800 bg-slate-950/60'
              }`}
            >
              {tier.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  {tier.badge}
                </div>
              )}

              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{tier.tagline}</p>

              <div className="mt-6 flex items-baseline text-white">
                <span className="text-4xl font-extrabold tracking-tight">{tier.price[billing]}</span>
                {tier.period?.[billing] && (
                  <span className="ml-2 text-sm font-medium text-slate-400">{tier.period[billing]}</span>
                )}
              </div>
              {tier.footnote && <p className="mt-2 text-xs text-slate-500 min-h-[32px]">{tier.footnote[billing]}</p>}

              <a
                href={tier.cta.href}
                {...(tier.cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                onClick={() => !tier.cta.external && selectPlan(tier.name)}
                className={`mt-6 w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold transition-colors text-sm ${
                  tier.highlighted
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {tier.cta.external && <Github className="h-4 w-4" />}
                {tier.cta.label}
              </a>

              <ul className="mt-8 space-y-3 flex-1">
                {tier.features.map((feature) => {
                  const isHeader = feature.endsWith('plus:');
                  return (
                    <li key={feature} className="flex items-start">
                      {!isHeader && <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-indigo-400" />}
                      <p className={`text-sm ${isHeader ? 'font-semibold text-white' : 'ml-3 text-slate-300'}`}>
                        {feature}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Feature matrix */}
        <div className="max-w-6xl mx-auto mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Compare plans</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="min-w-full text-left">
              <thead className="bg-slate-950">
                <tr>
                  <th scope="col" className="py-4 px-6 text-sm font-semibold text-slate-400 w-2/5">Feature</th>
                  {TIERS.map((t) => (
                    <th key={t.id} scope="col" className={`py-4 px-6 text-sm font-bold text-center ${t.highlighted ? 'text-indigo-400' : 'text-white'}`}>
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((section) => (
                  <React.Fragment key={section.group}>
                    <tr className="bg-slate-900">
                      <th colSpan={4} scope="colgroup" className="py-3 px-6 text-xs font-bold uppercase tracking-wider text-indigo-400">
                        {section.group}
                      </th>
                    </tr>
                    {section.rows.map(([label, ...cells]) => (
                      <tr key={label} className="border-t border-slate-800 bg-slate-950/40">
                        <th scope="row" className="py-3 px-6 text-sm font-normal text-slate-300">{label}</th>
                        {cells.map((c, i) => (
                          <td key={i} className={`py-3 px-6 text-center ${i === 1 ? 'bg-indigo-900/10' : ''}`}>{renderCell(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Discount programs */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {PROGRAMS.map((p) => (
            <div key={p.title} className="bg-slate-950 border border-slate-800 rounded-xl p-6">
              <p.icon className="h-6 w-6 text-indigo-400 mb-3" />
              <h4 className="text-white font-semibold">{p.title}</h4>
              <p className="mt-1 text-sm text-slate-400">{p.text}</p>
              <a href="#contact" onClick={() => selectPlan(`Program: ${p.title}`)} className="mt-3 inline-block text-sm text-indigo-400 hover:text-indigo-300">
                Apply →
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Prices in USD, excluding VAT and sales tax. Community edition is licensed under{' '}
          <a href={LINKS.license} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-300">AGPL-3.0</a>.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
