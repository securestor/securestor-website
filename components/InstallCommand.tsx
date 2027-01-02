import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { LINKS } from '../constants';

const COMMAND = 'curl -fsSL https://raw.githubusercontent.com/securestor/securestor/main/scripts/install.sh | bash';

const InstallCommand: React.FC = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
    } catch {
      // Not allowed by the browser: the text can still be selected by hand
    }
  };

  return (
    <div className="mt-10 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 pl-4 pr-2 py-2 text-left">
        <code tabIndex={0} aria-label="Install command" className="flex-1 min-w-0 overflow-x-auto whitespace-nowrap py-1 font-mono text-xs text-slate-200">
          {COMMAND}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy the install command"
          className="shrink-0 flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 px-3 py-2 text-sm font-medium text-white transition-colors"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-400">
        Try it on your computer. You need Docker and about 8 GB of memory.{' '}
        <a href={LINKS.installScript} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
          Read the script
        </a>
      </p>
    </div>
  );
};

export default InstallCommand;
