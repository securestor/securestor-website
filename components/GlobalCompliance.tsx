import React from 'react';
import { Globe } from 'lucide-react';

const REGIONS = [
  {
    region: 'United States',
    flag: '🇺🇸',
    title: 'Executive Order 14028',
    description: 'Made software supply-chain security and SBOMs (Software Bill of Materials) a topic in federal purchasing. Agencies can ask their suppliers for them.',
    solution: 'SecureStor generates a CycloneDX SBOM when it scans an image or package, ready to hand over.',
    color: 'border-blue-500/30'
  },
  {
    region: 'India',
    flag: '🇮🇳',
    title: 'CERT-In Directives',
    description: 'Mandates secure development practices and 6-hour reporting windows for cyber incidents.',
    solution: 'Tamper-evident audit logs track every artifact access, aiding in rapid incident forensics and reporting.',
    color: 'border-orange-500/30'
  },
  {
    region: 'Global',
    flag: '🌍',
    title: 'ISO 27001 & SOC 2',
    description: 'International standards for information security management and data privacy.',
    solution: 'Tamper-evident audit logs, encryption and strict RBAC give your auditors the evidence they need.',
    color: 'border-emerald-500/30'
  }
];

const GlobalCompliance: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background world map hint */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
         <Globe className="w-[800px] h-[800px] absolute -right-40 top-20 text-blue-500" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-blue-400 tracking-wide uppercase">Other Regulations</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            The same evidence, also outside the EU
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto">
            Other rules and audits also ask what is in your software, and whether you can show it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REGIONS.map((item, index) => (
            <div key={index} className={`bg-slate-900 rounded-xl p-6 border ${item.color} hover:border-blue-500/50 transition-all duration-300 group`}>
              <div className="flex items-start justify-between mb-4">
                 <div>
                    <span className="text-3xl mb-2 block">{item.flag}</span>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-blue-400 uppercase tracking-widest font-bold mt-1">{item.region}</p>
                 </div>
              </div>
              <p className="text-slate-400 text-sm mb-4 min-h-[40px]">{item.description}</p>
              <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800/50">
                <p className="text-sm text-slate-300"><span className="text-emerald-400 font-bold">SecureStor Fix:</span> {item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalCompliance;