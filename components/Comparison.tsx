import React from 'react';
import { ShieldCheck, ScanLine, FileText, BadgeCheck, Brain, Lock } from 'lucide-react';

// Only statements about SecureStor itself: claims about other vendors' products
// go out of date and have to be provable.
const INCLUDED = [
  { icon: ScanLine, title: 'Scanning on arrival', text: 'Uploads are checked for known vulnerabilities, malware, secrets and licenses.' },
  { icon: ShieldCheck, title: 'Download gate', text: 'Artifacts with critical CVEs or malware can be refused, also when they come through the proxy.' },
  { icon: FileText, title: 'SBOMs', text: 'CycloneDX SBOMs for what you store, or upload your own in CycloneDX or SPDX.' },
  { icon: BadgeCheck, title: 'Signatures & provenance', text: 'cosign signatures and SLSA provenance are stored with the artifact and verified.' },
  { icon: Brain, title: 'AI models & datasets', text: 'Models and datasets are scanned for unsafe code, such as malicious pickle files.' },
  { icon: Lock, title: 'Isolated scanners', text: 'Scanners run in a sandbox, away from the server that holds your credentials.' },
];

const Comparison: React.FC = () => (
  <section className="py-24 bg-slate-900 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-base font-semibold text-indigo-400 tracking-wide uppercase">Why SecureStor</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
          Security is not an add-on
        </p>
        <p className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto">
          All of this is part of the free, open-source Community edition.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {INCLUDED.map((item) => (
          <div key={item.title} className="bg-slate-950 border border-slate-800 rounded-xl p-6">
            <item.icon className="h-6 w-6 text-indigo-400 mb-4" aria-hidden="true" />
            <h3 className="text-white font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Comparison;
