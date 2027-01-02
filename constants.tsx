import { 
  Box, 
  ShieldCheck, 
  Globe, 
  Server, 
  Database, 
  Lock, 
  Activity, 
  Zap,
  Layers,
  Search,
  FileCode,
  Key
} from 'lucide-react';
import { Feature, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'CRA', href: '#cra' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'Enterprise', href: '#enterprise' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const LINKS = {
  github: 'https://github.com/securestor/securestor',
  docs: 'https://github.com/securestor/securestor#readme',
  craGuide: 'https://github.com/securestor/securestor/blob/main/docs/CRA_PRODUCTS_AND_TECHNICAL_FILE.md',
  releases: 'https://github.com/securestor/securestor/releases',
  installScript: 'https://github.com/securestor/securestor/blob/main/scripts/install.sh',
  discussions: 'https://github.com/securestor/securestor/discussions',
  license: 'https://github.com/securestor/securestor/blob/main/LICENSE',
  salesEmail: 'sales@securestor.io',
  privacyEmail: 'privacy@securestor.io',
};

/** Event used by pricing CTAs to preselect a plan in the contact form. */
export const SELECT_PLAN_EVENT = 'securestor:select-plan';

export const selectPlan = (plan: string) => {
  window.dispatchEvent(new CustomEvent(SELECT_PLAN_EVENT, { detail: plan }));
};

export const FEATURES: Feature[] = [
  // Artifact Management
  {
    title: 'Multi-Format Support',
    description: 'Unified storage for Docker, npm, PyPI, NuGet, Maven, Helm, and Generic artifacts.',
    icon: Layers,
    category: 'management'
  },
  {
    title: 'Works With Your Clients',
    description: 'docker, npm, pip, twine and dotnet talk to SecureStor directly, no plugins needed.',
    icon: Box,
    category: 'management'
  },
  {
    title: 'Erasure Coding',
    description: 'Configurable Reed-Solomon schemes (e.g. 8+4, 16+8) spread across disks for durability.',
    icon: Database,
    category: 'management'
  },
  
  // Security
  {
    title: 'Automated Scanning',
    description: 'Integrated detection using Grype, Trivy, OSV-Scanner and OWASP dep-scan.',
    icon: Search,
    category: 'security'
  },
  {
    title: 'Compliance Auditing',
    description: 'A download gate for risky artifacts, license checks, and a tamper-evident audit log.',
    icon: FileCode,
    category: 'security'
  },
  {
    title: 'Alerts',
    description: 'Notifications when scans find critical vulnerabilities.',
    icon: Activity,
    category: 'security'
  },

  // Enterprise
  {
    title: 'SSO & RBAC',
    description: 'Separate tenants, roles and API keys, with OIDC sign-in through Keycloak, Okta, Entra ID and others.',
    icon: Key,
    category: 'enterprise'
  },
  {
    title: 'Storage Replication',
    description: 'Copies of every artifact on additional storage nodes, local or S3.',
    icon: Globe,
    category: 'enterprise'
  },
  {
    title: 'Smart Caching',
    description: 'Caches packages from public registries, and scans them before your builds get them.',
    icon: Zap,
    category: 'proxy'
  }
];