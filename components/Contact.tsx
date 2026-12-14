import React, { useEffect, useState } from 'react';
import { CheckCircle, Mail } from 'lucide-react';
import { LINKS, SELECT_PLAN_EVENT } from '../constants';

// Set VITE_CONTACT_ENDPOINT (e.g. a Formspree / Basin / HubSpot form URL that accepts JSON POST)
// at build time. Without it, the form falls back to opening the visitor's mail client.
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

const PLAN_OPTIONS = ['Team', 'Enterprise', 'Program: Open source projects', 'Program: Startups', 'Program: Education & non-profit', 'Just a demo'];

const Contact: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState('Just a demo');

  useEffect(() => {
    const onSelect = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (PLAN_OPTIONS.includes(detail)) setPlan(detail);
    };
    window.addEventListener(SELECT_PLAN_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PLAN_EVENT, onSelect);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Honeypot: bots fill hidden fields, humans don't.
    if (data.website) return;
    delete data.website;

    if (!CONTACT_ENDPOINT) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
      window.location.href = `mailto:${LINKS.salesEmail}?subject=${encodeURIComponent(`SecureStor inquiry: ${data.plan}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setIsSubmitted(true);
    } catch {
      setError(`Something went wrong. Please email us at ${LINKS.salesEmail}.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 border-t border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-6">
              Ready to secure your supply chain?
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Start a Team trial, ask about Enterprise, or schedule a demo with our engineering team.
            </p>
            <a href={`mailto:${LINKS.salesEmail}`} className="inline-flex items-center gap-2 text-slate-300 hover:text-white">
              <Mail className="h-5 w-5 text-indigo-400" /> {LINKS.salesEmail}
            </a>
          </div>

          <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
            {isSubmitted ? (
              <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
                <div className="bg-emerald-500/10 p-4 rounded-full mb-4">
                  <CheckCircle className="h-12 w-12 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400">
                  Thanks for reaching out. We'll get back to you within one business day.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-indigo-400 hover:text-indigo-300 font-medium text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
                    <input required type="text" id="first-name" name="firstName" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
                    <input required type="text" id="last-name" name="lastName" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Work Email</label>
                  <input required type="email" id="email" name="email" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-400 mb-2">Company Name</label>
                  <input required type="text" id="company" name="company" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                </div>

                <div>
                  <label htmlFor="plan" className="block text-sm font-medium text-slate-400 mb-2">I'm interested in</label>
                  <select id="plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                    {PLAN_OPTIONS.map((o) => <option key={o} value={o}>{o.replace('Program: ', 'Discount program: ')}</option>)}
                  </select>
                </div>

                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">How can we help?</label>
                  <textarea required id="message" name="message" rows={4} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center"
                >
                  {isLoading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    "Send"
                  )}
                </button>
                {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;