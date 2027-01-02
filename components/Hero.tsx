import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import InstallCommand from './InstallCommand';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8">
          Get ready for the <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
            Cyber Resilience Act
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10">
          SecureStor is the artifact repository for makers of software, firmware and connected devices. It scans what you ship, keeps the evidence the EU asks for, and warns you when attackers use a vulnerability in it.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="https://github.com/securestor/securestor" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-lg transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
            Start Open Source <ArrowRight className="h-5 w-5" />
          </a>
          <a href="#cra" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold text-lg transition-all border border-slate-700">
            See How It Helps
          </a>
        </div>

        <InstallCommand />

        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-slate-500 text-sm font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Public Beta
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Open Source
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Free to Self-Host
          </div>
        </div>

        {/* Social Proof / Trust Signals */}
        <div className="mt-16 pt-8 border-t border-slate-800/50">
           <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-6">Helps you meet the requirements of</p>
           <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 lg:gap-8 xl:gap-12 opacity-50 grayscale transition-all duration-300 hover:grayscale-0 hover:opacity-80">
              <span className="flex items-center gap-2 text-base md:text-lg font-bold text-slate-300"><ShieldCheck className="h-5 w-5 md:h-6 md:w-6"/> EU CRA</span>
              <span className="text-base md:text-lg font-bold text-slate-300">US EO 14028</span>
              <span className="text-base md:text-lg font-bold text-slate-300">NIST SSDF</span>
              <span className="text-base md:text-lg font-bold text-slate-300">SOC 2 audits</span>
              <span className="text-base md:text-lg font-bold text-slate-300">ISO 27001 audits</span>
              <span className="text-base md:text-lg font-bold text-slate-300">CycloneDX SBOM</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;