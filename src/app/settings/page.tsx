'use client';

import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { UserButton } from '@clerk/nextjs';
import { Settings, Bell, Shield, Globe, Palette, Save, CheckCircle2, ArrowLeft, Mail, Phone, BookOpen, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  preferredLang: string;
}

export default function SettingsPage() {
  const { user } = useUser();
  const searchParams = useSearchParams();
  const highlightName = searchParams.get('highlight') === 'name';
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'language' | 'account'>('profile');

  // Editable fields — first/last name to match Clerk
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [preferredLang, setPreferredLang] = useState('en');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [courseUpdates, setCourseUpdates] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  // Job Match Preferences
  const [desiredCategories, setDesiredCategories] = useState<string[]>([]);
  const [desiredLocation, setDesiredLocation] = useState('');
  const [openToRemote, setOpenToRemote] = useState(false);
  const [jobMatchNotify, setJobMatchNotify] = useState(true);
  const [jobMatchFrequency, setJobMatchFrequency] = useState('run');
  const [prefsSaving, setPrefsSaving] = useState(false);
  const [prefsSaved, setPrefsSaved] = useState(false);

  useEffect(() => {
    fetch('/api/user/profile')
      .then(r => r.json())
      .then(d => {
        setProfile(d);
        // Pre-fill from DB name, split into first/last if possible
        const dbName = d.name || '';
        if (!firstName && !lastName) {
          const parts = dbName.split(' ');
          setFirstName(user?.firstName || parts[0] || '');
          setLastName(user?.lastName || parts.slice(1).join(' ') || '');
        }
        setPreferredLang(d.preferredLang || 'en');
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user]);

  // Fetch job match preferences
  useEffect(() => {
    fetch('/api/user/preferences')
      .then((r) => r.json())
      .then((d) => {
        if (d.desiredCategories) setDesiredCategories(d.desiredCategories);
        if (d.desiredLocation) setDesiredLocation(d.desiredLocation);
        if (d.openToRemote !== undefined) setOpenToRemote(d.openToRemote);
        if (d.jobMatchNotify !== undefined) setJobMatchNotify(d.jobMatchNotify);
        if (d.jobMatchFrequency) setJobMatchFrequency(d.jobMatchFrequency);
      })
      .catch(() => {});
  }, []);

  // Auto-scroll to name field if coming from dashboard banner
  useEffect(() => {
    if (highlightName) {
      setActiveTab('profile');
      setTimeout(() => {
        document.getElementById('first-name')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('first-name')?.focus();
      }, 300);
    }
  }, [highlightName]);

  const handleSave = async () => {
    setSaving(true);
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    try {
      // Save to our DB
      await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fullName, preferredLang }),
      });
      // Save to Clerk
      if (user) {
        await user.update({
          firstName: firstName.trim() || undefined,
          lastName: lastName.trim() || undefined,
        });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handlePrefsSave = async () => {
    setPrefsSaving(true);
    try {
      await fetch('/api/user/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          desiredCategories,
          desiredLocation,
          openToRemote,
          jobMatchNotify,
          jobMatchFrequency,
        }),
      });
      setPrefsSaved(true);
      setTimeout(() => setPrefsSaved(false), 2500);
    } catch (err) {
      console.error('Preferences save failed:', err);
    } finally {
      setPrefsSaving(false);
    }
  };

  const toggleCategory = (cat: string) => {
    setDesiredCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: Settings },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'language' as const, label: 'Language', icon: Globe },
    { id: 'account' as const, label: 'Account', icon: Shield },
  ];

  const hasName = !!(user?.firstName || user?.lastName || profile?.name);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-500 text-sm font-medium font-display">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-2 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/student" className="p-2 rounded-xl hover:bg-slate-50 text-slate-400 transition border border-transparent hover:border-slate-100">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-display tracking-tight">Settings</h1>
            <p className="text-sm text-slate-500 font-medium">Manage your account preferences</p>
          </div>
        </div>
        <div>
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>

      {/* Name Completion Banner — prominent when no name */}
      {!hasName && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-white flex items-center justify-center shrink-0 shadow-sm">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-amber-900 font-display">Add your first and last name</p>
            <p className="text-xs text-amber-700 font-medium mt-1 leading-relaxed">
              Your name appears on certificates and credentials. Please enter your first and last name below so it shows correctly on all documents.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-56 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 p-2 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex lg:flex-col gap-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-emerald-50 text-emerald-700 shadow-sm'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-emerald-600' : ''}`} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 font-display">Personal Information</h2>
                <p className="text-sm text-slate-500 mt-1">Update your personal details and preferences.</p>
              </div>
              <div className="p-6 space-y-5">
                {/* Avatar */}
                <div className="flex items-center gap-4 p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white text-xl font-black shadow-[0_3px_0_#15803d]">
                    {(firstName || profile?.name || user?.firstName || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{`${firstName} ${lastName}`.trim() || profile?.name || user?.firstName || 'User'}</p>
                    <p className="text-sm text-slate-500">{profile?.email || user?.emailAddresses?.[0]?.emailAddress}</p>
                    <span className="inline-block mt-1 text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                      {profile?.role || 'Student'}
                    </span>
                  </div>
                </div>

                {/* First Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">First Name</label>
                  <input
                    id="first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition outline-none"
                    placeholder="Enter your first name"
                  />
                </div>

                {/* Last Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition outline-none"
                    placeholder="Enter your last name"
                  />
                </div>

                {/* Email (read-only) */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email</label>
                  <input
                    type="email"
                    value={profile?.email || user?.emailAddresses?.[0]?.emailAddress || ''}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-[#f8f9fa] text-slate-500 cursor-not-allowed"
                  />
                  <p className="text-xs text-slate-400">Email is managed via your Clerk account.</p>
                </div>

                {/* Save Button */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className={`px-6 py-3 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                      saved
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]'
                    }`}
                  >
                    {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                    <span>{saved ? 'Saved!' : saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 font-display">Notification Preferences</h2>
                <p className="text-sm text-slate-500 mt-1">Choose what you want to be notified about.</p>
              </div>
              <div className="p-6 space-y-6">
                {[
                  { label: 'Email Notifications', desc: 'Receive email updates about your activity', state: emailNotifications, setter: setEmailNotifications, icon: Mail },
                  { label: 'Push Notifications', desc: 'Receive push notifications in your browser', state: pushNotifications, setter: setPushNotifications, icon: Bell },
                  { label: 'Course Updates', desc: 'New lessons and content added to your courses', state: courseUpdates, setter: setCourseUpdates, icon: BookOpen },
                  { label: 'Marketing Emails', desc: 'Tips, new features, and career resources', state: marketingEmails, setter: setMarketingEmails, icon: Mail },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                        <item.icon className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => item.setter(!item.state)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        item.state ? 'bg-emerald-500' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        item.state ? 'translate-x-6' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition flex items-center gap-2 shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Preferences</span>
                </button>
              </div>
            </div>

            {/* Job Match Preferences */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 font-display">Job Match Preferences</h2>
                <p className="text-sm text-slate-500 mt-1">Customize which jobs you get matched with and notified about.</p>
              </div>
              <div className="p-6 space-y-6">
                {/* Desired Categories */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700">Desired Job Categories</label>
                  <p className="text-xs text-slate-500">Select the categories you are interested in. Jobs in these categories will score higher.</p>
                  <div className="flex flex-wrap gap-2">
                    {['Tech', 'Customer Support', 'Sales', 'Admin', 'Marketing'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition border-2 ${
                          desiredCategories.includes(cat)
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desired Location */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Preferred Location</label>
                  <input
                    type="text"
                    value={desiredLocation}
                    onChange={(e) => setDesiredLocation(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition outline-none"
                    placeholder="e.g. Nairobi, Lagos, Remote"
                  />
                  <p className="text-xs text-slate-400">Jobs in this location will score higher.</p>
                </div>

                {/* Remote Toggle */}
                <div className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                      <Globe className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Open to Remote Work</p>
                      <p className="text-xs text-slate-500">Match with remote job opportunities</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setOpenToRemote(!openToRemote)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      openToRemote ? 'bg-emerald-500' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      openToRemote ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* Notification On/Off */}
                <div className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                      <Bell className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Job Match Notifications</p>
                      <p className="text-xs text-slate-500">Get notified when a strong job match is found</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setJobMatchNotify(!jobMatchNotify)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      jobMatchNotify ? 'bg-emerald-500' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      jobMatchNotify ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {/* Frequency Selector */}
                {jobMatchNotify && (
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700">Notification Frequency</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setJobMatchFrequency('run')}
                        className={`p-4 rounded-xl border-2 text-left transition ${
                          jobMatchFrequency === 'run'
                            ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className={`font-bold text-sm ${jobMatchFrequency === 'run' ? 'text-emerald-700' : 'text-slate-900'}`}>
                          Every Run
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">Get notified as soon as matches are found</p>
                      </button>
                      <button
                        onClick={() => setJobMatchFrequency('daily')}
                        className={`p-4 rounded-xl border-2 text-left transition ${
                          jobMatchFrequency === 'daily'
                            ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className={`font-bold text-sm ${jobMatchFrequency === 'daily' ? 'text-emerald-700' : 'text-slate-900'}`}>
                          Daily Digest
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">Receive a summary once per day</p>
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={handlePrefsSave}
                  disabled={prefsSaving}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                    prefsSaved
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]'
                  }`}
                >
                  {prefsSaved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  <span>{prefsSaved ? 'Saved!' : prefsSaving ? 'Saving...' : 'Save Job Preferences'}</span>
                </button>
              </div>
            </div>
            </>
          )}

          {/* Language Tab */}
          {activeTab === 'language' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 font-display">Language & Region</h2>
                <p className="text-sm text-slate-500 mt-1">Choose your preferred language for the platform.</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700">Preferred Language</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { code: 'en', label: 'English', flag: '🇬🇧' },
                      { code: 'sw', label: 'Kiswahili', flag: '🇰🇪' },
                    ].map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => setPreferredLang(lang.code)}
                        className={`p-4 rounded-xl border-2 text-left transition ${
                          preferredLang === lang.code
                            ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{lang.flag}</span>
                          <div>
                            <p className={`font-bold text-sm ${preferredLang === lang.code ? 'text-emerald-700' : 'text-slate-900'}`}>{lang.label}</p>
                            <p className="text-xs text-slate-500">{lang.code === 'en' ? 'Default' : 'Full bilingual support'}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <p className="text-sm text-emerald-700 font-medium">
                    Course content, quizzes, and the AI Career Coach all support both English and Kiswahili.
                  </p>
                </div>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                    saved
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]'
                  }`}
                >
                  {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  <span>{saved ? 'Saved!' : 'Save Language'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Account Tab */}
          {activeTab === 'account' && (
            <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-900 font-display">Appearance</h2>
              <p className="text-sm text-slate-500 mt-1">Choose a comfortable viewing mode for Job AI.</p>
            </div>
            <div className="p-3">
              <ThemeToggle />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-900 font-display">Account Security</h2>
                  <p className="text-sm text-slate-500 mt-1">Manage your account security settings.</p>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="font-bold text-slate-900 text-sm">Password</p>
                        <p className="text-xs text-slate-500">Last updated: Unknown</p>
                      </div>
                    </div>
                    <span className="text-sm text-slate-400 font-medium">Managed via Clerk</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="font-bold text-slate-900 text-sm">Email Address</p>
                        <p className="text-xs text-slate-500">{profile?.email || user?.emailAddresses?.[0]?.emailAddress}</p>
                      </div>
                    </div>
                    <span className="text-sm text-slate-400 font-medium">Managed via Clerk</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-emerald-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
                <div className="p-6 border-b border-emerald-100 bg-gradient-to-r from-emerald-50/50 to-green-50/30">
                  <h2 className="font-bold text-slate-900 flex items-center gap-2 font-display">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    Support &amp; Contact
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">Need assistance or have feedback for our engineering team?</p>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">Official Support Email</p>
                        <a href="mailto:jobaitechnologies@gmail.com" className="text-xs font-bold text-emerald-600 hover:underline">
                          jobaitechnologies@gmail.com
                        </a>
                      </div>
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg uppercase tracking-wider">
                      Active 24/7
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-red-200 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
                <div className="p-6 border-b border-red-100">
                  <h2 className="font-bold text-red-700 font-display">Danger Zone</h2>
                  <p className="text-sm text-red-500 mt-1">Irreversible account actions.</p>
                </div>
                <div className="p-6">
                  <button className="px-6 py-3 rounded-xl border-2 border-red-200 text-red-600 font-bold text-sm hover:bg-red-50 transition">
                    Delete Account
                  </button>
                  <p className="text-xs text-slate-400 mt-2">This action is permanent and cannot be undone.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
