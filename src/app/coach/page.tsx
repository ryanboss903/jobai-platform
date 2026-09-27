'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Send,
  LayoutDashboard,
  Target,
  Plus,
  Trash2,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  Copy,
  Check,
  MessageSquare,
  RefreshCw,
  Lightbulb,
  Briefcase,
  GraduationCap,
  FileText,
  ArrowRight,
  MoreHorizontal,
  Mic,
  BookOpen,
  X,
  History,
  Clock,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  messages: Message[];
}

const INTERVIEW_FIELDS = [
  { id: 'general', label: 'General / Entry-Level', icon: Target },
  { id: 'retail', label: 'Retail & Support', icon: Briefcase },
  { id: 'it', label: 'IT & Tech Support', icon: GraduationCap },
  { id: 'sales', label: 'Sales & Biz Dev', icon: Lightbulb },
  { id: 'admin', label: 'Admin & Operations', icon: FileText },
];

const STARTER_PROMPTS = [
  {
    icon: Target,
    title: 'Career Path Guide',
    desc: 'Which courses match my career goals?',
    text: 'What Job AI courses should I take to start a career in tech or customer operations? Give me a step-by-step path.',
    accent: 'text-emerald-700',
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Briefcase,
    title: 'Job Search Strategy',
    desc: 'How do I land my first role?',
    text: 'I have limited formal experience. How do I approach entry-level applications and stand out to employers?',
    accent: 'text-teal-700',
    iconBg: 'bg-teal-50 text-teal-600',
  },
  {
    icon: GraduationCap,
    title: 'Skill Gap Assessment',
    desc: 'What skills are recruiters hiring for?',
    text: 'What are the top 5 high-demand skills for digital customer support and operations in 2026?',
    accent: 'text-purple-700',
    iconBg: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Lightbulb,
    title: 'Workplace Etiquette',
    desc: 'Professional communication tips',
    text: 'How should I write a follow-up email to a hiring manager after an interview?',
    accent: 'text-amber-700',
    iconBg: 'bg-amber-50 text-amber-600',
  },
];

function formatMarkdown(content: string): string {
  let formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
  formatted = formatted.replace(/`(.*?)`/g, '<code class="bg-slate-100 px-1.5 py-0.5 rounded text-[11px] font-mono text-emerald-700">$1</code>');
  formatted = formatted.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-slate-900 text-slate-100 p-4 rounded-2xl overflow-x-auto text-xs my-3 font-mono"><code>$2</code></pre>');
  formatted = formatted.replace(/^### (.*$)/gm, '<h3 class="text-sm font-black text-slate-900 mt-4 mb-1.5 font-display">$1</h3>');
  formatted = formatted.replace(/^## (.*$)/gm, '<h2 class="text-base font-black text-slate-900 mt-5 mb-2 font-display">$1</h2>');
  formatted = formatted.replace(/^# (.*$)/gm, '<h1 class="text-lg font-black text-slate-900 mt-6 mb-2 font-display">$1</h1>');
  formatted = formatted.replace(/^(\d+)\. (.*$)/gm, '<div class="flex gap-2 my-1"><span class="font-black text-emerald-600 shrink-0 font-display">$1.</span><span>$2</span></div>');
  formatted = formatted.replace(/^- (.*$)/gm, '<div class="flex gap-2 my-1"><span class="text-emerald-500 shrink-0">•</span><span>$1</span></div>');
  formatted = formatted.replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-emerald-500 pl-4 py-1.5 my-2 text-slate-600 italic bg-emerald-50/40 rounded-r-2xl text-xs">$1</blockquote>');
  formatted = formatted.replace(/\n\n/g, '<br/><br/>');
  formatted = formatted.replace(/\n/g, '<br/>');
  return formatted;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition opacity-0 group-hover:opacity-100"
      title="Copy message"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

// Loading indicator with app logo pulse
function CoachThinking() {
  const [loadingText, setLoadingText] = useState('Thinking');
  const loadingStates = ['Thinking', 'Analyzing your question', 'Crafting response', 'Almost ready'];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % loadingStates.length;
      setLoadingText(loadingStates[i]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 shadow-sm ring-2 ring-emerald-100 animate-pulse">
        <Image src="/icon.png" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
      </div>
      <div className="bg-white border border-slate-100 rounded-3xl rounded-tl-none px-5 py-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-xs font-bold text-slate-700 animate-pulse">{loadingText}...</span>
        </div>
      </div>
    </div>
  );
}

export default function AICareerCoachPage() {
  return (
    <Suspense fallback={<div className="h-[calc(100vh-4rem)] flex items-center justify-center text-xs font-bold text-slate-400">Loading Coach...</div>}>
      <CoachContent />
    </Suspense>
  );
}

function CoachContent() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') || 'coach';

  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [selectedField, setSelectedField] = useState('general');
  const [activeMode, setActiveMode] = useState<string>(initialMode);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load sessions and handle mode
  useEffect(() => {
    if (initialMode === 'interview') {
      const interviewSession: ChatSession = {
        id: 'session-interview-' + Date.now(),
        title: '🎯 STAR Mock Interview',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        messages: [
          {
            role: 'assistant',
            content: `### Welcome to STAR Mock Interview Prep! 🎯\n\nChoose your career track below, then answer **6 realistic interview questions**. I will evaluate each response with STAR-method feedback before moving to the next question!\n\n---\n\n#### 📌 **Question 1 of 6:**\n*"Tell me about yourself and what motivated you to pursue this career path."*`,
          },
        ],
      };
      setSessions([interviewSession]);
      setCurrentSessionId(interviewSession.id);
      setMessages(interviewSession.messages);
      setActiveMode('interview');
      setInitialized(true);
      return;
    }

    if (initialMode === 'resources') {
      const resourceSession: ChatSession = {
        id: 'session-resource-' + Date.now(),
        title: '📚 Resource Library',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        messages: [
          {
            role: 'assistant',
            content: `### 📚 Job AI Career Resource Library\n\nWelcome! Here are curated original guides written for your job search:\n\n1. **How to Write a CV That Gets Noticed** — Structure, action verbs, and ATS keywords\n2. **Answering "Tell Me About Yourself"** — Present → Past → Future formula\n3. **What to Wear and Bring to an Interview** — Professional dress code essentials\n4. **Salary Negotiation for Entry-Level Roles** — Know your market value\n5. **The STAR Method Masterclass** — Situation, Task, Action, Result\n\n*Type any topic above or ask a specific career question!*`,
          },
        ],
      };
      setSessions([resourceSession]);
      setCurrentSessionId(resourceSession.id);
      setMessages(resourceSession.messages);
      setActiveMode('resources');
      setInitialized(true);
      return;
    }

    try {
      const saved = localStorage.getItem('jobai_coach_sessions') || localStorage.getItem('pathfwd_coach_sessions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setCurrentSessionId(parsed[0].id);
          setMessages(parsed[0].messages || []);
          setInitialized(true);
          return;
        }
      }
    } catch (e) {
      console.warn('Failed to load chat history:', e);
    }

    const newSession: ChatSession = {
      id: 'session-' + Date.now(),
      title: 'New Coaching Session',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [],
    };
    setSessions([newSession]);
    setCurrentSessionId(newSession.id);
    setMessages([]);
    setInitialized(true);
  }, [initialMode]);

  // Save sessions on change
  const saveSessions = (updated: ChatSession[]) => {
    setSessions(updated);
    try {
      localStorage.setItem('jobai_coach_sessions', JSON.stringify(updated));
    } catch (e) {
      console.warn('Storage failed:', e);
    }
  };

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: 'session-' + Date.now(),
      title: 'New Coaching Session',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [],
    };
    const updated = [newSession, ...sessions];
    saveSessions(updated);
    setCurrentSessionId(newSession.id);
    setMessages([]);
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = sessions.filter(s => s.id !== id);
    if (updated.length === 0) {
      createNewSession();
      return;
    }
    saveSessions(updated);
    if (currentSessionId === id) {
      setCurrentSessionId(updated[0].id);
      setMessages(updated[0].messages || []);
    }
  };

  const selectSession = (session: ChatSession) => {
    setCurrentSessionId(session.id);
    setMessages(session.messages || []);
  };

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  // Handle Submit
  const handleSubmit = async (overrideText?: string) => {
    const textToSend = overrideText || input.trim();
    if (!textToSend || isLoading) return;

    const userMsg: Message = { role: 'user', content: textToSend };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!overrideText) setInput('');
    setIsLoading(true);

    // Update session title if first message
    let sessionTitle = sessions.find(s => s.id === currentSessionId)?.title || 'Coaching Chat';
    if (messages.length === 0) {
      sessionTitle = textToSend.slice(0, 40) + (textToSend.length > 40 ? '...' : '');
    }

    try {
      const endpoint = activeMode === 'interview' ? '/api/coach/interview' : '/api/coach';
      const body = activeMode === 'interview'
        ? { field: selectedField, message: textToSend, sessionId: currentSessionId }
        : { messages: newMessages, mode: activeMode };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      const assistantText = data.content || data.message?.content || data.reply || data.text || "I'm here to help with your career. What specific topic should we work on next?";
      
      const updatedMessages = [...newMessages, { role: 'assistant' as const, content: assistantText }];
      setMessages(updatedMessages);

      // Save session
      const updatedSessions = sessions.map(s => {
        if (s.id === currentSessionId) {
          return { ...s, title: sessionTitle, messages: updatedMessages };
        }
        return s;
      });
      saveSessions(updatedSessions);

    } catch (err) {
      console.error('Coach API error:', err);
      const errorMsg: Message = {
        role: 'assistant',
        content: "I'm having a slight connection moment. Let's retry! What career question do you have?",
      };
      setMessages([...newMessages, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!initialized) {
    return (
      <div className="h-[calc(100dvh-4.5rem)] lg:h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-3xl overflow-hidden mx-auto animate-pulse ring-4 ring-emerald-100 shadow-md">
            <Image src="/icon.png" alt="Job AI" width={56} height={56} className="w-full h-full object-cover" />
          </div>
          <p className="text-xs font-black text-slate-500 font-display">Loading Career Coach...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100dvh-4.5rem)] lg:h-[calc(100vh-4rem)] flex overflow-hidden rounded-none lg:rounded-3xl border lg:border-slate-100 dark:lg:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_4px_25px_rgba(0,0,0,0.04)] relative">
      
      {/* Mobile History Drawer Slide-Over */}
      {mobileHistoryOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileHistoryOpen(false)}
          />

          <div className="relative w-80 max-w-[85vw] bg-white h-full flex flex-col shadow-2xl z-10 border-r border-slate-100">
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl overflow-hidden shadow-xs ring-2 ring-emerald-100">
                  <Image src="/icon.png" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="font-black text-slate-900 text-xs font-display">Chat Sessions</h2>
                  <p className="text-[10px] text-slate-500 font-medium">History &amp; Previous Chats</p>
                </div>
              </div>
              <button
                onClick={() => setMobileHistoryOpen(false)}
                className="p-1.5 rounded-xl bg-white text-slate-500 hover:text-slate-900 transition border border-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* New Session Button */}
            <div className="p-3 border-b border-slate-100">
              <button
                onClick={() => {
                  createNewSession();
                  setMobileHistoryOpen(false);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-tactile-emerald transition-all active:translate-y-0.5"
              >
                <Plus className="w-4 h-4" />
                <span>New Coaching Session</span>
              </button>
            </div>

            {/* Sessions List */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
              <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400 font-display">Previous Conversations</div>
              {sessions.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    selectSession(s);
                    setMobileHistoryOpen(false);
                  }}
                  className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer text-xs font-bold transition-all ${
                    s.id === currentSessionId
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-black'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate min-w-0">
                    <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${s.id === currentSessionId ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <div className="truncate">
                      <div className="truncate text-xs font-black">{s.title}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{s.createdAt || 'Recent'}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => deleteSession(s.id, e)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Drawer Footer Mode Switchers */}
            <div className="p-3 border-t border-slate-100 bg-slate-50/50 space-y-2">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1 font-display">Specialized Modes</div>
              <Link
                href="/coach?mode=interview"
                onClick={() => setMobileHistoryOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl bg-purple-50 border border-purple-200/60 text-purple-900 text-xs font-black"
              >
                <div className="flex items-center gap-2">
                  <Mic className="w-4 h-4 text-purple-600" />
                  <span>STAR Mock Interview</span>
                </div>
                <ChevronRight className="w-4 h-4 text-purple-400" />
              </Link>
              <Link
                href="/coach?mode=resources"
                onClick={() => setMobileHistoryOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl bg-teal-50 border border-teal-200/60 text-teal-900 text-xs font-black"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-teal-600" />
                  <span>Resource Library</span>
                </div>
                <ChevronRight className="w-4 h-4 text-teal-400" />
              </Link>
            </div>
          </div>
        </div>
      )}
      
      {/* Left Sidebar - Session History (Desktop only) */}
      <div
        className={`bg-white border-r border-slate-100 flex flex-col transition-all duration-300 shrink-0 ${
          sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'
        } hidden md:flex`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl overflow-hidden">
              <Image src="/icon.png" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
            </div>
            <h2 className="font-black text-slate-900 text-xs font-display">Sessions</h2>
          </div>
          <button
            onClick={createNewSession}
            className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition-all shadow-tactile-emerald active:translate-y-0.5"
            title="New Session"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          {sessions.map((s) => (
            <div
              key={s.id}
              onClick={() => selectSession(s)}
              className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer text-xs font-bold transition-all group ${
                s.id === currentSessionId
                  ? 'bg-emerald-50 text-emerald-950 border border-emerald-200/80 font-black'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 truncate min-w-0">
                <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${s.id === currentSessionId ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span className="truncate">{s.title}</span>
              </div>
              <button
                onClick={(e) => deleteSession(s.id, e)}
                className="p-1 rounded-lg opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Sidebar Footer - Quick Links */}
        <div className="p-3 border-t border-slate-100 space-y-1.5">
          <Link href="/student/cv" className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition">
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>CV Builder</span>
          </Link>
          <Link href="/courses" className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition">
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            <span>Browse Courses</span>
          </Link>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F8F9FA] dark:bg-slate-950">
        
        {/* Top Bar */}
        <div className="px-3 sm:px-6 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 shrink-0 sticky top-0 z-20 shadow-xs">
          <div className="flex items-center gap-3">
            {/* Mobile History Drawer Toggle */}
            <button
              onClick={() => setMobileHistoryOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 transition font-black text-xs"
              title="Previous Chats & History"
            >
              <History className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Chats ({sessions.length})</span>
            </button>

            {/* Desktop Sidebar Toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            
            <div className="w-9 h-9 rounded-2xl overflow-hidden shadow-xs ring-2 ring-emerald-100 shrink-0">
              <Image src="/icon.png" alt="Job AI" width={36} height={36} className="w-full h-full object-cover" />
            </div>
            
            <div className="min-w-0">
              <h1 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate font-display">Job AI Career Coach</h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={createNewSession}
              className="flex items-center gap-1 px-3.5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition-all shadow-tactile-emerald active:translate-y-0.5"
              title="New Chat"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Chat</span>
            </button>
          </div>
        </div>

        {/* Role Selector Bar (Active in STAR Mock Interview Mode) */}
        {activeMode === 'interview' && (
          <div className="px-4 py-2.5 bg-white border-b border-purple-100 shrink-0">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-[10px] font-black uppercase text-purple-900 shrink-0 flex items-center gap-1 font-display">
                <Mic className="w-3.5 h-3.5 text-purple-600" /> Track:
              </span>
              {INTERVIEW_FIELDS.map((f) => {
                const Icon = f.icon;
                const isSelected = selectedField === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedField(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/60'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 pt-3 sm:pt-6 pb-44 lg:pb-6">
          <div className="max-w-3xl mx-auto space-y-4 sm:space-y-5">
            {messages.length === 0 ? (
              <div className="py-6 sm:py-16 text-center space-y-6 sm:space-y-8">
                {/* Welcome Logo */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-3xl overflow-hidden mx-auto shadow-md ring-4 ring-emerald-100">
                    <Image src="/icon.png" alt="Job AI" width={72} height={72} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                      How can I help with your career?
                    </h2>
                    <p className="text-xs text-slate-500 max-w-md mx-auto font-medium">
                      Career trajectories, CV bullet improvements, STAR interview coaching, or accredited track guidance.
                    </p>
                  </div>
                </div>

                {/* Starter Prompts Grid - 2x2 on mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto text-left">
                  {STARTER_PROMPTS.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => handleSubmit(p.text)}
                        className="p-4 rounded-3xl border border-slate-100 bg-white hover:border-emerald-200/80 hover:shadow-md shadow-[0_3px_15px_rgba(0,0,0,0.03)] transition-all text-left space-y-2 group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-xl ${p.iconBg} flex items-center justify-center shrink-0`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className={`font-black text-xs font-display text-slate-900 group-hover:text-emerald-700 transition`}>{p.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-snug font-medium line-clamp-2">{p.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 group ${
                    m.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  {/* Avatar */}
                  {m.role === 'user' ? (
                    <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <User className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 shadow-sm ring-2 ring-emerald-100">
                      <Image src="/icon.png" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`relative max-w-[85%] rounded-3xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed shadow-sm ${
                      m.role === 'user'
                        ? 'bg-emerald-600 text-white font-medium rounded-tr-sm shadow-tactile-emerald'
                        : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-sm shadow-[0_3px_15px_rgba(0,0,0,0.03)]'
                    }`}
                  >
                    {m.role === 'assistant' ? (
                      <>
                        <div
                          className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-100 text-xs sm:text-sm"
                          dangerouslySetInnerHTML={{ __html: formatMarkdown(m.content) }}
                        />
                        <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
                          <span className="font-black font-display text-emerald-800 dark:text-emerald-400">Job AI Coach</span>
                          <CopyButton text={m.content} />
                        </div>
                      </>
                    ) : (
                      <p className="whitespace-pre-wrap">{m.content}</p>
                    )}
                  </div>
                </div>
              ))
            )}

            {/* Loading Indicator */}
            {isLoading && <CoachThinking />}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Bar */}
        <div className="px-3 sm:px-6 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shrink-0 fixed bottom-[5.25rem] left-0 right-0 z-30 lg:relative lg:bottom-0 shadow-md lg:shadow-none">
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[28px] p-2 sm:p-2.5 focus-within:bg-white dark:focus-within:bg-slate-800 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-100 dark:focus-within:ring-emerald-950 transition-all shadow-sm"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ml-1 ring-2 ring-emerald-100">
                <Image src="/icon.png" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
              </div>

              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Ask your career coach anything..."
                className="flex-1 bg-transparent border-0 outline-none resize-none text-xs sm:text-sm text-slate-900 placeholder-slate-400 font-semibold px-2 py-1 max-h-28 leading-snug"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-all disabled:opacity-30 shrink-0 shadow-tactile-emerald active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="hidden sm:flex items-center justify-between text-[10px] text-slate-400 mt-1.5 px-2 font-medium">
              <span>Enter to send • Shift+Enter for new line</span>
              <span>Job AI Career Intelligence</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Quick Actions (Desktop only) */}
      <div className={`border-l border-slate-100 bg-white flex-col shrink-0 transition-all duration-300 ${
        sidebarOpen ? 'w-56' : 'w-0 overflow-hidden'
      } hidden lg:flex`}>
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wider font-display">Quick Actions</h3>
        </div>
        <div className="p-3 space-y-2 flex-1 overflow-y-auto">
          <Link
            href="/student/cv"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 flex items-center gap-2.5 text-xs font-black text-slate-800 transition"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Open CV Builder</span>
          </Link>
          <Link
            href="/courses"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 flex items-center gap-2.5 text-xs font-black text-slate-800 transition"
          >
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            <span>Browse Courses</span>
          </Link>
          <Link
            href="/student"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 flex items-center gap-2.5 text-xs font-black text-slate-800 transition"
          >
            <LayoutDashboard className="w-4 h-4 text-emerald-600" />
            <span>My Dashboard</span>
          </Link>

          <div className="pt-3 border-t border-slate-100 mt-3">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2 font-display">Try asking</h4>
            <div className="space-y-1">
              {['Review my CV bullet points', 'Mock interview question', 'Salary negotiation tips', 'LinkedIn profile advice'].map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSubmit(q)}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{q}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
