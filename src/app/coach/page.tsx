'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Send,
  Sparkles,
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
    gradient: 'from-[#eaf2ff] to-[#dce8ff]',
    border: 'border-blue-200/80',
    accent: 'text-blue-900',
  },
  {
    icon: Briefcase,
    title: 'Job Search Strategy',
    desc: 'How do I land my first role?',
    text: 'I have limited formal experience. How do I approach entry-level applications and stand out to employers?',
    gradient: 'from-[#e6f4f1] to-[#d4ece7]',
    border: 'border-teal-200/80',
    accent: 'text-teal-900',
  },
  {
    icon: GraduationCap,
    title: 'Skill Gap Assessment',
    desc: 'What skills are recruiters hiring for?',
    text: 'What are the top 5 high-demand skills for digital customer support and operations in 2026?',
    gradient: 'from-[#f4e8f7] to-[#ead6f0]',
    border: 'border-purple-200/80',
    accent: 'text-purple-900',
  },
  {
    icon: Lightbulb,
    title: 'Workplace Etiquette',
    desc: 'Professional communication tips',
    text: 'How should I write a follow-up email to a hiring manager after an interview?',
    gradient: 'from-[#fff4e8] to-[#ffe8d0]',
    border: 'border-amber-200/80',
    accent: 'text-amber-900',
  },
];

function formatMarkdown(content: string): string {
  let formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
  formatted = formatted.replace(/`(.*?)`/g, '<code class="bg-slate-100 px-1.5 py-0.5 rounded text-[11px] font-mono text-pink-600">$1</code>');
  formatted = formatted.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs my-3 font-mono"><code>$2</code></pre>');
  formatted = formatted.replace(/^### (.*$)/gm, '<h3 class="text-sm font-extrabold text-slate-900 mt-4 mb-1.5">$1</h3>');
  formatted = formatted.replace(/^## (.*$)/gm, '<h2 class="text-base font-extrabold text-slate-900 mt-5 mb-2">$1</h2>');
  formatted = formatted.replace(/^# (.*$)/gm, '<h1 class="text-lg font-black text-slate-900 mt-6 mb-2">$1</h1>');
  formatted = formatted.replace(/^(\d+)\. (.*$)/gm, '<div class="flex gap-2 my-1"><span class="font-black text-blue-600 shrink-0">$1.</span><span>$2</span></div>');
  formatted = formatted.replace(/^- (.*$)/gm, '<div class="flex gap-2 my-1"><span class="text-blue-500 shrink-0">•</span><span>$1</span></div>');
  formatted = formatted.replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-blue-400 pl-4 py-1.5 my-2 text-slate-600 italic bg-blue-50/50 rounded-r-xl text-xs">$1</blockquote>');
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
      <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 shadow-sm ring-2 ring-blue-100 animate-pulse">
        <Image src="/icon.jpg" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
      </div>
      <div className="bg-gradient-to-br from-[#eaf2ff] to-[#f0f6ff] border border-blue-200/80 rounded-2xl rounded-tl-none px-5 py-3.5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-xs font-bold text-blue-900 animate-pulse">{loadingText}...</span>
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
          <div className="w-12 h-12 rounded-2xl overflow-hidden mx-auto animate-pulse ring-4 ring-blue-100">
            <Image src="/icon.jpg" alt="Job AI" width={48} height={48} className="w-full h-full object-cover" />
          </div>
          <p className="text-xs font-bold text-slate-500">Loading Career Coach...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100dvh-4.5rem)] lg:h-[calc(100vh-4rem)] flex overflow-hidden rounded-none lg:rounded-2xl">
      
      {/* Left Sidebar - Session History (Desktop only) */}
      <div
        className={`bg-white border-r border-slate-200/80 flex flex-col transition-all duration-300 shrink-0 ${
          sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'
        } hidden md:flex`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg overflow-hidden">
              <Image src="/icon.jpg" alt="Job AI" width={28} height={28} className="w-full h-full object-cover" />
            </div>
            <h2 className="font-extrabold text-slate-900 text-xs">Sessions</h2>
          </div>
          <button
            onClick={createNewSession}
            className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition shadow-xs"
            title="New Session"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          {sessions.map((s) => (
            <div
              key={s.id}
              onClick={() => selectSession(s)}
              className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-[11px] font-bold transition group ${
                s.id === currentSessionId
                  ? 'bg-[#eaf2ff] text-blue-900 border border-blue-200/80'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 truncate min-w-0">
                <MessageSquare className={`w-3 h-3 shrink-0 ${s.id === currentSessionId ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className="truncate">{s.title}</span>
              </div>
              <button
                onClick={(e) => deleteSession(s.id, e)}
                className="p-1 rounded-md opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Sidebar Footer - Quick Links */}
        <div className="p-3 border-t border-slate-100 space-y-1.5">
          <Link href="/student/cv" className="flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] font-extrabold text-slate-700 hover:bg-slate-50 transition">
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>CV Builder</span>
          </Link>
          <Link href="/courses" className="flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] font-extrabold text-slate-700 hover:bg-slate-50 transition">
            <GraduationCap className="w-3.5 h-3.5 text-teal-600" />
            <span>Browse Courses</span>
          </Link>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-[#f7f9fc] via-[#fafbfd] to-white">
        
        {/* Top Bar */}
        <div className="px-4 sm:px-6 py-3 border-b border-slate-200/60 flex items-center justify-between bg-white/80 backdrop-blur-sm shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:flex p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-600 hover:bg-slate-100 transition"
            >
              {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm ring-2 ring-blue-100">
              <Image src="/icon.jpg" alt="Job AI" width={36} height={36} className="w-full h-full object-cover" />
            </div>
            
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-black text-slate-900">Job AI Career Coach</h1>
                <span className="flex items-center gap-1 text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">Personalized guidance for courses, CV polish &amp; interview success</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={createNewSession}
              className="md:hidden p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition shadow-xs"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Role Selector Bar (Active in STAR Mock Interview Mode) */}
        {activeMode === 'interview' && (
          <div className="px-4 py-2.5 bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border-b border-purple-200/60 shrink-0">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-[10px] font-black uppercase text-purple-900 shrink-0 flex items-center gap-1">
                <Mic className="w-3.5 h-3.5 text-purple-600" /> Track:
              </span>
              {INTERVIEW_FIELDS.map((f) => {
                const Icon = f.icon;
                const isSelected = selectedField === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedField(f.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition shrink-0 flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-xs'
                        : 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/60'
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
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-3 sm:py-6">
          <div className="max-w-3xl mx-auto space-y-4 sm:space-y-5">
            {messages.length === 0 ? (
              <div className="py-6 sm:py-16 text-center space-y-5 sm:space-y-8">
                {/* Welcome Logo */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl overflow-hidden mx-auto shadow-lg ring-4 ring-blue-100">
                    <Image src="/icon.jpg" alt="Job AI" width={64} height={64} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-lg sm:text-2xl font-black text-slate-900">
                      How can I help today?
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-500 max-w-md mx-auto font-medium">
                      Career paths, resume tips, interview prep, or course recommendations.
                    </p>
                  </div>
                </div>

                {/* Starter Prompts Grid - 2x2 on mobile */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-xl mx-auto text-left">
                  {STARTER_PROMPTS.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => handleSubmit(p.text)}
                        className={`p-3 sm:p-4 rounded-2xl border bg-gradient-to-br transition-all hover:scale-[1.02] hover:shadow-md shadow-xs ${p.gradient} ${p.border}`}
                      >
                        <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                          <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${p.accent}`} />
                          <span className={`font-extrabold text-[11px] sm:text-xs ${p.accent}`}>{p.title}</span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-slate-600 leading-snug font-medium line-clamp-2">{p.desc}</p>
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
                    <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 shadow-sm ring-2 ring-blue-100">
                      <Image src="/icon.jpg" alt="Job AI" width={32} height={32} className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`relative max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-xs ${
                      m.role === 'user'
                        ? 'bg-blue-600 text-white font-medium rounded-tr-sm'
                        : 'bg-white border border-slate-200/80 text-slate-800 rounded-tl-sm'
                    }`}
                  >
                    {m.role === 'assistant' ? (
                      <>
                        <div
                          className="prose prose-xs max-w-none text-slate-800"
                          dangerouslySetInnerHTML={{ __html: formatMarkdown(m.content) }}
                        />
                        <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 text-[10px] text-slate-400">
                          <span className="font-bold">Job AI Coach</span>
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

        {/* Input Bar - Flush on top of mobile floating BottomNav */}
        <div className="px-3 sm:px-6 pt-2 sm:pt-3 pb-2 sm:pb-3 mb-14 lg:mb-0 border-t border-slate-200/60 bg-white shrink-0 shadow-lg lg:shadow-none">
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="flex items-end gap-2 bg-slate-50 border border-slate-200/80 rounded-2xl p-1.5 sm:p-2 focus-within:bg-white focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 transition"
            >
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
                className="flex-1 bg-transparent border-0 outline-none resize-none text-xs text-slate-900 placeholder-slate-400 px-2 py-1.5 max-h-24 sm:max-h-28 font-medium"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 sm:p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition disabled:opacity-30 shrink-0 shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="hidden sm:flex items-center justify-between text-[10px] text-slate-400 mt-1.5 px-1 font-medium">
              <span>Enter to send · Shift+Enter for new line</span>
              <span>Job AI Career Advisor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Quick Actions (Desktop only, when sidebar is open) */}
      <div className={`border-l border-slate-200/80 bg-white flex-col shrink-0 transition-all duration-300 ${
        sidebarOpen ? 'w-56' : 'w-0 overflow-hidden'
      } hidden lg:flex`}>
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wider">Quick Actions</h3>
        </div>
        <div className="p-3 space-y-2 flex-1 overflow-y-auto">
          <Link
            href="/student/cv"
            className="p-3 rounded-2xl bg-gradient-to-br from-[#eaf2ff] to-[#f0f6ff] border border-blue-200/80 flex items-center gap-2.5 text-xs font-extrabold text-blue-900 hover:shadow-sm transition"
          >
            <FileText className="w-4 h-4 text-blue-600" />
            <span>Open CV Builder</span>
          </Link>
          <Link
            href="/courses"
            className="p-3 rounded-2xl bg-gradient-to-br from-[#e6f4f1] to-[#edf7f5] border border-teal-200/80 flex items-center gap-2.5 text-xs font-extrabold text-teal-900 hover:shadow-sm transition"
          >
            <GraduationCap className="w-4 h-4 text-teal-600" />
            <span>Browse Courses</span>
          </Link>
          <Link
            href="/student"
            className="p-3 rounded-2xl bg-gradient-to-br from-[#f4e8f7] to-[#f8eef6] border border-purple-200/80 flex items-center gap-2.5 text-xs font-extrabold text-purple-900 hover:shadow-sm transition"
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>My Dashboard</span>
          </Link>

          <div className="pt-3 border-t border-slate-100 mt-3">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">Try asking</h4>
            <div className="space-y-1.5">
              {['Review my CV bullet points', 'Mock interview question', 'Salary negotiation tips', 'LinkedIn profile advice'].map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSubmit(q)}
                  className="w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-2"
                >
                  <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
