import type { Badge } from './types';

export const BADGES: Badge[] = [
  {
    id: 'badge-01',
    name: 'Foundation Builder',
    flavorText: 'The first server is running. The journey begins.',
    moduleId: 'mod-01',
    color: '#3B82F6',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1e3a5f" stroke="#3B82F6" stroke-width="2"/>
  <rect x="15" y="28" width="50" height="30" rx="4" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.5"/>
  <rect x="19" y="32" width="42" height="4" rx="2" fill="#93c5fd"/>
  <rect x="19" y="40" width="20" height="2" rx="1" fill="#60a5fa" opacity="0.7"/>
  <rect x="19" y="44" width="28" height="2" rx="1" fill="#60a5fa" opacity="0.5"/>
  <rect x="19" y="48" width="15" height="2" rx="1" fill="#60a5fa" opacity="0.3"/>
  <circle cx="55" cy="44" r="6" fill="#0f172a" stroke="#60a5fa" stroke-width="1.5"/>
  <circle cx="55" cy="44" r="2" fill="#3B82F6"/>
  <rect x="30" y="58" width="20" height="3" rx="1.5" fill="#3B82F6"/>
  <text x="40" y="74" text-anchor="middle" font-family="monospace" font-size="5" fill="#93c5fd">SERVER CORE</text>
</svg>`,
  },
  {
    id: 'badge-02',
    name: 'Domain Architect',
    flavorText: 'You control the forest. Every tree bows to your schema.',
    moduleId: 'mod-02',
    color: '#8B5CF6',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1e1040" stroke="#8B5CF6" stroke-width="2"/>
  <circle cx="40" cy="32" r="8" fill="#4c1d95" stroke="#a78bfa" stroke-width="1.5"/>
  <circle cx="40" cy="32" r="3" fill="#8B5CF6"/>
  <circle cx="22" cy="50" r="6" fill="#4c1d95" stroke="#a78bfa" stroke-width="1.5"/>
  <circle cx="22" cy="50" r="2.5" fill="#7c3aed"/>
  <circle cx="58" cy="50" r="6" fill="#4c1d95" stroke="#a78bfa" stroke-width="1.5"/>
  <circle cx="58" cy="50" r="2.5" fill="#7c3aed"/>
  <line x1="40" y1="40" x2="22" y2="44" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="40" y1="40" x2="58" y2="44" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="22" y1="56" x2="58" y2="56" stroke="#a78bfa" stroke-width="1" stroke-dasharray="2,3" opacity="0.5"/>
  <text x="40" y="72" text-anchor="middle" font-family="monospace" font-size="5" fill="#c4b5fd">DOMAIN ARCHITECT</text>
</svg>`,
  },
  {
    id: 'badge-03',
    name: 'Policy Enforcer',
    flavorText: 'LSDOU bends to your will. Nothing escapes enforcement.',
    moduleId: 'mod-03',
    color: '#F59E0B',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1c1504" stroke="#F59E0B" stroke-width="2"/>
  <path d="M40 16 L52 24 L52 40 C52 50 40 58 40 58 C40 58 28 50 28 40 L28 24 Z" fill="#78350f" stroke="#F59E0B" stroke-width="1.5"/>
  <path d="M40 22 L48 28 L48 40 C48 47 40 53 40 53 C40 53 32 47 32 40 L32 28 Z" fill="#92400e"/>
  <path d="M34 36 L38 40 L46 32" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="40" y="72" text-anchor="middle" font-family="monospace" font-size="5" fill="#fcd34d">POLICY ENFORCER</text>
</svg>`,
  },
  {
    id: 'badge-04',
    name: 'Network Oracle',
    flavorText: 'DNS never lies to you. DHCP serves at your command.',
    moduleId: 'mod-04',
    color: '#10B981',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#042f1e" stroke="#10B981" stroke-width="2"/>
  <circle cx="40" cy="40" r="20" fill="none" stroke="#10B981" stroke-width="1" opacity="0.4"/>
  <circle cx="40" cy="40" r="12" fill="none" stroke="#10B981" stroke-width="1" opacity="0.6"/>
  <circle cx="40" cy="40" r="5" fill="#10B981"/>
  <line x1="40" y1="20" x2="40" y2="35" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
  <line x1="40" y1="45" x2="40" y2="60" stroke="#34d399" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
  <line x1="20" y1="40" x2="35" y2="40" stroke="#34d399" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
  <line x1="45" y1="40" x2="60" y2="40" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
  <circle cx="40" cy="20" r="4" fill="#065f46" stroke="#34d399" stroke-width="1.5"/>
  <circle cx="60" cy="40" r="4" fill="#065f46" stroke="#34d399" stroke-width="1.5"/>
  <text x="40" y="74" text-anchor="middle" font-family="monospace" font-size="5" fill="#6ee7b7">NETWORK ORACLE</text>
</svg>`,
  },
  {
    id: 'badge-05',
    name: 'File Warden',
    flavorText: 'Permissions granted. Permissions denied. You hold the keys.',
    moduleId: 'mod-05',
    color: '#EC4899',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1f0a15" stroke="#EC4899" stroke-width="2"/>
  <path d="M20 30 L20 56 C20 57 21 58 22 58 L58 58 C59 58 60 57 60 56 L60 30 C60 29 59 28 58 28 L36 28 L32 24 L22 24 C21 24 20 25 20 26 Z" fill="#831843" stroke="#f472b6" stroke-width="1.5"/>
  <rect x="26" y="35" width="28" height="2" rx="1" fill="#f9a8d4" opacity="0.8"/>
  <rect x="26" y="40" width="20" height="2" rx="1" fill="#f9a8d4" opacity="0.6"/>
  <rect x="26" y="45" width="24" height="2" rx="1" fill="#f9a8d4" opacity="0.4"/>
  <circle cx="52" cy="48" r="7" fill="#1f0a15" stroke="#f472b6" stroke-width="1.5"/>
  <circle cx="52" cy="47" r="2.5" fill="none" stroke="#f472b6" stroke-width="1.5"/>
  <rect x="50.5" y="49" width="3" height="4" rx="1" fill="#f472b6"/>
  <text x="40" y="74" text-anchor="middle" font-family="monospace" font-size="5" fill="#fbcfe8">FILE WARDEN</text>
</svg>`,
  },
  {
    id: 'badge-06',
    name: 'Storage Sage',
    flavorText: 'iSCSI, parity, mirror — you speak the language of disks.',
    moduleId: 'mod-06',
    color: '#6366F1',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#0f0a2e" stroke="#6366F1" stroke-width="2"/>
  <ellipse cx="40" cy="30" rx="20" ry="8" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.5"/>
  <rect x="20" y="30" width="40" height="16" fill="#1e1b4b" stroke="none"/>
  <ellipse cx="40" cy="46" rx="20" ry="8" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.5"/>
  <ellipse cx="40" cy="46" rx="20" ry="8" fill="none" stroke="#818cf8" stroke-width="1.5"/>
  <rect x="20" y="24" width="40" height="22" fill="none"/>
  <line x1="20" y1="38" x2="60" y2="38" stroke="#818cf8" stroke-width="1" opacity="0.5"/>
  <circle cx="52" cy="30" r="2" fill="#6366F1"/>
  <circle cx="52" cy="46" r="2" fill="#4f46e5"/>
  <text x="40" y="66" text-anchor="middle" font-family="monospace" font-size="5" fill="#a5b4fc">STORAGE SAGE</text>
  <text x="40" y="74" text-anchor="middle" font-family="monospace" font-size="4.5" fill="#818cf8">S2D READY</text>
</svg>`,
  },
  {
    id: 'badge-07',
    name: 'Shell Wizard',
    flavorText: 'The pipeline flows. Objects bend to your will.',
    moduleId: 'mod-07',
    color: '#06B6D4',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#012a2e" stroke="#06B6D4" stroke-width="2"/>
  <rect x="16" y="20" width="48" height="38" rx="4" fill="#083344" stroke="#22d3ee" stroke-width="1.5"/>
  <rect x="20" y="24" width="40" height="3" rx="1.5" fill="#155e75"/>
  <text x="22" y="35" font-family="monospace" font-size="6" fill="#22d3ee">PS&gt;</text>
  <text x="33" y="35" font-family="monospace" font-size="5.5" fill="#67e8f9">Get-Badge</text>
  <text x="22" y="44" font-family="monospace" font-size="5" fill="#a5f3fc" opacity="0.8">| Where-Object</text>
  <text x="22" y="52" font-family="monospace" font-size="5" fill="#cffafe" opacity="0.6">{$_.Earned}</text>
  <circle cx="58" cy="30" r="3" fill="#0e7490"/>
  <circle cx="58" cy="30" r="1.5" fill="#22d3ee"/>
  <text x="40" y="70" text-anchor="middle" font-family="monospace" font-size="5" fill="#67e8f9">SHELL WIZARD</text>
</svg>`,
  },
  {
    id: 'badge-08',
    name: 'Automation Artisan',
    flavorText: '20 scripts. 0 manual tasks. The machines obey.',
    moduleId: 'mod-08',
    color: '#F97316',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1c0a00" stroke="#F97316" stroke-width="2"/>
  <circle cx="40" cy="38" r="16" fill="#431407" stroke="#fb923c" stroke-width="1.5"/>
  <circle cx="40" cy="38" r="8" fill="#1c0a00" stroke="#fb923c" stroke-width="1"/>
  <line x1="40" y1="22" x2="40" y2="18" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
  <line x1="40" y1="54" x2="40" y2="58" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
  <line x1="24" y1="38" x2="20" y2="38" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
  <line x1="56" y1="38" x2="60" y2="38" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
  <line x1="28.7" y1="26.7" x2="25.9" y2="23.9" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
  <line x1="51.3" y1="49.3" x2="54.1" y2="52.1" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
  <circle cx="40" cy="38" r="3" fill="#F97316"/>
  <line x1="40" y1="35" x2="40" y2="26" stroke="#fdba74" stroke-width="1.5" stroke-linecap="round"/>
  <text x="40" y="70" text-anchor="middle" font-family="monospace" font-size="5" fill="#fdba74">AUTO ARTISAN</text>
</svg>`,
  },
  {
    id: 'badge-09',
    name: 'State Enforcer',
    flavorText: 'Desired is achieved. Drift is corrected. The MOF is law.',
    moduleId: 'mod-09',
    color: '#14B8A6',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#021717" stroke="#14B8A6" stroke-width="2"/>
  <rect x="18" y="22" width="44" height="36" rx="3" fill="#134e4a" stroke="#2dd4bf" stroke-width="1.5"/>
  <rect x="22" y="26" width="36" height="5" rx="2" fill="#0f766e"/>
  <text x="24" y="30.5" font-family="monospace" font-size="4.5" fill="#5eead4">Configuration</text>
  <rect x="22" y="34" width="16" height="2" rx="1" fill="#2dd4bf" opacity="0.6"/>
  <rect x="22" y="38" width="24" height="2" rx="1" fill="#2dd4bf" opacity="0.4"/>
  <rect x="22" y="42" width="20" height="2" rx="1" fill="#2dd4bf" opacity="0.3"/>
  <rect x="22" y="46" width="28" height="2" rx="1" fill="#2dd4bf" opacity="0.5"/>
  <circle cx="54" cy="42" r="7" fill="#021717" stroke="#2dd4bf" stroke-width="1.5"/>
  <path d="M50 42 L53 45 L58 39" stroke="#14B8A6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="40" y="70" text-anchor="middle" font-family="monospace" font-size="5" fill="#5eead4">STATE ENFORCER</text>
</svg>`,
  },
  {
    id: 'badge-10',
    name: 'Hypervisor Hero',
    flavorText: 'VMs live and die at your command. Live migration is your superpower.',
    moduleId: 'mod-10',
    color: '#7C3AED',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1a0b2e" stroke="#7C3AED" stroke-width="2"/>
  <rect x="12" y="28" width="56" height="26" rx="4" fill="#2d1b69" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="16" y="32" width="20" height="18" rx="2" fill="#1a0b2e" stroke="#7c3aed" stroke-width="1"/>
  <rect x="44" y="32" width="20" height="18" rx="2" fill="#1a0b2e" stroke="#7c3aed" stroke-width="1"/>
  <text x="26" y="42.5" text-anchor="middle" font-family="monospace" font-size="5" fill="#a78bfa">VM1</text>
  <text x="54" y="42.5" text-anchor="middle" font-family="monospace" font-size="5" fill="#a78bfa">VM2</text>
  <path d="M36 41 L44 41" stroke="#c4b5fd" stroke-width="1.5" stroke-dasharray="2,2"/>
  <polygon points="43,39 46,41 43,43" fill="#c4b5fd"/>
  <text x="40" y="70" text-anchor="middle" font-family="monospace" font-size="5" fill="#c4b5fd">HYPERVISOR HERO</text>
</svg>`,
  },
  {
    id: 'badge-11',
    name: 'Cluster Commander',
    flavorText: 'Quorum held. CSV mounted. No single point of failure survives.',
    moduleId: 'mod-11',
    color: '#EF4444',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1f0000" stroke="#EF4444" stroke-width="2"/>
  <circle cx="25" cy="35" r="10" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/>
  <circle cx="55" cy="35" r="10" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/>
  <circle cx="40" cy="52" r="10" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.5"/>
  <line x1="35" y1="35" x2="45" y2="35" stroke="#fca5a5" stroke-width="1.5"/>
  <line x1="28" y1="44" x2="35" y2="48" stroke="#fca5a5" stroke-width="1.5"/>
  <line x1="52" y1="44" x2="45" y2="48" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="25" y="37.5" text-anchor="middle" font-family="monospace" font-size="4.5" fill="#fca5a5">N1</text>
  <text x="55" y="37.5" text-anchor="middle" font-family="monospace" font-size="4.5" fill="#fca5a5">N2</text>
  <text x="40" y="54.5" text-anchor="middle" font-family="monospace" font-size="4" fill="#fca5a5">WIT</text>
  <text x="40" y="72" text-anchor="middle" font-family="monospace" font-size="5" fill="#fca5a5">CLUSTER CMD</text>
</svg>`,
  },
  {
    id: 'badge-12',
    name: 'Recovery Ranger',
    flavorText: 'You have tested the restore. You are the only admin who has.',
    moduleId: 'mod-12',
    color: '#0EA5E9',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#00101e" stroke="#0EA5E9" stroke-width="2"/>
  <circle cx="40" cy="38" r="18" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.5"/>
  <path d="M40 24 A14 14 0 0 1 54 38" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" fill="none"/>
  <polygon points="54,34 58,40 50,39" fill="#7dd3fc"/>
  <path d="M40 52 A14 14 0 0 1 26 38" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.5"/>
  <circle cx="40" cy="38" r="4" fill="#0EA5E9"/>
  <text x="40" y="70" text-anchor="middle" font-family="monospace" font-size="5" fill="#7dd3fc">RECOVERY RANGER</text>
</svg>`,
  },
  {
    id: 'badge-13',
    name: 'Patch Marshal',
    flavorText: 'CVE patched. Ring deployed. The fleet is protected.',
    moduleId: 'mod-13',
    color: '#84CC16',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#0f1500" stroke="#84CC16" stroke-width="2"/>
  <path d="M20 36 L40 20 L60 36 L60 56 L20 56 Z" fill="#1a2e05" stroke="#a3e635" stroke-width="1.5"/>
  <rect x="24" y="40" width="10" height="12" rx="1" fill="#3f6212"/>
  <rect x="36" y="35" width="8" height="8" rx="1" fill="#365314"/>
  <rect x="46" y="40" width="10" height="12" rx="1" fill="#3f6212"/>
  <circle cx="40" cy="30" r="5" fill="#1a2e05" stroke="#a3e635" stroke-width="1.5"/>
  <path d="M37 30 L39 32 L43 27" stroke="#84CC16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="40" y="70" text-anchor="middle" font-family="monospace" font-size="5" fill="#bef264">PATCH MARSHAL</text>
</svg>`,
  },
  {
    id: 'badge-14',
    name: 'PKI Sovereign',
    flavorText: 'Root CA offline. Issuing CA trusted. Your certificates are law.',
    moduleId: 'mod-14',
    color: '#F59E0B',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#1c1000" stroke="#F59E0B" stroke-width="2"/>
  <path d="M40 16 L48 20 L52 28 L50 36 L44 40 L40 64 L36 40 L30 36 L28 28 L32 20 Z" fill="#78350f" stroke="#fbbf24" stroke-width="1.5"/>
  <circle cx="40" cy="29" r="5" fill="#fbbf24" opacity="0.9"/>
  <circle cx="36" cy="38" r="3" fill="#f59e0b" opacity="0.7"/>
  <circle cx="44" cy="38" r="3" fill="#f59e0b" opacity="0.7"/>
  <rect x="38" y="44" width="4" height="12" rx="2" fill="#fbbf24" opacity="0.8"/>
  <text x="40" y="74" text-anchor="middle" font-family="monospace" font-size="5" fill="#fcd34d">PKI SOVEREIGN</text>
</svg>`,
  },
  {
    id: 'badge-15',
    name: 'Citadel Guard',
    flavorText: 'Tier 0 protected. LAPS deployed. The castle walls hold.',
    moduleId: 'mod-15',
    color: '#6B7280',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#0f0f0f" stroke="#9CA3AF" stroke-width="2"/>
  <rect x="24" y="30" width="32" height="30" rx="2" fill="#1f2937" stroke="#6b7280" stroke-width="1.5"/>
  <rect x="20" y="26" width="8" height="12" rx="1" fill="#111827" stroke="#6b7280" stroke-width="1"/>
  <rect x="52" y="26" width="8" height="12" rx="1" fill="#111827" stroke="#6b7280" stroke-width="1"/>
  <rect x="36" y="22" width="8" height="14" rx="1" fill="#111827" stroke="#6b7280" stroke-width="1"/>
  <rect x="34" y="44" width="12" height="16" rx="1" fill="#111827" stroke="#6b7280" stroke-width="1"/>
  <circle cx="40" cy="40" r="5" fill="#374151" stroke="#9ca3af" stroke-width="1.5"/>
  <circle cx="40" cy="39.5" r="2" fill="none" stroke="#9ca3af" stroke-width="1.5"/>
  <rect x="39" y="41" width="2" height="3" rx="1" fill="#9ca3af"/>
  <text x="40" y="71" text-anchor="middle" font-family="monospace" font-size="5" fill="#9ca3af">CITADEL GUARD</text>
</svg>`,
  },
  {
    id: 'badge-16',
    name: 'Cloud Initiate',
    flavorText: 'First tenant created. The clouds part. Entra awaits.',
    moduleId: 'mod-16',
    color: '#60A5FA',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#001835" stroke="#60A5FA" stroke-width="2"/>
  <ellipse cx="40" cy="38" rx="22" ry="14" fill="#1e3a5f" stroke="#93c5fd" stroke-width="1.5"/>
  <ellipse cx="30" cy="36" rx="10" ry="8" fill="#1e3a5f" stroke="#93c5fd" stroke-width="1"/>
  <ellipse cx="50" cy="35" rx="12" ry="9" fill="#1e3a5f" stroke="#93c5fd" stroke-width="1"/>
  <line x1="28" y1="52" x2="28" y2="58" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="2,2"/>
  <line x1="40" y1="52" x2="40" y2="58" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="2,2"/>
  <line x1="52" y1="52" x2="52" y2="58" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="2,2"/>
  <circle cx="28" cy="60" r="3" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1"/>
  <circle cx="40" cy="60" r="3" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1"/>
  <circle cx="52" cy="60" r="3" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1"/>
  <text x="40" y="73" text-anchor="middle" font-family="monospace" font-size="5" fill="#93c5fd">CLOUD INITIATE</text>
</svg>`,
  },
  {
    id: 'badge-17',
    name: 'Identity Bridge',
    flavorText: 'On-prem and cloud, united. The sync cycle never breaks.',
    moduleId: 'mod-17',
    color: '#38BDF8',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#001525" stroke="#38BDF8" stroke-width="2"/>
  <rect x="10" y="34" width="20" height="14" rx="3" fill="#0c4a6e" stroke="#7dd3fc" stroke-width="1.5"/>
  <text x="20" y="42.5" text-anchor="middle" font-family="monospace" font-size="5.5" fill="#7dd3fc">AD</text>
  <rect x="50" y="34" width="20" height="14" rx="3" fill="#0c4a6e" stroke="#7dd3fc" stroke-width="1.5"/>
  <text x="60" y="42.5" text-anchor="middle" font-family="monospace" font-size="4" fill="#7dd3fc">Entra</text>
  <path d="M30 40 C37 40 38 35 40 35 C42 35 43 45 50 40" stroke="#38BDF8" stroke-width="2" fill="none" stroke-linecap="round"/>
  <polygon points="48,37.5 51,40 48,42.5" fill="#38BDF8"/>
  <polygon points="32,37.5 29,40 32,42.5" fill="#38BDF8" opacity="0.7"/>
  <circle cx="40" cy="40" r="4" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="40" y="42" text-anchor="middle" font-family="monospace" font-size="4" fill="#7dd3fc">Sync</text>
  <text x="40" y="72" text-anchor="middle" font-family="monospace" font-size="5" fill="#7dd3fc">IDENTITY BRIDGE</text>
</svg>`,
  },
  {
    id: 'badge-18',
    name: 'Cloud Native',
    flavorText: 'Intune manages. M365 serves. The modern workplace is yours.',
    moduleId: 'mod-18',
    color: '#A78BFA',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="40" r="38" fill="#0d0520" stroke="#A78BFA" stroke-width="2"/>
  <rect x="16" y="24" width="20" height="28" rx="3" fill="#2e1065" stroke="#c4b5fd" stroke-width="1.5"/>
  <rect x="44" y="24" width="20" height="28" rx="3" fill="#2e1065" stroke="#c4b5fd" stroke-width="1.5"/>
  <rect x="19" y="27" width="14" height="10" rx="1" fill="#1a0b2e"/>
  <rect x="47" y="27" width="14" height="10" rx="1" fill="#1a0b2e"/>
  <rect x="19" y="39" width="6" height="2" rx="1" fill="#c4b5fd" opacity="0.6"/>
  <rect x="27" y="39" width="6" height="2" rx="1" fill="#c4b5fd" opacity="0.4"/>
  <rect x="47" y="39" width="14" height="2" rx="1" fill="#c4b5fd" opacity="0.6"/>
  <rect x="47" y="43" width="10" height="2" rx="1" fill="#c4b5fd" opacity="0.4"/>
  <circle cx="40" cy="54" r="5" fill="#4c1d95" stroke="#a78bfa" stroke-width="1.5"/>
  <line x1="36" y1="40" x2="36" y2="49" stroke="#a78bfa" stroke-width="1" stroke-dasharray="2,2"/>
  <line x1="44" y1="40" x2="44" y2="49" stroke="#a78bfa" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="40" y="56" text-anchor="middle" font-family="monospace" font-size="4" fill="#c4b5fd">M</text>
  <text x="40" y="71" text-anchor="middle" font-family="monospace" font-size="5" fill="#c4b5fd">CLOUD NATIVE</text>
</svg>`,
  },
];

export const MASTER_BADGE = {
  id: 'master-badge',
  name: 'Windows Admin Master',
  flavorText: 'All 18 modules conquered. Forest architect. Shell wizard. Cloud engineer. This is not a badge. It\'s a transformation.',
  svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="master-badge-svg">
  <defs>
    <radialGradient id="masterGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0A0E27" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="50%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1d4ed8"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="98" fill="#0A0E27" stroke="url(#goldGrad)" stroke-width="3"/>
  <circle cx="100" cy="100" r="90" fill="url(#masterGlow)"/>
  <!-- Outer star rays -->
  <g opacity="0.8">
    <line x1="100" y1="8" x2="100" y2="22" stroke="#F59E0B" stroke-width="2"/>
    <line x1="100" y1="178" x2="100" y2="192" stroke="#F59E0B" stroke-width="2"/>
    <line x1="8" y1="100" x2="22" y2="100" stroke="#F59E0B" stroke-width="2"/>
    <line x1="178" y1="100" x2="192" y2="100" stroke="#F59E0B" stroke-width="2"/>
    <line x1="28.6" y1="28.6" x2="38.5" y2="38.5" stroke="#F59E0B" stroke-width="2"/>
    <line x1="161.5" y1="161.5" x2="171.4" y2="171.4" stroke="#F59E0B" stroke-width="2"/>
    <line x1="171.4" y1="28.6" x2="161.5" y2="38.5" stroke="#F59E0B" stroke-width="2"/>
    <line x1="38.5" y1="161.5" x2="28.6" y2="171.4" stroke="#F59E0B" stroke-width="2"/>
  </g>
  <!-- Main shield -->
  <path d="M100 30 L148 52 L148 96 C148 130 100 158 100 158 C100 158 52 130 52 96 L52 52 Z" fill="url(#blueGrad)" stroke="url(#goldGrad)" stroke-width="2.5"/>
  <!-- Inner shield detail -->
  <path d="M100 42 L138 60 L138 96 C138 122 100 146 100 146 C100 146 62 122 62 96 L62 60 Z" fill="#0D1235" stroke="#3B82F6" stroke-width="1"/>
  <!-- Windows logo inside shield -->
  <rect x="82" y="73" width="13" height="13" rx="2" fill="#3B82F6"/>
  <rect x="97" y="73" width="13" height="13" rx="2" fill="#60a5fa"/>
  <rect x="82" y="88" width="13" height="13" rx="2" fill="#60a5fa"/>
  <rect x="97" y="88" width="13" height="13" rx="2" fill="#3B82F6"/>
  <!-- Gold star burst at top of shield -->
  <circle cx="100" cy="55" r="8" fill="#F59E0B"/>
  <path d="M100 47 L101.5 52.5 L107 51 L103 55 L107 59 L101.5 57.5 L100 63 L98.5 57.5 L93 59 L97 55 L93 51 L98.5 52.5 Z" fill="#FFF" opacity="0.9"/>
  <!-- Bottom text -->
  <text x="100" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="url(#goldGrad)" letter-spacing="2">WINDOWS ADMIN</text>
  <text x="100" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="500" fill="#60a5fa" letter-spacing="3">MASTER</text>
</svg>`,
};

export const getBadgeById = (id: string): Badge | undefined =>
  BADGES.find((b) => b.id === id);
