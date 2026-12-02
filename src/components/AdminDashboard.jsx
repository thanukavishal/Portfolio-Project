import React, { useState, useEffect } from 'react';
import { api, getAuthToken, setAuthToken } from '../api/portfolioApi';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Star,
  ArrowLeft,
  Check,
  X,
  Briefcase,
  Layers,
  FolderKanban,
  MessageSquareQuote,
} from 'lucide-react';

const TABS = [
  { key: 'services', label: 'Services', icon: Layers },
  { key: 'experiences', label: 'Experience', icon: Briefcase },
  { key: 'projects', label: 'Projects', icon: FolderKanban },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
];

export default function AdminDashboard({ onBackToSite, onDataUpdated }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('projects');

  const [services, setServices] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  // Form modal state
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    api
      .verifyAuth()
      .then(() => {
        setIsAuthenticated(true);
        loadAllData();
      })
      .catch(() => {
        setAuthToken(null);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [srv, exp, proj, test] = await Promise.all([
        api.getServices(),
        api.getExperiences(),
        api.getProjects(),
        api.getTestimonials(),
      ]);
      setServices(srv);
      setExperiences(exp);
      setProjects(proj);
      setTestimonials(test);
    } catch (err) {
      setStatusMsg(`Error loading data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const { token } = await api.login(password);
      setAuthToken(token);
      setIsAuthenticated(true);
      setPassword('');
      await loadAllData();
    } catch (err) {
      setAuthError(err.message || 'Invalid password');
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setIsAuthenticated(false);
  };

  const notifySaved = (msg) => {
    setStatusMsg(msg);
    if (onDataUpdated) onDataUpdated();
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const openCreateForm = () => {
    setEditingItem(null);
    if (activeTab === 'services') {
      setFormData({ title: '', category: 'Engineering', description: '', tags: '', mockupImg: '' });
    } else if (activeTab === 'experiences') {
      setFormData({ organization: '', role: '', period: '', description: '' });
    } else if (activeTab === 'projects') {
      setFormData({
        title: '',
        subtitle: '',
        category: 'Full-Stack MERN',
        tags: '',
        image: '',
        description: '',
        githubUrl: '',
        liveUrl: '',
        featured: false,
        caseStudyOverview: '',
        caseStudyProblem: '',
        caseStudySolution: '',
        caseStudyContribution: '',
        caseStudyTechnologies: '',
        caseStudyArchitecture: '',
        caseStudyKeyFeatures: '',
        caseStudyChallenges: '',
        caseStudyResult: '',
      });
    } else if (activeTab === 'testimonials') {
      setFormData({ quote: '', author: '', role: '', institution: '', avatar: '', rating: 5 });
    }
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    if (activeTab === 'projects') {
      const cs = item.caseStudy || {};
      setFormData({
        ...item,
        tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
        caseStudyOverview: cs.overview || '',
        caseStudyProblem: cs.theProblem || '',
        caseStudySolution: cs.theSolution || '',
        caseStudyContribution: Array.isArray(cs.myContribution) ? cs.myContribution.join('\n') : '',
        caseStudyTechnologies: Array.isArray(cs.technologies) ? cs.technologies.join(', ') : '',
        caseStudyArchitecture: Array.isArray(cs.architecture)
          ? cs.architecture.map((a) => `${a.label || ''}: ${a.detail || ''}`).join('\n')
          : '',
        caseStudyKeyFeatures: Array.isArray(cs.keyFeatures) ? cs.keyFeatures.join('\n') : '',
        caseStudyChallenges: cs.challenges || '',
        caseStudyResult: cs.result || '',
      });
    } else if (activeTab === 'services') {
      setFormData({
        ...item,
        tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
      });
    } else {
      setFormData({ ...item });
    }
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (typeof payload.tags === 'string') {
        payload.tags = payload.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);
      }

      if (activeTab === 'services') {
        if (editingItem) await api.updateService(editingItem._id, payload);
        else await api.createService(payload);
      } else if (activeTab === 'experiences') {
        if (editingItem) await api.updateExperience(editingItem._id, payload);
        else await api.createExperience(payload);
      } else if (activeTab === 'projects') {
        const splitLines = (val) =>
          (val || '')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);

        payload.caseStudy = {
          overview: payload.caseStudyOverview || '',
          theProblem: payload.caseStudyProblem || '',
          theSolution: payload.caseStudySolution || '',
          myContribution: splitLines(payload.caseStudyContribution),
          technologies: (payload.caseStudyTechnologies || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          architecture: splitLines(payload.caseStudyArchitecture).map((line) => {
            const idx = line.indexOf(':');
            if (idx === -1) return { label: line, detail: '' };
            return {
              label: line.slice(0, idx).trim(),
              detail: line.slice(idx + 1).trim(),
            };
          }),
          keyFeatures: splitLines(payload.caseStudyKeyFeatures),
          challenges: payload.caseStudyChallenges || '',
          result: payload.caseStudyResult || '',
        };

        delete payload.caseStudyOverview;
        delete payload.caseStudyProblem;
        delete payload.caseStudySolution;
        delete payload.caseStudyContribution;
        delete payload.caseStudyTechnologies;
        delete payload.caseStudyArchitecture;
        delete payload.caseStudyKeyFeatures;
        delete payload.caseStudyChallenges;
        delete payload.caseStudyResult;

        if (editingItem) await api.updateProject(editingItem._id, payload);
        else await api.createProject(payload);
      } else if (activeTab === 'testimonials') {
        payload.rating = Number(payload.rating) || 5;
        if (editingItem) await api.updateTestimonial(editingItem._id, payload);
        else await api.createTestimonial(payload);
      }

      setShowForm(false);
      await loadAllData();
      notifySaved(editingItem ? 'Updated successfully!' : 'Created successfully!');
    } catch (err) {
      setStatusMsg(`Save failed: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      if (activeTab === 'services') await api.deleteService(id);
      else if (activeTab === 'experiences') await api.deleteExperience(id);
      else if (activeTab === 'projects') await api.deleteProject(id);
      else if (activeTab === 'testimonials') await api.deleteTestimonial(id);

      await loadAllData();
      notifySaved('Deleted successfully!');
    } catch (err) {
      setStatusMsg(`Delete failed: ${err.message}`);
    }
  };

  const toggleFeatured = async (proj) => {
    try {
      await api.updateProject(proj._id, { featured: !proj.featured });
      await loadAllData();
      notifySaved(proj.featured ? 'Removed from Featured' : 'Marked as Featured');
    } catch (err) {
      setStatusMsg(`Update failed: ${err.message}`);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#080B1A] flex items-center justify-center text-slate-300">
        Verifying session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#080B1A] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-[#0E132B] border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#16C7B5]/15 text-[#16C7B5]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Admin Access</h1>
                <p className="text-xs text-slate-400">Portfolio Content Manager</p>
              </div>
            </div>
            <button
              onClick={onBackToSite}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Site
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl bg-[#080B1A] border border-slate-700 text-white focus:outline-none focus:border-[#16C7B5]"
              />
            </div>
            {authError && <p className="text-sm text-rose-400">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#16C7B5] text-[#080B1A] font-semibold hover:bg-[#14b3a3] transition"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentItems =
    activeTab === 'services'
      ? services
      : activeTab === 'experiences'
      ? experiences
      : activeTab === 'projects'
      ? projects
      : testimonials;

  return (
    <div className="min-h-screen bg-[#080B1A] text-slate-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0E132B] border border-slate-800 rounded-2xl p-5">
          <div>
            <h1 className="text-2xl font-bold text-white">Portfolio Admin</h1>
            <p className="text-sm text-slate-400">
              Manage services, experience, projects (featured & archive), and testimonials
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 text-sm flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> View Site
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 text-sm flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="px-4 py-3 rounded-xl bg-[#16C7B5]/15 border border-[#16C7B5]/40 text-[#16C7B5] text-sm">
            {statusMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setShowForm(false);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition ${
                    active
                      ? 'bg-[#16C7B5] text-[#080B1A]'
                      : 'bg-[#0E132B] text-slate-300 border border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={openCreateForm}
            className="px-4 py-2 rounded-xl bg-[#16C7B5] text-[#080B1A] font-semibold text-sm flex items-center gap-2 hover:bg-[#14b3a3]"
          >
            <Plus className="w-4 h-4" /> Add {activeTab.slice(0, -1)}
          </button>
        </div>

        {/* Form Modal / Panel */}
        {showForm && (
          <form
            onSubmit={handleSave}
            className="bg-[#0E132B] border border-slate-700 rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                {editingItem ? 'Edit' : 'Add'} {activeTab.slice(0, -1)}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeTab === 'services' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Title"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Category (e.g. Engineering)"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Tags (comma separated)"
                  value={formData.tags || ''}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Mockup Image URL"
                  value={formData.mockupImg || ''}
                  onChange={(e) => setFormData({ ...formData, mockupImg: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Description"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />

                <div className="md:col-span-2 pt-3 border-t border-slate-800 space-y-3">
                  <h3 className="text-sm font-semibold text-[#16C7B5]">Case Study Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <textarea
                      rows={2}
                      placeholder="Case Study Overview"
                      value={formData.caseStudyOverview || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyOverview: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="The Problem"
                      value={formData.caseStudyProblem || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyProblem: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="The Solution"
                      value={formData.caseStudySolution || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudySolution: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="My Contribution (one per line)"
                      value={formData.caseStudyContribution || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyContribution: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="Key Features (one per line)"
                      value={formData.caseStudyKeyFeatures || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyKeyFeatures: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <input
                      placeholder="Case Study Technologies (comma separated)"
                      value={formData.caseStudyTechnologies || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyTechnologies: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="Architecture (one per line: Label: Detail)"
                      value={formData.caseStudyArchitecture || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyArchitecture: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Challenges"
                      value={formData.caseStudyChallenges || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyChallenges: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Result / Outcome"
                      value={formData.caseStudyResult || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyResult: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'experiences' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Organization"
                  value={formData.organization || ''}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  required
                  placeholder="Role"
                  value={formData.role || ''}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  required
                  placeholder="Period (e.g. 2024 — Present)"
                  value={formData.period || ''}
                  onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                  className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Description"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />

                <div className="md:col-span-2 pt-3 border-t border-slate-800 space-y-3">
                  <h3 className="text-sm font-semibold text-[#16C7B5]">Case Study Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <textarea
                      rows={2}
                      placeholder="Case Study Overview"
                      value={formData.caseStudyOverview || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyOverview: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="The Problem"
                      value={formData.caseStudyProblem || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyProblem: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="The Solution"
                      value={formData.caseStudySolution || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudySolution: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="My Contribution (one per line)"
                      value={formData.caseStudyContribution || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyContribution: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="Key Features (one per line)"
                      value={formData.caseStudyKeyFeatures || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyKeyFeatures: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <input
                      placeholder="Case Study Technologies (comma separated)"
                      value={formData.caseStudyTechnologies || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyTechnologies: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="Architecture (one per line: Label: Detail)"
                      value={formData.caseStudyArchitecture || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyArchitecture: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Challenges"
                      value={formData.caseStudyChallenges || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyChallenges: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Result / Outcome"
                      value={formData.caseStudyResult || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyResult: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Project Title"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Subtitle"
                  value={formData.subtitle || ''}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Category (e.g. Full-Stack MERN, AI / ML, UI / UX)"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Tags (comma separated)"
                  value={formData.tags || ''}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Image URL"
                  value={formData.image || ''}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="GitHub URL"
                  value={formData.githubUrl || ''}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Live Demo URL"
                  value={formData.liveUrl || ''}
                  onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <label className="flex items-center gap-2 text-sm text-slate-200 px-2">
                  <input
                    type="checkbox"
                    checked={Boolean(formData.featured)}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#16C7B5]"
                  />
                  Show in Featured Projects on Home Page
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Description"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />

                <div className="md:col-span-2 pt-3 border-t border-slate-800 space-y-3">
                  <h3 className="text-sm font-semibold text-[#16C7B5]">Case Study Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <textarea
                      rows={2}
                      placeholder="Case Study Overview"
                      value={formData.caseStudyOverview || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyOverview: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="The Problem"
                      value={formData.caseStudyProblem || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyProblem: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="The Solution"
                      value={formData.caseStudySolution || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudySolution: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="My Contribution (one per line)"
                      value={formData.caseStudyContribution || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyContribution: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="Key Features (one per line)"
                      value={formData.caseStudyKeyFeatures || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyKeyFeatures: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <input
                      placeholder="Case Study Technologies (comma separated)"
                      value={formData.caseStudyTechnologies || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyTechnologies: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={3}
                      placeholder="Architecture (one per line: Label: Detail)"
                      value={formData.caseStudyArchitecture || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyArchitecture: e.target.value })}
                      className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Challenges"
                      value={formData.caseStudyChallenges || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyChallenges: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Result / Outcome"
                      value={formData.caseStudyResult || ''}
                      onChange={(e) => setFormData({ ...formData, caseStudyResult: e.target.value })}
                      className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Author Name"
                  value={formData.author || ''}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Role"
                  value={formData.role || ''}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Institution / Company"
                  value={formData.institution || ''}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <input
                  placeholder="Avatar URL"
                  value={formData.avatar || ''}
                  onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  className="px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Quote"
                  value={formData.quote || ''}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  className="md:col-span-2 px-3.5 py-2 rounded-lg bg-[#080B1A] border border-slate-700 text-white"
                />
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#16C7B5] text-[#080B1A] font-semibold text-sm flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> Save
              </button>
            </div>
          </form>
        )}

        {/* Items List */}
        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {currentItems.map((item) => (
              <div
                key={item._id}
                className="bg-[#0E132B] border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">
                      {item.title || item.organization || item.author}
                    </h3>
                    {activeTab === 'projects' && item.featured && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Featured
                      </span>
                    )}
                    {item.category && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-slate-800 text-slate-300">
                        {item.category}
                      </span>
                    )}
                    {item.period && (
                      <span className="text-xs text-slate-400">{item.period}</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 line-clamp-2">
                    {item.description || item.quote || item.role}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeTab === 'projects' && (
                    <button
                      onClick={() => toggleFeatured(item)}
                      title={item.featured ? 'Unfeature' : 'Mark as Featured'}
                      className={`p-2 rounded-lg border transition ${
                        item.featured
                          ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                          : 'border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Star className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => openEditForm(item)}
                    className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="p-2 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {currentItems.length === 0 && (
              <div className="text-center py-10 text-slate-500 bg-[#0E132B] border border-slate-800 rounded-xl">
                No items found. Click "Add" to create one.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
