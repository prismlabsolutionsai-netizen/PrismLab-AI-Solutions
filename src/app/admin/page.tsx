"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Shield,
  Key,
  Users,
  Mail,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  CheckCircle,
  Clock,
  Download,
  Upload,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Layers,
  Eye,
  Check,
  Copy,
  X,
  ChevronRight,
  AlertCircle,
  Phone,
  Building,
  RefreshCw,
  Zap,
  Globe,
  Sliders,
  DollarSign,
  ArrowUpRight,
  Lock,
  Unlock,
} from 'lucide-react';
import {
  adminStore,
  LeadItem,
  AuditRequestItem,
  CompanySettings,
  CustomServiceItem,
  ActivityLogItem,
} from '../../lib/adminStore';
import { PrismLogo } from '../../components/PrismLogo';

type AdminTab = 'overview' | 'leads' | 'audits' | 'content' | 'services' | 'analytics' | 'settings';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcodeAttempt, setPasscodeAttempt] = useState<string>('');
  const [passcodeError, setPasscodeError] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Loaded Data
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [audits, setAudits] = useState<AuditRequestItem[]>([]);
  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [services, setServices] = useState<CustomServiceItem[]>([]);
  const [activity, setActivity] = useState<ActivityLogItem[]>([]);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [selectedAudit, setSelectedAudit] = useState<AuditRequestItem | null>(null);

  // New Item Modals
  const [showAddLeadModal, setShowAddLeadModal] = useState<boolean>(false);
  const [showAddServiceModal, setShowAddServiceModal] = useState<boolean>(false);

  // Forms state
  const [newLeadForm, setNewLeadForm] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Workflow Automation',
    timeline: 'Within 2-4 weeks',
    message: '',
    estimatedValue: 12000,
    status: 'New' as LeadItem['status'],
  });

  const [newServiceForm, setNewServiceForm] = useState({
    title: '',
    category: 'Automation' as CustomServiceItem['category'],
    description: '',
    typicalDeliveryDays: 14,
    startingPrice: '$6,000',
    tags: 'API, AI, Automation',
  });

  // Settings Edit State
  const [editSettingsForm, setEditSettingsForm] = useState<CompanySettings | null>(null);
  const [settingsSaved, setSettingsSaved] = useState<boolean>(false);

  // Passcode update state
  const [newPasscode, setNewPasscode] = useState<string>('');
  const [passcodeSuccess, setPasscodeSuccess] = useState<string>('');

  // Toast / Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Load Initial Session & Data
  useEffect(() => {
    const authStatus = adminStore.isAuthenticated();
    setIsAuthenticated(authStatus);
    if (authStatus) {
      loadAllData();
    }
  }, []);

  const loadAllData = () => {
    setLeads(adminStore.getLeads());
    setAudits(adminStore.getAudits());
    const currentSettings = adminStore.getSettings();
    setSettings(currentSettings);
    setEditSettingsForm(currentSettings);
    setServices(adminStore.getServices());
    setActivity(adminStore.getActivityLogs());
  };

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminStore.verifyPasscode(passcodeAttempt)) {
      adminStore.setAuthenticated(true);
      setIsAuthenticated(true);
      setPasscodeError('');
      loadAllData();
      showToast('Welcome to Prism Lab Admin Suite');
    } else {
      setPasscodeError('Invalid administrative passcode. Please try again.');
    }
  };

  const handleQuickDemoLogin = () => {
    setPasscodeAttempt('prismlab2026');
    adminStore.setAuthenticated(true);
    setIsAuthenticated(true);
    setPasscodeError('');
    loadAllData();
    showToast('Authenticated via Master Passcode');
  };

  const handleLogout = () => {
    adminStore.setAuthenticated(false);
    setIsAuthenticated(false);
    setPasscodeAttempt('');
    setSelectedLead(null);
    setSelectedAudit(null);
  };

  // Lead Actions
  const handleUpdateLeadStatus = (id: string, newStatus: LeadItem['status']) => {
    const updated = adminStore.updateLead(id, { status: newStatus });
    setLeads(updated);
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    showToast(`Lead status updated to ${newStatus}`);
  };

  const handleSaveLeadNotes = (id: string, notes: string) => {
    const updated = adminStore.updateLead(id, { internalNotes: notes });
    setLeads(updated);
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, internalNotes: notes });
    }
    showToast('Lead notes saved');
  };

  const handleDeleteLead = (id: string) => {
    if (confirm('Are you sure you want to remove this lead record?')) {
      const updated = adminStore.deleteLead(id);
      setLeads(updated);
      if (selectedLead?.id === id) setSelectedLead(null);
      showToast('Lead removed');
    }
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    adminStore.addLead(newLeadForm);
    setLeads(adminStore.getLeads());
    setShowAddLeadModal(false);
    setNewLeadForm({
      name: '',
      email: '',
      company: '',
      projectType: 'Workflow Automation',
      timeline: 'Within 2-4 weeks',
      message: '',
      estimatedValue: 12000,
      status: 'New',
    });
    showToast('New lead added to pipeline');
  };

  // Audit Actions
  const handleUpdateAuditStatus = (id: string, status: AuditRequestItem['status']) => {
    const updated = adminStore.updateAudit(id, { status });
    setAudits(updated);
    if (selectedAudit?.id === id) {
      setSelectedAudit({ ...selectedAudit, status });
    }
    showToast(`Audit status updated to ${status}`);
  };

  const handleDeleteAudit = (id: string) => {
    if (confirm('Are you sure you want to delete this blueprint request?')) {
      const updated = adminStore.deleteAudit(id);
      setAudits(updated);
      if (selectedAudit?.id === id) setSelectedAudit(null);
      showToast('Audit record deleted');
    }
  };

  // Settings Actions
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSettingsForm) return;
    const saved = adminStore.saveSettings(editSettingsForm);
    setSettings(saved);
    setSettingsSaved(true);
    showToast('Studio settings successfully saved!');
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  // Service Actions
  const handleCreateService = (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = newServiceForm.tags.split(',').map((t) => t.trim()).filter(Boolean);
    const newService: CustomServiceItem = {
      id: `srv-${Date.now()}`,
      title: newServiceForm.title,
      category: newServiceForm.category,
      description: newServiceForm.description,
      typicalDeliveryDays: Number(newServiceForm.typicalDeliveryDays) || 10,
      startingPrice: newServiceForm.startingPrice,
      active: true,
      tags: tagArray,
    };
    adminStore.saveService(newService);
    setServices(adminStore.getServices());
    setShowAddServiceModal(false);
    setNewServiceForm({
      title: '',
      category: 'Automation',
      description: '',
      typicalDeliveryDays: 14,
      startingPrice: '$6,000',
      tags: 'API, AI, Automation',
    });
    showToast('New service published to catalog');
  };

  const handleToggleService = (service: CustomServiceItem) => {
    const updated = adminStore.saveService({ ...service, active: !service.active });
    setServices(adminStore.getServices());
    showToast(`Service "${service.title}" ${service.active ? 'disabled' : 'activated'}`);
  };

  const handleDeleteService = (id: string) => {
    if (confirm('Remove this service from the catalog?')) {
      const updated = adminStore.deleteService(id);
      setServices(updated);
      showToast('Service removed');
    }
  };

  // Passcode Actions
  const handleChangePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasscode.length < 4) {
      setPasscodeSuccess('Passcode must be at least 4 characters');
      return;
    }
    adminStore.setPasscode(newPasscode);
    setNewPasscode('');
    setPasscodeSuccess('Admin passcode successfully updated!');
    setTimeout(() => setPasscodeSuccess(''), 3500);
  };

  // Export CSV
  const handleExportLeadsCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Company', 'Project Type', 'Timeline', 'Status', 'Estimated Value ($)', 'Submitted Date', 'Message'];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email}"`,
      `"${l.company.replace(/"/g, '""')}"`,
      `"${l.projectType}"`,
      `"${l.timeline}"`,
      `"${l.status}"`,
      l.estimatedValue,
      `"${new Date(l.submittedAt).toLocaleDateString()}"`,
      `"${(l.message || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `prismlab_leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leads CSV exported');
  };

  // Export Full JSON State
  const handleExportFullJSON = () => {
    const jsonStr = adminStore.exportAllState();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `prismlab_full_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Full system backup downloaded');
  };

  // Import JSON State
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        const content = event.target?.result as string;
        const success = adminStore.importState(content);
        if (success) {
          loadAllData();
          showToast('Backup restored successfully!');
        } else {
          alert('Invalid backup JSON format');
        }
      };
    }
  };

  // Reset Sandbox
  const handleResetSandbox = () => {
    if (confirm('Reset all leads, audits, and settings to original factory demo data? This cannot be undone.')) {
      adminStore.resetToDefaults();
      loadAllData();
      showToast('Sandbox reset to demo defaults');
    }
  };

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return leads.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.projectType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.message && item.message.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus = leadStatusFilter === 'All' || item.status === leadStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [leads, searchQuery, leadStatusFilter]);

  // Executive Metrics
  const metrics = useMemo(() => {
    const totalPipelineValue = leads.reduce((acc, curr) => acc + (curr.estimatedValue || 0), 0);
    const newLeadsCount = leads.filter((l) => l.status === 'New').length;
    const closedWonCount = leads.filter((l) => l.status === 'Closed-Won').length;
    const conversionRate = leads.length > 0 ? ((closedWonCount / leads.length) * 100).toFixed(1) : '0';
    return {
      totalLeads: leads.length,
      newLeads: newLeadsCount,
      totalPipelineValue,
      totalAudits: audits.length,
      conversionRate,
    };
  }, [leads, audits]);

  // -------------------------------------------------------------
  // VIEW: UNAUTHENTICATED / LOGIN SCREEN
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9FE] text-[#0F172A] flex flex-col justify-between selection:bg-violet-500/20 selection:text-violet-900">
        {/* Background glow backdrops */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-40 w-96 h-96 bg-violet-300/30 rounded-full blur-3xl"></div>
        </div>

        {/* Minimal Header */}
        <header className="relative z-10 p-6 flex items-center justify-between max-w-6xl mx-auto w-full">
          <Link href="/" className="flex items-center gap-3 group">
            <PrismLogo size="sm" showText={true} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-violet-700 bg-white/80 border border-purple-200/80 px-3.5 py-2 rounded-xl backdrop-blur-md transition-all shadow-xs"
          >
            <span>Back to Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        {/* Login Central Card */}
        <main className="relative z-10 flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white/95 border border-purple-200/90 rounded-3xl p-8 shadow-xl backdrop-blur-xl">
            {/* Top Icon & Badge */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/25 mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Shield className="w-3 h-3 text-violet-600" />
                <span>Prism Lab Executive Suite</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Studio Admin Portal
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Enter your administrative key to access client leads, workflow blueprints, and site controls.
              </p>
            </div>

            {/* Error message */}
            {passcodeError && (
              <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-rose-700 text-xs font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{passcodeError}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Administrative Key / Passcode
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passcodeAttempt}
                    onChange={(e) => setPasscodeAttempt(e.target.value)}
                    placeholder="Enter admin passcode"
                    className="w-full px-4 py-3 rounded-2xl bg-purple-50/50 border border-purple-200 text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all pr-10"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showPassword ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm shadow-md shadow-violet-600/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <span>Authorize & Enter Studio</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Helper */}
            <div className="mt-6 pt-5 border-t border-purple-100 flex flex-col items-center gap-2 text-center">
              <span className="text-[11px] text-slate-500">
                Default Master Passcode: <code className="font-mono font-bold text-violet-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">prismlab2026</code>
              </span>
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="text-xs font-semibold text-violet-600 hover:text-violet-800 underline underline-offset-4 transition-colors"
              >
                Click to Auto-Authenticate
              </button>
            </div>
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="relative z-10 p-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Prism Lab AI Solutions. Secure Control Plane.
        </footer>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW: AUTHENTICATED ADMIN DASHBOARD
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#FAF9FE] text-[#0F172A] flex flex-col font-sans selection:bg-violet-500/20 selection:text-violet-900">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className="px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs font-semibold shadow-2xl flex items-center gap-2.5 border border-slate-700">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-purple-200/80 px-4 sm:px-6 lg:px-8 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & Platform Status */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <PrismLogo size="sm" showText={true} />
            </Link>

            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Admin Suite Live</span>
            </div>
          </div>

          {/* Quick Actions & Profile */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-slate-700 hover:text-violet-700 text-xs font-semibold transition-all shadow-xs"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleExportFullJSON}
              title="Download Full System Backup"
              className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-purple-50 border border-purple-200 text-slate-700 text-xs font-semibold transition-all shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-violet-600" />
              <span>Backup JSON</span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold transition-all shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Admin Body Container */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col">
        
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-3 mb-6 border-b border-purple-100 scrollbar-none">
          
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'leads'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Inquiries & Leads</span>
            {metrics.newLeads > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                activeTab === 'leads' ? 'bg-white text-violet-700' : 'bg-violet-600 text-white'
              }`}>
                {metrics.newLeads}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('audits')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'audits'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Workflow Audits</span>
            <span className="text-[10px] opacity-75">({audits.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('content')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'content'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Site Content & Branding</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'services'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Services Catalog</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>ROI & Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'settings'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white/80 hover:bg-purple-50 text-slate-600 hover:text-violet-700 border border-purple-100'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Security & Settings</span>
          </button>

        </div>

        {/* ----------------------------------------------------------------- */}
        {/* TAB 1: OVERVIEW & TELEMETRY */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* KPI Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="p-5 rounded-3xl bg-white border border-purple-200/90 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Pipeline</span>
                  <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
                    <DollarSign className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
                  ${metrics.totalPipelineValue.toLocaleString()}
                </div>
                <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Across {metrics.totalLeads} qualified prospects</span>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-purple-200/90 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Inbound Inquiries</span>
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    <Mail className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
                  {metrics.totalLeads} Leads
                </div>
                <div className="text-xs text-violet-600 font-semibold flex items-center gap-1">
                  <span>{metrics.newLeads} new awaiting review</span>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-purple-200/90 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Workflow Blueprints</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                    <Zap className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
                  {metrics.totalAudits} Requested
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Average 5.2x projected ROI
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-purple-200/90 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Opportunity Win Rate</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
                  {metrics.conversionRate}%
                </div>
                <div className="text-xs text-emerald-600 font-semibold">
                  High-intent inbound channel
                </div>
              </div>

            </div>

            {/* Middle Row: Recent Inquiries & Live Activity Stream */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Recent Inquiries List */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Recent Project Inquiries</h3>
                    <p className="text-xs text-slate-500">Incoming inquiries from website contact form</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('leads')}
                    className="text-xs font-bold text-violet-600 hover:text-violet-800 flex items-center gap-1"
                  >
                    <span>View all leads</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-purple-100 flex-1">
                  {leads.slice(0, 4).map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => {
                        setSelectedLead(lead);
                        setActiveTab('leads');
                      }}
                      className="py-3.5 flex items-center justify-between gap-4 hover:bg-purple-50/60 rounded-2xl px-2.5 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-bold text-slate-900 truncate">{lead.name}</span>
                          <span className="text-xs text-slate-500 font-medium truncate">• {lead.company}</span>
                        </div>
                        <p className="text-xs text-slate-600 truncate">{lead.projectType} — {lead.message}</p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                            lead.status === 'New'
                              ? 'bg-blue-100 text-blue-700'
                              : lead.status === 'In Review'
                              ? 'bg-purple-100 text-purple-700'
                              : lead.status === 'Proposal Sent'
                              ? 'bg-amber-100 text-amber-700'
                              : lead.status === 'Closed-Won'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {lead.status}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-800">
                          ${(lead.estimatedValue || 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Activity Stream */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Live Studio Events</h3>
                    <p className="text-xs text-slate-500">System audit trail and activity log</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                </div>

                <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[290px] pr-1">
                  {activity.slice(0, 7).map((act) => (
                    <div key={act.id} className="flex items-start gap-3 text-xs">
                      <div className="w-6 h-6 rounded-lg bg-purple-100 text-violet-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                        {act.category === 'Lead' ? 'LD' : act.category === 'Audit' ? 'AU' : act.category === 'Security' ? 'SEC' : 'SYS'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-800">{act.action}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-600 text-[11px] leading-snug mt-0.5">{act.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick Actions Footer Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-violet-900 via-purple-900 to-slate-900 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-300" />
                  <span>Prism Lab Automated Orchestration Ready</span>
                </h4>
                <p className="text-xs text-purple-200 mt-0.5">
                  Direct inquiry forms on the public site immediately sync here. Use the Leads tab to manage outreach.
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={() => setShowAddLeadModal(true)}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Manual Lead</span>
                </button>
                <button
                  onClick={handleExportLeadsCSV}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* TAB 2: INQUIRIES & LEADS PIPELINE */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            
            {/* Header & Controls Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-purple-200/90 shadow-sm">
              
              {/* Search Box */}
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search leads by name, email, company..."
                  className="w-full pl-9 pr-4 py-2 rounded-2xl bg-purple-50/50 border border-purple-200 text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all"
                />
              </div>

              {/* Status Filter Dropdown & Action Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-purple-50/60 px-3 py-1.5 rounded-2xl border border-purple-200">
                  <Filter className="w-3.5 h-3.5 text-violet-600" />
                  <select
                    value={leadStatusFilter}
                    onChange={(e) => setLeadStatusFilter(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Statuses ({leads.length})</option>
                    <option value="New">New</option>
                    <option value="In Review">In Review</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Closed-Won">Closed-Won</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <button
                  onClick={handleExportLeadsCSV}
                  className="px-3.5 py-2 rounded-2xl bg-white hover:bg-purple-50 border border-purple-200 text-slate-700 text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-violet-600" />
                  <span>CSV Export</span>
                </button>

                <button
                  onClick={() => setShowAddLeadModal(true)}
                  className="px-4 py-2 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition-all shadow-md shadow-violet-600/20 flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Lead</span>
                </button>
              </div>

            </div>

            {/* Leads Table Container */}
            <div className="bg-white rounded-3xl border border-purple-200/90 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-purple-100 bg-purple-50/40 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-4 sm:px-6">Prospect / Company</th>
                      <th className="py-3.5 px-4">Project Category</th>
                      <th className="py-3.5 px-4">Timeline</th>
                      <th className="py-3.5 px-4">Est. Value</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Received</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-100 text-xs">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-slate-400">
                          No leads found matching your criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="hover:bg-purple-50/50 transition-colors group cursor-pointer"
                          onClick={() => setSelectedLead(lead)}
                        >
                          <td className="py-4 px-4 sm:px-6">
                            <div className="font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                              {lead.name}
                            </div>
                            <div className="text-[11px] text-slate-500 font-medium">{lead.company} • {lead.email}</div>
                          </td>
                          <td className="py-4 px-4 text-slate-700 font-medium">
                            {lead.projectType}
                          </td>
                          <td className="py-4 px-4 text-slate-600">
                            {lead.timeline}
                          </td>
                          <td className="py-4 px-4 font-mono font-bold text-slate-900">
                            ${(lead.estimatedValue || 0).toLocaleString()}
                          </td>
                          <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={lead.status}
                              onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value as LeadItem['status'])}
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border-0 focus:ring-1 focus:ring-violet-500 cursor-pointer ${
                                lead.status === 'New'
                                  ? 'bg-blue-100 text-blue-700'
                                  : lead.status === 'In Review'
                                  ? 'bg-purple-100 text-purple-700'
                                  : lead.status === 'Proposal Sent'
                                  ? 'bg-amber-100 text-amber-700'
                                  : lead.status === 'Closed-Won'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <option value="New">New</option>
                              <option value="In Review">In Review</option>
                              <option value="Proposal Sent">Proposal Sent</option>
                              <option value="Closed-Won">Closed-Won</option>
                              <option value="Archived">Archived</option>
                            </select>
                          </td>
                          <td className="py-4 px-4 text-slate-500 text-[11px]">
                            {new Date(lead.submittedAt).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={`mailto:${lead.email}?subject=Prism%20Lab%20AI%20Automation%20Discovery%20—%20${encodeURIComponent(lead.company)}`}
                                title="Reply via Email"
                                className="p-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-violet-700 transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </a>
                              <button
                                onClick={() => handleDeleteLead(lead.id)}
                                title="Delete Lead"
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Lead Details Modal */}
            {selectedLead && (
              <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl border border-purple-200 max-w-2xl w-full p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] space-y-6 animate-in fade-in zoom-in-95 duration-150">
                  
                  <div className="flex items-start justify-between gap-4 border-b border-purple-100 pb-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 bg-violet-50 px-2.5 py-0.5 rounded-full border border-violet-200 mb-2 inline-block">
                        Lead Dossier • {selectedLead.id}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900">{selectedLead.name}</h3>
                      <p className="text-xs text-slate-500">{selectedLead.company} • {selectedLead.email}</p>
                    </div>
                    <button
                      onClick={() => setSelectedLead(null)}
                      className="p-2 rounded-xl bg-purple-50 text-slate-400 hover:text-slate-700 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Key Info Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Category</span>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{selectedLead.projectType}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Timeline</span>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{selectedLead.timeline}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Est. Value</span>
                      <p className="text-xs font-mono font-bold text-emerald-700 mt-0.5">${selectedLead.estimatedValue.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Status</span>
                      <p className="text-xs font-bold text-violet-700 mt-0.5">{selectedLead.status}</p>
                    </div>
                  </div>

                  {/* Message Content */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Client Project Requirements & Message
                    </h4>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                      {selectedLead.message || 'No additional message provided.'}
                    </div>
                  </div>

                  {/* Internal Notes Editor */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Internal Engineering / Sales Notes
                    </h4>
                    <textarea
                      rows={3}
                      value={selectedLead.internalNotes || ''}
                      onChange={(e) => setSelectedLead({ ...selectedLead, internalNotes: e.target.value })}
                      placeholder="Add private team notes, next steps, or meeting links..."
                      className="w-full p-3 rounded-2xl bg-purple-50/50 border border-purple-200 text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white"
                    />
                  </div>

                  {/* Modal Footer Actions */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-purple-100">
                    <button
                      onClick={() => handleSaveLeadNotes(selectedLead.id, selectedLead.internalNotes || '')}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md transition-all"
                    >
                      Save Internal Notes
                    </button>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <a
                        href={`mailto:${selectedLead.email}?subject=Prism%20Lab%20—%20Discovery%20Kickoff%20for%20${encodeURIComponent(selectedLead.company)}`}
                        className="px-4 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-violet-700 text-xs font-bold transition-all flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Email Reply</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* Add Manual Lead Modal */}
            {showAddLeadModal && (
              <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl border border-purple-200 max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-4 border-b border-purple-100 mb-5">
                    <h3 className="text-lg font-bold text-slate-900">Add Manual Prospect / Lead</h3>
                    <button onClick={() => setShowAddLeadModal(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleCreateLead} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Contact Name *</label>
                      <input
                        type="text"
                        required
                        value={newLeadForm.name}
                        onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                        placeholder="e.g. Jonathan Blake"
                        className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={newLeadForm.email}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                          placeholder="jonathan@company.com"
                          className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Company</label>
                        <input
                          type="text"
                          value={newLeadForm.company}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                          placeholder="Acme Corp"
                          className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Project Category</label>
                        <select
                          value={newLeadForm.projectType}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, projectType: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                        >
                          <option>Workflow Automation</option>
                          <option>AI Agents & Triage</option>
                          <option>Autonomous AP & Invoice OCR</option>
                          <option>Document Intelligence</option>
                          <option>Custom AI Integration</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Est. Deal Value ($)</label>
                        <input
                          type="number"
                          value={newLeadForm.estimatedValue}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, estimatedValue: Number(e.target.value) || 0 })}
                          className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Requirements / Message</label>
                      <textarea
                        rows={3}
                        value={newLeadForm.message}
                        onChange={(e) => setNewLeadForm({ ...newLeadForm, message: e.target.value })}
                        placeholder="Brief summary of their automation goals..."
                        className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() => setShowAddLeadModal(false)}
                        className="px-4 py-2 rounded-xl bg-purple-50 text-slate-600 text-xs font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md"
                      >
                        Save Prospect
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* TAB 3: WORKFLOW AUDITS & BLUEPRINTS */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'audits' && (
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-purple-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Interactive Blueprint & Audit Requests</h3>
                <p className="text-xs text-slate-500">Submissions from the live Interactive Auditor & Blueprint Explorer on the homepage</p>
              </div>
              <div className="text-xs font-bold text-violet-700 bg-purple-50 px-3 py-1.5 rounded-full border border-purple-200">
                {audits.length} Generated Blueprints
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {audits.map((audit) => (
                <div
                  key={audit.id}
                  className="bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-violet-400 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 border border-violet-200">
                        {audit.templateId}
                      </span>
                      <select
                        value={audit.status}
                        onChange={(e) => handleUpdateAuditStatus(audit.id, e.target.value as AuditRequestItem['status'])}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-50 text-slate-800 border border-purple-200 focus:ring-1 focus:ring-violet-500"
                      >
                        <option value="Pending Review">Pending Review</option>
                        <option value="Blueprint Sent">Blueprint Sent</option>
                        <option value="In Consultation">In Consultation</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 mb-1">{audit.templateName}</h4>
                    <p className="text-xs text-slate-600 mb-3">{audit.businessImpact}</p>

                    <div className="grid grid-cols-2 gap-2 bg-purple-50/50 p-3 rounded-2xl border border-purple-100 text-xs mb-3">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated ROI</span>
                        <div className="font-bold text-violet-700">{audit.estimatedRoiMultiplier}</div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Turnaround</span>
                        <div className="font-bold text-slate-800">{audit.turnaroundTime}</div>
                      </div>
                    </div>

                    {audit.clientEmail && (
                      <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-2">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>Client: {audit.clientName} ({audit.clientEmail})</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-purple-100 text-xs">
                    <span className="text-[11px] text-slate-400">
                      Created {new Date(audit.createdAt).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => handleDeleteAudit(audit.id)}
                      className="text-rose-600 hover:text-rose-800 text-xs font-bold transition-colors"
                    >
                      Delete Blueprint
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* TAB 4: SITE CONTENT & BRANDING CONFIGURATION */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'content' && editSettingsForm && (
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-purple-200/90 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Studio Details & Live Announcement Banner</h3>
                <p className="text-xs text-slate-500">Edit company information, social URLs, and hero announcement strip</p>
              </div>
              {settingsSaved && (
                <div className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 animate-pulse">
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved to Store!</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: General Studio Metadata */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm space-y-4">
                <h4 className="text-sm font-bold text-slate-900 border-b border-purple-100 pb-2">
                  Company Identity & Direct Contact
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={editSettingsForm.name}
                    onChange={(e) => setEditSettingsForm({ ...editSettingsForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs font-bold focus:ring-2 focus:ring-violet-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={editSettingsForm.tagline}
                    onChange={(e) => setEditSettingsForm({ ...editSettingsForm, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Primary Email (Inquiries)</label>
                    <input
                      type="email"
                      value={editSettingsForm.email}
                      onChange={(e) => setEditSettingsForm({ ...editSettingsForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs font-mono focus:ring-2 focus:ring-violet-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="text"
                      value={editSettingsForm.linkedIn}
                      onChange={(e) => setEditSettingsForm({ ...editSettingsForm, linkedIn: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="text"
                      value={editSettingsForm.phone || ''}
                      onChange={(e) => setEditSettingsForm({ ...editSettingsForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Office / Location</label>
                    <input
                      type="text"
                      value={editSettingsForm.officeLocation || ''}
                      onChange={(e) => setEditSettingsForm({ ...editSettingsForm, officeLocation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Announcement Banner */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 border-b border-purple-100 pb-2">
                    Hero Announcement Strip
                  </h4>

                  <div className="mt-4 flex items-center justify-between p-3.5 rounded-2xl bg-purple-50 border border-purple-200">
                    <span className="text-xs font-bold text-slate-800">Enable Announcement Banner</span>
                    <input
                      type="checkbox"
                      checked={editSettingsForm.announcementBanner.enabled}
                      onChange={(e) =>
                        setEditSettingsForm({
                          ...editSettingsForm,
                          announcementBanner: {
                            ...editSettingsForm.announcementBanner,
                            enabled: e.target.checked,
                          },
                        })
                      }
                      className="w-4 h-4 rounded text-violet-600 focus:ring-violet-500 cursor-pointer"
                    />
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Badge Tag</label>
                      <input
                        type="text"
                        value={editSettingsForm.announcementBanner.badgeText}
                        onChange={(e) =>
                          setEditSettingsForm({
                            ...editSettingsForm,
                            announcementBanner: {
                              ...editSettingsForm.announcementBanner,
                              badgeText: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Banner Announcement Text</label>
                      <textarea
                        rows={2}
                        value={editSettingsForm.announcementBanner.text}
                        onChange={(e) =>
                          setEditSettingsForm({
                            ...editSettingsForm,
                            announcementBanner: {
                              ...editSettingsForm.announcementBanner,
                              text: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md shadow-violet-600/20 transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Configuration & Publish</span>
                </button>
              </div>

            </form>

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* TAB 5: SERVICES & SOLUTIONS CATALOG */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-purple-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Enterprise AI & Automation Capabilities</h3>
                <p className="text-xs text-slate-500">Configure offerings, delivery benchmarks, and base investment tiers</p>
              </div>
              <button
                onClick={() => setShowAddServiceModal(true)}
                className="px-4 py-2 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Capability</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`bg-white rounded-3xl border p-6 shadow-sm flex flex-col justify-between transition-all ${
                    service.active ? 'border-purple-200/90' : 'border-slate-200 opacity-60 bg-slate-50/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 border border-violet-200">
                        {service.category}
                      </span>
                      <button
                        onClick={() => handleToggleService(service)}
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border transition-colors ${
                          service.active
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {service.active ? 'Active' : 'Disabled'}
                      </button>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 mb-1">{service.title}</h4>
                    <p className="text-xs text-slate-600 mb-4">{service.description}</p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {service.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-medium bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md border border-purple-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-purple-100 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">Starting At</span>
                      <span className="font-bold font-mono text-slate-900 text-sm">{service.startingPrice}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">Turnaround</span>
                      <span className="font-bold text-slate-800 text-xs">{service.typicalDeliveryDays} business days</span>
                    </div>
                    <button
                      onClick={() => handleDeleteService(service.id)}
                      className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                      title="Delete Service"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Service Modal */}
            {showAddServiceModal && (
              <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl border border-purple-200 max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-4 border-b border-purple-100 mb-5">
                    <h3 className="text-lg font-bold text-slate-900">Add Solution / Capability</h3>
                    <button onClick={() => setShowAddServiceModal(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleCreateService} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Service Title *</label>
                      <input
                        type="text"
                        required
                        value={newServiceForm.title}
                        onChange={(e) => setNewServiceForm({ ...newServiceForm, title: e.target.value })}
                        placeholder="e.g. Autonomous Lead Dispatch"
                        className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                        <select
                          value={newServiceForm.category}
                          onChange={(e) => setNewServiceForm({ ...newServiceForm, category: e.target.value as CustomServiceItem['category'] })}
                          className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                        >
                          <option>AI Solutions</option>
                          <option>Automation</option>
                          <option>AI Agents</option>
                          <option>Intelligence</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Starting Price</label>
                        <input
                          type="text"
                          value={newServiceForm.startingPrice}
                          onChange={(e) => setNewServiceForm({ ...newServiceForm, startingPrice: e.target.value })}
                          placeholder="$7,500"
                          className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={newServiceForm.description}
                        onChange={(e) => setNewServiceForm({ ...newServiceForm, description: e.target.value })}
                        placeholder="Key technical capabilities and business outcome..."
                        className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tags (Comma Separated)</label>
                      <input
                        type="text"
                        value={newServiceForm.tags}
                        onChange={(e) => setNewServiceForm({ ...newServiceForm, tags: e.target.value })}
                        placeholder="OCR, NetSuite, Webhooks"
                        className="w-full px-3.5 py-2 rounded-xl bg-purple-50/50 border border-purple-200 text-xs focus:ring-2 focus:ring-violet-500 focus:bg-white"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() => setShowAddServiceModal(false)}
                        className="px-4 py-2 rounded-xl bg-purple-50 text-slate-600 text-xs font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md"
                      >
                        Add to Catalog
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* TAB 6: ROI & ANALYTICS INTELLIGENCE */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-purple-200/90 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">ROI Economic Intelligence & Lead Attribution</h3>
                <p className="text-xs text-slate-500">Pipeline distribution and estimated operational cost savings</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-200">
                <BarChart3 className="w-3.5 h-3.5 text-violet-600" />
                <span>Live Simulation Metrics</span>
              </div>
            </div>

            {/* Visual breakdown grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm flex flex-col justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Pipeline by Category</h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-bold text-slate-800 mb-1">
                      <span>Workflow Automation</span>
                      <span>42%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-purple-100 overflow-hidden">
                      <div className="w-[42%] h-full bg-violet-600 rounded-full"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-slate-800 mb-1">
                      <span>Autonomous AP & OCR</span>
                      <span>28%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-purple-100 overflow-hidden">
                      <div className="w-[28%] h-full bg-fuchsia-600 rounded-full"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-slate-800 mb-1">
                      <span>AI Agents & Triage</span>
                      <span>18%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-purple-100 overflow-hidden">
                      <div className="w-[18%] h-full bg-blue-600 rounded-full"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-slate-800 mb-1">
                      <span>Document Intelligence</span>
                      <span>12%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-purple-100 overflow-hidden">
                      <div className="w-[12%] h-full bg-cyan-600 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-purple-100 text-[11px] text-slate-500">
                  Calculated from all historical contact & blueprint forms
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm flex flex-col justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Average Client Economic Impact</h4>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 text-center">
                    <span className="text-[10px] font-bold uppercase text-slate-500">Estimated Annual Labor Savings</span>
                    <div className="text-2xl font-extrabold text-violet-700 mt-1">$142,000 / yr</div>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">per 10 manual administrative headcount</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-400 block font-bold">Error Reduction</span>
                      <span className="font-extrabold text-emerald-600 text-base">99.4%</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-400 block font-bold">Turnaround Speed</span>
                      <span className="font-extrabold text-violet-600 text-base">18x Faster</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-purple-100 text-[11px] text-slate-500">
                  Model verified against enterprise benchmarks
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm flex flex-col justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Conversion Funnel</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-50">
                    <span className="font-bold text-slate-800">1. Website Inquiries</span>
                    <span className="font-mono font-bold text-violet-700">100%</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-50/80">
                    <span className="font-bold text-slate-800">2. Technical Discovery Call</span>
                    <span className="font-mono font-bold text-violet-700">74%</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-50/60">
                    <span className="font-bold text-slate-800">3. Custom Blueprint Scoping</span>
                    <span className="font-mono font-bold text-violet-700">48%</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-50/40">
                    <span className="font-bold text-slate-800">4. Signed SLA & Deployment</span>
                    <span className="font-mono font-bold text-emerald-600">{metrics.conversionRate}%</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-purple-100 text-[11px] text-slate-500">
                  Target SLA: 2-4 week production deployment
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* TAB 7: SECURITY & SYSTEM SETTINGS */}
        {/* ----------------------------------------------------------------- */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-purple-200/90 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Security, Access Keys & System Management</h3>
              <p className="text-xs text-slate-500">Manage admin authentication keys, download backups, or restore factory demo states</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Change Passcode Card */}
              <div className="bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
                    <Key className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">Update Administrative Passcode</h4>
                </div>
                <p className="text-xs text-slate-600">
                  Set a new passcode for accessing this `/admin` portal. Default is <code className="font-mono font-bold text-violet-700">prismlab2026</code>.
                </p>

                {passcodeSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>{passcodeSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleChangePasscode} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">New Passcode</label>
                    <input
                      type="text"
                      required
                      value={newPasscode}
                      onChange={(e) => setNewPasscode(e.target.value)}
                      placeholder="Enter new admin passcode"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-purple-50/50 border border-purple-200 text-xs font-mono focus:ring-2 focus:ring-violet-500 focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md transition-all"
                  >
                    Update Passcode
                  </button>
                </form>
              </div>

              {/* Backup & Restore Card */}
              <div className="bg-white rounded-3xl border border-purple-200/90 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    <Download className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">Full System Backup & Restore</h4>
                </div>
                <p className="text-xs text-slate-600">
                  Export all leads, audits, and configuration settings as a structured JSON file, or restore from an existing backup.
                </p>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleExportFullJSON}
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-violet-700 text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download JSON Backup</span>
                  </button>

                  <label className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4 text-slate-500" />
                    <span>Restore From JSON Backup File</span>
                    <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                  </label>
                </div>
              </div>

            </div>

            {/* Danger Zone */}
            <div className="bg-white rounded-3xl border border-rose-200 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-rose-900 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span>Factory Reset Sandbox</span>
                </h4>
                <p className="text-xs text-rose-700/80 mt-0.5">
                  Restores initial demo leads, audits, and company settings to clean factory state.
                </p>
              </div>
              <button
                onClick={handleResetSandbox}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition-all whitespace-nowrap"
              >
                Reset to Demo Defaults
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Admin Footer */}
      <footer className="border-t border-purple-100 bg-white/70 backdrop-blur-xs py-4 px-6 text-center text-xs text-slate-500">
        Prism Lab AI Solutions &bull; Admin Suite Version 1.0 &bull; Connected to Secure Client Storage Plane
      </footer>

    </div>
  );
}
