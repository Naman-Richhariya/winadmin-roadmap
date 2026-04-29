import type { ProgressState } from '../hooks/useProgress';
import { ALL_MODULES } from '../data/modules';
import { BADGES } from '../data/badges';

export function exportProgressToJson(progress: ProgressState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      version: '1.0',
      ...progress,
    },
    null,
    2
  );
}

export function downloadJson(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function generateResumeBullets(completedModuleIds: string[]): string[] {
  const bullets: string[] = [];
  const completed = new Set(completedModuleIds);

  if (completed.has('mod-01')) {
    bullets.push(
      'Deployed and managed Windows Server 2022 in Server Core mode using Windows Admin Center and PSRemoting; implemented CIS-based post-install hardening baseline.'
    );
  }
  if (completed.has('mod-02')) {
    bullets.push(
      'Designed and administered multi-site Active Directory forests (FSMO management, Sites & Services topology, replication troubleshooting with repadmin/dcdiag).'
    );
  }
  if (completed.has('mod-03')) {
    bullets.push(
      'Implemented enterprise Group Policy infrastructure (LSDOU processing, WMI filtering, Loopback processing, CIS benchmark hardening GPOs, GP Preferences with ILT).'
    );
  }
  if (completed.has('mod-04')) {
    bullets.push(
      'Configured and administered enterprise DNS (AD-integrated zones, conditional forwarders, aging/scavenging) and DHCP with high-availability failover (Hot Standby and Load Balance modes).'
    );
  }
  if (completed.has('mod-05')) {
    bullets.push(
      'Designed and managed enterprise file services including DFS Namespaces/Replication for multi-site file access, FSRM quotas/file screening, and NTFS permission auditing using PowerShell.'
    );
  }
  if (completed.has('mod-06')) {
    bullets.push(
      'Configured Windows Server storage technologies including iSCSI target/initiator, Storage Spaces with mirror and parity resilience, and Storage Spaces Direct architecture.'
    );
  }
  if (completed.has('mod-07')) {
    bullets.push(
      'Proficient in PowerShell scripting: pipeline/object manipulation, advanced functions with CmdletBinding, structured error handling (Try/Catch), and PowerShell remoting (Invoke-Command).'
    );
  }
  if (completed.has('mod-08')) {
    bullets.push(
      'Authored 20+ PowerShell automation scripts for Active Directory administration: bulk user provisioning from CSV, stale account cleanup, NTFS permission auditing, password expiry reports, and account lockout investigation — published on GitHub.'
    );
  }
  if (completed.has('mod-09')) {
    bullets.push(
      'Implemented PowerShell Desired State Configuration (DSC) to enforce server baseline settings across the estate; configured scheduled automation using Windows Task Scheduler and event-triggered scripts.'
    );
  }
  if (completed.has('mod-10')) {
    bullets.push(
      'Administered Hyper-V environments: vSwitch configuration, Live Migration (shared-nothing), Storage Migration, and Hyper-V Replica for VM-level disaster recovery.'
    );
  }
  if (completed.has('mod-11')) {
    bullets.push(
      'Built and managed Windows Server Failover Clusters: quorum configuration (Cloud Witness), Cluster Shared Volumes, HA Hyper-V VMs, and Cluster-Aware Updating for zero-downtime patching.'
    );
  }
  if (completed.has('mod-12')) {
    bullets.push(
      'Designed and tested backup/DR procedures: Windows Server Backup, VSS-consistent backups, authoritative AD restore from System State, and documented RTO/RPO runbooks for key failure scenarios.'
    );
  }
  if (completed.has('mod-13')) {
    bullets.push(
      'Managed enterprise patch lifecycle using WSUS with ring-based deployment (Pilot → Production), automated approval rules, and PowerShell compliance reporting; familiar with Intune/SCCM patching capabilities.'
    );
  }
  if (completed.has('mod-14')) {
    bullets.push(
      'Deployed and hardened a two-tier PKI with AD Certificate Services: offline Root CA, enterprise Issuing CA, certificate templates with auto-enrollment, OCSP responder, and CA key hardening (4096-bit, SHA-256).'
    );
  }
  if (completed.has('mod-15')) {
    bullets.push(
      'Implemented endpoint and identity security controls: BitLocker with AD key escrow, Windows LAPS for unique local admin passwords, Tier 0/1/2 privileged admin model, and Protected Users security group enforcement.'
    );
  }
  if (completed.has('mod-16')) {
    bullets.push(
      'Working knowledge of Microsoft Entra ID (Azure AD): user/group management, licensing tiers (P1/P2 features), Administrative Units, Managed Identities, and App Registrations.'
    );
  }
  if (completed.has('mod-17')) {
    bullets.push(
      'Deployed and operated Microsoft Entra ID Connect (PHS/PTA) for hybrid identity synchronization; configured Conditional Access policies with MFA enforcement, named locations, and SSPR with writeback.'
    );
  }
  if (completed.has('mod-18')) {
    bullets.push(
      'Administered Microsoft Intune for modern endpoint management: Windows 11 enrollment (Autopilot), compliance policies, configuration profiles (GPO replacement), Win32 app deployment; familiar with Exchange Online, Teams, and SharePoint administration.'
    );
  }

  return bullets;
}

export function downloadSvgAsPng(svgElement: SVGElement, filename: string, size = 400): void {
  const svgData = new XMLSerializer().serializeToString(svgElement);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const img = new Image();
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    ctx.fillStyle = '#0A0E27';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
    URL.revokeObjectURL(url);
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  img.src = url;
}

export function getModuleCompletionStats(progress: ProgressState) {
  const total = ALL_MODULES.length;
  const completed = progress.completedModules.length;
  const inProgress = Object.keys(progress.moduleProgress).filter(
    (id) => !progress.completedModules.includes(id)
  ).length;
  const badges = BADGES.filter((b) => progress.earnedBadges.includes(b.id)).length;

  return { total, completed, inProgress, badges };
}
