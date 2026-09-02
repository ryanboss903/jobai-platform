'use client';

import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { UserButton } from '@clerk/nextjs';
import { Settings, Bell, Shield, Globe, Palette, Save, CheckCircle2, ArrowLeft, Mail, Phone, BookOpen } from 'lucide-react';
import Link from 'next/link';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  preferredLang: string;
}

export default function SettingsPage() {
  const { user } = useUser();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'language' | 'account'>('profile');

  // Editable fields
  const [name, setName] = useState('');
  const [preferredLang, setPreferredLang] = useState('en');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [courseUpdates, setCourseUpdates] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  useEffect(() => {
    fetch('/api/user/profile')
      .then(r => r.json())
      .then(d => {
        setProfile(d);
        setName(d.name || '');
        setPreferredLang(d.preferredLang || 'en');
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, preferredLang }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: Settings },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'language' as const, label: 'Language', icon: Globe },
    { id: 'account' as const, label: 'Account', icon: Shield },
  ];

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-500 text-sm">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-2 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/student" className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Settings</h1>
            <p className="text-sm text-gray-500">Manage your account preferences</p>
          </div>
        </div>
        <div className="after portraits-1009">
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-56 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200 p-2 shadow-sm flex lg:flex-col gap-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Personal Information</h2>
                <p className="text-sm text-gray-500 mt-1">Update your personal details and preferences.</p>
              </div>
              <div className="p-6 space-y-5">
                {/* Avatar */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
                    {(profile?.name || user?.firstName || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{profile?.name || user?.firstName || 'User'}</p>
                    <p className="text-sm text-gray-500">{profile?.email || user?.emailAddresses?.[0]?.emailAddress}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                      {profile?.role || 'Student'}
                    </span>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email (read-only) */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email</label>
                  <input
                    type="email"
                    value={profile?.email || user?.emailAddresses?.[0]?.emailAddress || ''}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 text-gray-500 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-400">Email is managed via your Clerk account.</p>
                </div>

                {/* Save Button */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className={`px-6 py-3 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                      saved
                        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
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
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Notification Preferences</h2>
                <p className="text-sm text-gray-500 mt-1">Choose what you want to be notified about.</p>
              </div>
              <div className="p-6 space-y-6">
                {[
                  { label: 'Email Notifications', desc: 'Receive email updates about your activity', state: emailNotifications, setter: setEmailNotifications, icon: Mail },
                  { label: 'Push Notifications', desc: 'Receive push notifications in your browser', state: pushNotifications, setter: setPushNotifications, icon: Bell },
                  { label: 'Course Updates', desc: 'New lessons and content added to your courses', state: courseUpdates, setter: setCourseUpdates, icon: BookOpen },
                  { label: 'Marketing Emails', desc: 'Tips, new features, and career resources', state: marketingEmails, setter: setMarketingEmails, icon: Mail },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => item.setter(!item.state)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        item.state ? 'bg-blue-600' : 'bg-gray-300'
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
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition flex items-center gap-2 shadow-sm"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Preferences</span>
                </button>
              </div>
            </div>
          )}

          {/* Language Tab */}
          {activeTab === 'language' && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Language & Region</h2>
                <p className="text-sm text-gray-500 mt-1">Choose your preferred language for the platform.</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700">Preferred Language</label>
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
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{lang.flag}</span>
                          <div>
                            <p className={`font-bold text-sm ${preferredLang === lang.code ? 'text-blue-700' : 'text-gray-900'}`}>{lang.label}</p>
                            <p className="text-xs text-gray-500">{lang.code === 'en' ? 'Default' : 'Full bilingual support'}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-blue-700 font-medium">
                    💡 Course content, quizzes, and the AI Career Coach all support both English and Kiswahili.
                  </p>
                </div>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                    saved
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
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
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="font-bold text-gray-900">Account Security</h2>
                  <p className="text-sm text-gray-500 mt-1">Manage your account security settings.</p>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">Password</p>
                        <p className="text-xs text-gray-500">Last updated: Unknown</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">Managed via Clerk</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">Email Address</p>
                        <p className="text-xs text-gray-500">{profile?.email || user?.emailAddresses?.[0]?.emailAddress}</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">Managed via Clerk</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-blue-200/80 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-blue-100 bg-gradient-to-r from-blue-50/50 to-indigo-50/30">
                  <h2 className="font-bold text-gray-900 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    Support &amp; Contact
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">Need assistance or have feedback for our engineering team?</p>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-100/80 text-blue-700">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">Official Support Email</p>
                        <a href="mailto:jobaitechnologies@gmail.com" className="text-xs font-semibold text-blue-600 hover:underline">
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

              <div className="bg-white rounded-2xl border border-red-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-red-100">
                  <h2 className="font-bold text-red-700">Danger Zone</h2>
                  <p className="text-sm text-red-500 mt-1">Irreversible account actions.</p>
                </div>
                <div className="p-6">
                  <button className="px-6 py-3 rounded-xl border-2 border-red-200 text-red-600 font-bold text-sm hover:bg-red-50 transition">
                    Delete Account
                  </button>
                  <p className="text-xs text-gray-400 mt-2">This action is permanent and cannot be undone.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
