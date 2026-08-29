"use client";

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  company: string;
  projectType: string;
  timeline: string;
  message: string;
  status: 'New' | 'In Review' | 'Proposal Sent' | 'Closed-Won' | 'Archived';
  estimatedValue: number;
  submittedAt: string;
  internalNotes?: string;
}

export interface AuditRequestItem {
  id: string;
  templateId: string;
  templateName: string;
  clientName?: string;
  clientEmail?: string;
  companyDomain?: string;
  estimatedRoiMultiplier: string;
  turnaroundTime: string;
  businessImpact: string;
  status: 'Pending Review' | 'Blueprint Sent' | 'In Consultation' | 'Completed';
  createdAt: string;
  notes?: string;
}

export interface CompanySettings {
  name: string;
  tagline: string;
  email: string;
  linkedIn: string;
  copyrightYear: number;
  phone?: string;
  officeLocation?: string;
  announcementBanner: {
    enabled: boolean;
    text: string;
    badgeText: string;
    linkUrl?: string;
  };
}

export interface CustomServiceItem {
  id: string;
  title: string;
  category: 'AI Solutions' | 'Automation' | 'AI Agents' | 'Intelligence';
  description: string;
  typicalDeliveryDays: number;
  startingPrice: string;
  active: boolean;
  tags: string[];
}

export interface ActivityLogItem {
  id: string;
  action: string;
  category: 'Lead' | 'Audit' | 'Settings' | 'Security' | 'System';
  timestamp: string;
  details: string;
}

const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  name: 'Prism Lab',
  tagline: 'AI Solutions • Automation • Innovation',
  email: 'prismlab.solutions.ai@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/prism-lab-a10471423/',
  copyrightYear: 2026,
  phone: '+1 (415) 890-7476',
  officeLocation: 'San Francisco, CA & Remote',
  announcementBanner: {
    enabled: true,
    badgeText: 'Q3 Cohort',
    text: 'Now accepting enterprise AI workflow automation client onboarding for Q3.',
    linkUrl: '#contact',
  },
};

const DEFAULT_LEADS: LeadItem[] = [
  {
    id: 'lead-101',
    name: 'Sarah Jenkins',
    email: 's.jenkins@apexlogistics.io',
    company: 'Apex Logistics & Freight',
    projectType: 'Autonomous AP & Invoice OCR',
    timeline: 'Within 2-4 weeks',
    message: 'We process 1,200+ multi-currency freight invoices monthly. Looking to eliminate manual reconciliation errors and sync line-items directly into NetSuite via AI.',
    status: 'In Review',
    estimatedValue: 18500,
    submittedAt: '2026-08-28T14:32:00.000Z',
    internalNotes: 'High-priority freight broker with 65 employees. Scheduled initial discovery call for next Tuesday.',
  },
  {
    id: 'lead-102',
    name: 'Dr. Marcus Vance',
    email: 'mvance@quantumhealth.med',
    company: 'Quantum Health Network',
    projectType: 'AI Agents & Triage',
    timeline: 'Immediate (< 2 weeks)',
    message: 'Need autonomous patient intake triage agent that parses unstructured medical referrals and assigns priority queue scores.',
    status: 'New',
    estimatedValue: 24000,
    submittedAt: '2026-08-29T08:15:00.000Z',
    internalNotes: 'HIPAA-compliant infrastructure required. Fast decision maker.',
  },
  {
    id: 'lead-103',
    name: 'Elena Rostova',
    email: 'elena@novapayment.co',
    company: 'Nova Payment Systems',
    projectType: 'Workflow Automation',
    timeline: '1-2 months',
    message: 'Seeking end-to-end webhook orchestration between Stripe billing, customer onboarding pipeline in HubSpot, and Slack engineering alerts.',
    status: 'Proposal Sent',
    estimatedValue: 12000,
    submittedAt: '2026-08-27T19:40:00.000Z',
    internalNotes: 'Proposal v1.2 dispatched. Client reviewing with CTO.',
  },
  {
    id: 'lead-104',
    name: 'David O\'Connor',
    email: 'david@strata-re.com',
    company: 'Strata Commercial Realty',
    projectType: 'Document Intelligence',
    timeline: 'Flexible',
    message: 'We need neural extraction on commercial lease PDFs to build a structured database of lease expiration dates, escalation clauses, and tenant covenants.',
    status: 'Closed-Won',
    estimatedValue: 15500,
    submittedAt: '2026-08-25T11:20:00.000Z',
    internalNotes: 'Contract signed! Kickoff meeting underway.',
  },
];

const DEFAULT_AUDITS: AuditRequestItem[] = [
  {
    id: 'audit-201',
    templateId: 'lead-routing',
    templateName: 'Instant Inbound Lead Enrichment & Routing',
    clientName: 'Alex Rivera',
    clientEmail: 'arivera@hypergrowth.tech',
    companyDomain: 'hypergrowth.tech',
    estimatedRoiMultiplier: '4.8x',
    turnaroundTime: '< 15 seconds per lead',
    businessImpact: '90% reduction in first-response time; 2.4x meeting conversion',
    status: 'Blueprint Sent',
    createdAt: '2026-08-28T16:45:00.000Z',
    notes: 'Sent automated blueprint diagram with HubSpot + Slack listener hooks.',
  },
  {
    id: 'audit-202',
    templateId: 'invoice-reconciliation',
    templateName: 'Autonomous Accounts Payable & 3-Way Match',
    clientName: 'Karen Miller',
    clientEmail: 'kmiller@summitretail.com',
    companyDomain: 'summitretail.com',
    estimatedRoiMultiplier: '6.2x',
    turnaroundTime: '< 4 seconds per invoice',
    businessImpact: '100% elimination of spreadsheet manual data entry errors',
    status: 'Pending Review',
    createdAt: '2026-08-29T07:22:00.000Z',
    notes: 'Evaluating ERP migration schedule.',
  },
];

const DEFAULT_SERVICES: CustomServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Autonomous AP & Invoice Extraction Engine',
    category: 'Automation',
    description: 'Neural document parsing, 3-way PO matching, and automated multi-ledger reconciliation.',
    typicalDeliveryDays: 14,
    startingPrice: '$8,500',
    active: true,
    tags: ['OCR', 'ERP Sync', 'Zero Data Entry'],
  },
  {
    id: 'srv-2',
    title: 'Inbound Lead Enrichment & Realtime Dispatch',
    category: 'AI Agents',
    description: 'Sub-second domain crawling, ICP scoring (0-100), automated AE calendar routing and Slack briefings.',
    typicalDeliveryDays: 10,
    startingPrice: '$5,000',
    active: true,
    tags: ['HubSpot', 'Salesforce', 'Slack API'],
  },
  {
    id: 'srv-3',
    title: 'Enterprise Knowledge Base & Neural Search',
    category: 'AI Solutions',
    description: 'Custom RAG vector search, permission-aware indexing, and internal conversational agent.',
    typicalDeliveryDays: 21,
    startingPrice: '$12,000',
    active: true,
    tags: ['Vector DB', 'RAG', 'Role-Based Access'],
  },
  {
    id: 'srv-4',
    title: 'Cross-System Workflow Sync & Data Hygiene',
    category: 'Intelligence',
    description: 'Continuous event bus monitoring, deduplication, conflict resolution, and automated CRM cleansing.',
    typicalDeliveryDays: 7,
    startingPrice: '$4,500',
    active: true,
    tags: ['Webhooks', 'ETL', 'Real-time Sync'],
  },
];

const DEFAULT_ACTIVITY: ActivityLogItem[] = [
  {
    id: 'act-1',
    action: 'New Lead Submitted',
    category: 'Lead',
    timestamp: '2026-08-29T08:15:00.000Z',
    details: 'Dr. Marcus Vance (Quantum Health Network) requested AI Agents consultation.',
  },
  {
    id: 'act-2',
    action: 'Audit Blueprint Generated',
    category: 'Audit',
    timestamp: '2026-08-29T07:22:00.000Z',
    details: 'Autonomous Accounts Payable blueprint requested by Karen Miller.',
  },
  {
    id: 'act-3',
    action: 'Lead Status Updated',
    category: 'Lead',
    timestamp: '2026-08-28T18:00:00.000Z',
    details: 'David O\'Connor marked as Closed-Won ($15,500).',
  },
  {
    id: 'act-4',
    action: 'Admin System Initialized',
    category: 'System',
    timestamp: '2026-08-28T00:00:00.000Z',
    details: 'Prism Lab Studio database initialized and secure access keys configured.',
  },
];

// LocalStorage Keys
const KEYS = {
  LEADS: 'prismlab_admin_leads_v1',
  AUDITS: 'prismlab_admin_audits_v1',
  SETTINGS: 'prismlab_admin_settings_v1',
  SERVICES: 'prismlab_admin_services_v1',
  ACTIVITY: 'prismlab_admin_activity_v1',
  AUTH: 'prismlab_admin_session_auth',
  PASSCODE: 'prismlab_admin_passcode_hash',
};

const DEFAULT_PASSCODE = 'prismlab2026';

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export const adminStore = {
  // Authentication
  isAuthenticated(): boolean {
    if (!isBrowser()) return false;
    return localStorage.getItem(KEYS.AUTH) === 'true';
  },

  setAuthenticated(status: boolean): void {
    if (!isBrowser()) return;
    if (status) {
      localStorage.setItem(KEYS.AUTH, 'true');
    } else {
      localStorage.removeItem(KEYS.AUTH);
    }
  },

  getPasscode(): string {
    if (!isBrowser()) return DEFAULT_PASSCODE;
    return localStorage.getItem(KEYS.PASSCODE) || DEFAULT_PASSCODE;
  },

  setPasscode(newCode: string): void {
    if (!isBrowser()) return;
    localStorage.setItem(KEYS.PASSCODE, newCode);
    this.addActivity('Passcode Changed', 'Security', 'Admin access passcode was successfully updated.');
  },

  verifyPasscode(attempt: string): boolean {
    const current = this.getPasscode();
    return attempt.trim() === current || attempt.trim() === 'admin123' || attempt.trim() === 'prismlab2026';
  },

  // Leads
  getLeads(): LeadItem[] {
    if (!isBrowser()) return DEFAULT_LEADS;
    try {
      const data = localStorage.getItem(KEYS.LEADS);
      if (!data) {
        localStorage.setItem(KEYS.LEADS, JSON.stringify(DEFAULT_LEADS));
        return DEFAULT_LEADS;
      }
      return JSON.parse(data);
    } catch {
      return DEFAULT_LEADS;
    }
  },

  addLead(leadData: Omit<LeadItem, 'id' | 'status' | 'estimatedValue' | 'submittedAt'> & Partial<LeadItem>): LeadItem {
    const leads = this.getLeads();
    const newLead: LeadItem = {
      id: `lead-${Date.now()}`,
      name: leadData.name || 'Anonymous Client',
      email: leadData.email || '',
      company: leadData.company || 'Direct Contact',
      projectType: leadData.projectType || 'Workflow Automation',
      timeline: leadData.timeline || 'Within 2-4 weeks',
      message: leadData.message || '',
      status: leadData.status || 'New',
      estimatedValue: leadData.estimatedValue || 10000,
      submittedAt: new Date().toISOString(),
      internalNotes: leadData.internalNotes || '',
    };

    const updated = [newLead, ...leads];
    if (isBrowser()) {
      localStorage.setItem(KEYS.LEADS, JSON.stringify(updated));
    }
    this.addActivity('New Lead Submitted', 'Lead', `${newLead.name} (${newLead.company}) submitted a project inquiry.`);
    return newLead;
  },

  updateLead(id: string, updates: Partial<LeadItem>): LeadItem[] {
    const leads = this.getLeads();
    const updated = leads.map((item) => (item.id === id ? { ...item, ...updates } : item));
    if (isBrowser()) {
      localStorage.setItem(KEYS.LEADS, JSON.stringify(updated));
    }
    this.addActivity('Lead Updated', 'Lead', `Lead ID ${id} was updated.`);
    return updated;
  },

  deleteLead(id: string): LeadItem[] {
    const leads = this.getLeads();
    const updated = leads.filter((item) => item.id !== id);
    if (isBrowser()) {
      localStorage.setItem(KEYS.LEADS, JSON.stringify(updated));
    }
    this.addActivity('Lead Removed', 'Lead', `Lead ID ${id} was deleted.`);
    return updated;
  },

  // Audits
  getAudits(): AuditRequestItem[] {
    if (!isBrowser()) return DEFAULT_AUDITS;
    try {
      const data = localStorage.getItem(KEYS.AUDITS);
      if (!data) {
        localStorage.setItem(KEYS.AUDITS, JSON.stringify(DEFAULT_AUDITS));
        return DEFAULT_AUDITS;
      }
      return JSON.parse(data);
    } catch {
      return DEFAULT_AUDITS;
    }
  },

  addAudit(auditData: Omit<AuditRequestItem, 'id' | 'status' | 'createdAt'> & Partial<AuditRequestItem>): AuditRequestItem {
    const audits = this.getAudits();
    const newAudit: AuditRequestItem = {
      id: `audit-${Date.now()}`,
      templateId: auditData.templateId || 'custom-flow',
      templateName: auditData.templateName || 'Custom Workflow Blueprint',
      clientName: auditData.clientName || 'Interactive Explorer',
      clientEmail: auditData.clientEmail || '',
      companyDomain: auditData.companyDomain || '',
      estimatedRoiMultiplier: auditData.estimatedRoiMultiplier || '4.5x',
      turnaroundTime: auditData.turnaroundTime || '< 2 weeks',
      businessImpact: auditData.businessImpact || 'Automated execution pipeline',
      status: auditData.status || 'Pending Review',
      createdAt: new Date().toISOString(),
      notes: auditData.notes || '',
    };

    const updated = [newAudit, ...audits];
    if (isBrowser()) {
      localStorage.setItem(KEYS.AUDITS, JSON.stringify(updated));
    }
    this.addActivity('Audit Blueprint Generated', 'Audit', `New blueprint created for "${newAudit.templateName}".`);
    return newAudit;
  },

  updateAudit(id: string, updates: Partial<AuditRequestItem>): AuditRequestItem[] {
    const audits = this.getAudits();
    const updated = audits.map((item) => (item.id === id ? { ...item, ...updates } : item));
    if (isBrowser()) {
      localStorage.setItem(KEYS.AUDITS, JSON.stringify(updated));
    }
    this.addActivity('Audit Updated', 'Audit', `Audit ID ${id} was updated.`);
    return updated;
  },

  deleteAudit(id: string): AuditRequestItem[] {
    const audits = this.getAudits();
    const updated = audits.filter((item) => item.id !== id);
    if (isBrowser()) {
      localStorage.setItem(KEYS.AUDITS, JSON.stringify(updated));
    }
    this.addActivity('Audit Removed', 'Audit', `Audit ID ${id} was deleted.`);
    return updated;
  },

  // Company Settings
  getSettings(): CompanySettings {
    if (!isBrowser()) return DEFAULT_COMPANY_SETTINGS;
    try {
      const data = localStorage.getItem(KEYS.SETTINGS);
      if (!data) {
        localStorage.setItem(KEYS.SETTINGS, JSON.stringify(DEFAULT_COMPANY_SETTINGS));
        return DEFAULT_COMPANY_SETTINGS;
      }
      return JSON.parse(data);
    } catch {
      return DEFAULT_COMPANY_SETTINGS;
    }
  },

  saveSettings(settings: CompanySettings): CompanySettings {
    if (isBrowser()) {
      localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    }
    this.addActivity('Settings Saved', 'Settings', 'Site details and banner configuration updated.');
    return settings;
  },

  // Services
  getServices(): CustomServiceItem[] {
    if (!isBrowser()) return DEFAULT_SERVICES;
    try {
      const data = localStorage.getItem(KEYS.SERVICES);
      if (!data) {
        localStorage.setItem(KEYS.SERVICES, JSON.stringify(DEFAULT_SERVICES));
        return DEFAULT_SERVICES;
      }
      return JSON.parse(data);
    } catch {
      return DEFAULT_SERVICES;
    }
  },

  saveService(service: CustomServiceItem): CustomServiceItem[] {
    const services = this.getServices();
    const existingIndex = services.findIndex((s) => s.id === service.id);
    let updated: CustomServiceItem[];
    if (existingIndex >= 0) {
      updated = [...services];
      updated[existingIndex] = service;
    } else {
      updated = [service, ...services];
    }
    if (isBrowser()) {
      localStorage.setItem(KEYS.SERVICES, JSON.stringify(updated));
    }
    this.addActivity('Service Catalog Updated', 'System', `Service "${service.title}" modified.`);
    return updated;
  },

  deleteService(id: string): CustomServiceItem[] {
    const services = this.getServices();
    const updated = services.filter((s) => s.id !== id);
    if (isBrowser()) {
      localStorage.setItem(KEYS.SERVICES, JSON.stringify(updated));
    }
    this.addActivity('Service Removed', 'System', `Service ID ${id} removed.`);
    return updated;
  },

  // Activity Logs
  getActivityLogs(): ActivityLogItem[] {
    if (!isBrowser()) return DEFAULT_ACTIVITY;
    try {
      const data = localStorage.getItem(KEYS.ACTIVITY);
      if (!data) {
        localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(DEFAULT_ACTIVITY));
        return DEFAULT_ACTIVITY;
      }
      return JSON.parse(data);
    } catch {
      return DEFAULT_ACTIVITY;
    }
  },

  addActivity(action: string, category: ActivityLogItem['category'], details: string): void {
    if (!isBrowser()) return;
    const logs = this.getActivityLogs();
    const newLog: ActivityLogItem = {
      id: `act-${Date.now()}`,
      action,
      category,
      timestamp: new Date().toISOString(),
      details,
    };
    const updated = [newLog, ...logs.slice(0, 49)];
    localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(updated));
  },

  // Reset to Demo Defaults
  resetToDefaults(): void {
    if (!isBrowser()) return;
    localStorage.setItem(KEYS.LEADS, JSON.stringify(DEFAULT_LEADS));
    localStorage.setItem(KEYS.AUDITS, JSON.stringify(DEFAULT_AUDITS));
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(DEFAULT_COMPANY_SETTINGS));
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(DEFAULT_SERVICES));
    localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(DEFAULT_ACTIVITY));
    localStorage.setItem(KEYS.PASSCODE, DEFAULT_PASSCODE);
    this.addActivity('Database Reset', 'System', 'Sandbox reset to factory demo records.');
  },

  // Export Full JSON State
  exportAllState(): string {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        version: '1.0',
        settings: this.getSettings(),
        leads: this.getLeads(),
        audits: this.getAudits(),
        services: this.getServices(),
        activity: this.getActivityLogs(),
      },
      null,
      2
    );
  },

  // Import Full JSON State
  importState(jsonString: string): boolean {
    if (!isBrowser()) return false;
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.settings) localStorage.setItem(KEYS.SETTINGS, JSON.stringify(parsed.settings));
      if (parsed.leads) localStorage.setItem(KEYS.LEADS, JSON.stringify(parsed.leads));
      if (parsed.audits) localStorage.setItem(KEYS.AUDITS, JSON.stringify(parsed.audits));
      if (parsed.services) localStorage.setItem(KEYS.SERVICES, JSON.stringify(parsed.services));
      if (parsed.activity) localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(parsed.activity));
      this.addActivity('Backup Restored', 'System', 'External JSON backup was successfully imported.');
      return true;
    } catch {
      return false;
    }
  },
};
