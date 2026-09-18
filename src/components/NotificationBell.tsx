'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCircle2,
  XCircle,
  Award,
  Trophy,
  Briefcase,
  AlertCircle,
  X,
  CheckCheck,
} from 'lucide-react';

interface NotificationItem {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications', { credentials: 'include', cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error('Failed to load notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNotificationClick = async (n: NotificationItem) => {
    if (!n.read) {
      setNotifications((prev) =>
        prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
      );
      try {
        await fetch('/api/notifications', {
          method: 'PATCH',
          credentials: 'include',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ notificationId: n.id }),
        });
      } catch (err) {
        console.error('Failed to mark notification read:', err);
      }
    }
  };

  const markAllRead = async () => {
    const unread = notifications.filter((n) => !n.read);
    if (unread.length === 0) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      await Promise.all(
        unread.map((n) =>
          fetch('/api/notifications', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ notificationId: n.id }),
          })
        )
      );
    } catch (err) {
      console.error('Failed to mark all read:', err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'application_status':
        return <Briefcase className="w-4 h-4 text-blue-600" />;
      case 'job_closed':
        return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case 'quiz_passed':
        return <Trophy className="w-4 h-4 text-emerald-500" />;
      case 'quiz_failed':
        return <XCircle className="w-4 h-4 text-amber-500" />;
      case 'exam_passed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'exam_failed':
        return <XCircle className="w-4 h-4 text-rose-500" />;
      case 'certificate_issued':
        return <Award className="w-4 h-4 text-blue-500" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 transition text-slate-600 hover:text-slate-900"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 flex items-center justify-center bg-blue-600 text-white text-[9px] font-bold rounded-full px-1 ring-2 ring-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          {/* Mobile: full-width panel from top */}
          <div className="sm:hidden fixed inset-x-0 top-14 z-50 bg-white shadow-2xl border-b border-slate-200 animate-slide-down">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-indigo-50/50">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-indigo-600" />
                <h3 className="font-extrabold text-slate-900 text-sm">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="p-2 rounded-xl hover:bg-slate-100 transition min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500"
                    aria-label="Mark all as read"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-xl hover:bg-slate-100 transition min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close notifications"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-50">
              {loading ? (
                <div className="py-10 text-center text-slate-400 text-xs font-bold">Loading updates...</div>
              ) : notifications.length === 0 ? (
                <div className="py-10 text-center text-slate-400 text-xs font-bold">No notifications yet</div>
              ) : (
                notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.link || '#'}
                    onClick={() => {
                      handleNotificationClick(n);
                      setOpen(false);
                    }}
                    className={`flex items-start gap-3 px-4 py-4 min-h-[60px] hover:bg-slate-50 transition active:bg-slate-100 ${
                      !n.read ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <div className="mt-0.5 p-2 rounded-lg bg-slate-100/80 shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center">{getIcon(n.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-extrabold text-slate-900 truncate">{n.title}</p>
                        {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug line-clamp-2 mt-0.5 font-medium">{n.message}</p>
                      <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
          {/* Mobile backdrop */}
          <div className="sm:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setOpen(false)} />

          {/* Desktop: floating dropdown */}
          <div className="hidden sm:block absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200/80 z-50 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-indigo-50/50">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-indigo-600" />
                <h3 className="font-extrabold text-slate-900 text-sm">Notifications</h3>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <>
                    <button
                      onClick={markAllRead}
                      className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition px-2 py-1 rounded-lg hover:bg-indigo-50"
                    >
                      Mark all read
                    </button>
                    <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
                      {unreadCount} new
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
              {loading ? (
                <div className="py-8 text-center text-slate-400 text-xs font-bold">Loading updates...</div>
              ) : notifications.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs font-bold">No notifications yet</div>
              ) : (
                notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.link || '#'}
                    onClick={() => handleNotificationClick(n)}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 transition ${
                      !n.read ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <div className="mt-0.5 p-1.5 rounded-lg bg-slate-100/80 shrink-0">{getIcon(n.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-extrabold text-slate-900 truncate">{n.title}</p>
                        {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug line-clamp-2 mt-0.5 font-medium">{n.message}</p>
                      <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
