'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@clerk/nextjs';
import { ArrowRight, BookOpen, Bot, Briefcase, Check, Menu, X, ChevronRight } from 'lucide-react';

const features = [
  { icon: BookOpen, eyebrow: 'Learn by doing', title: 'Career-ready skills', text: 'Short, practical courses built around the skills employers actually need.', href: '/courses' },
  { icon: Bot, eyebrow: 'Get unstuck', title: 'Your AI career coach', text: 'Practice interviews, improve your CV, and turn uncertainty into a clear next step.', href: '/coach' },
  { icon: Briefcase, eyebrow: 'Move forward', title: 'Real opportunities', text: 'Discover roles that match your strengths, certificates, and career direction.', href: '/jobs' },
];

const outcomes = ['Learn in English or Kiswahili', 'Earn verified certificates', 'Build a stronger CV', 'Meet your next opportunity'];

export default function HomePage() {
  const { isSignedIn } = useAuth();
  const [dashboardUrl, setDashboardUrl] = React.useState('/student');
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (isSignedIn) {
      fetch('/api/user/me').then((res) => res.json()).then((data) => {
        if (data.user?.role === 'EMPLOYER') setDashboardUrl('/employer');
      }).catch(() => {});
    }
  }, [isSignedIn]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfcfb] text-slate-950 selection:bg-emerald-100 selection:text-emerald-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Job AI Technologies home">
            <span className="relative size-9 overflow-hidden rounded-xl border border-slate-100 shadow-sm"><Image src="/icon.png" alt="" fill className="object-cover" priority /></span>
            <span className="relative h-7 w-28"><Image src="/logo-light.png" alt="Job AI Technologies" fill className="object-contain object-left" priority /></span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-bold text-slate-600 md:flex">
            <Link href="/courses" className="transition hover:text-emerald-700">Courses</Link>
            <Link href="/coach" className="transition hover:text-emerald-700">Career Coach</Link>
            <Link href="/jobs" className="transition hover:text-emerald-700">Job board</Link>
            <Link href="/certificates" className="transition hover:text-emerald-700">Certificates</Link>
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            {!isSignedIn && <Link href="/sign-in" className="px-3 py-2 text-sm font-bold text-slate-600 hover:text-slate-950">Sign in</Link>}
            <Link href={isSignedIn ? dashboardUrl : '/sign-up'} className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-black text-white shadow-[0_8px_20px_rgba(5,150,105,.2)] transition hover:bg-emerald-700">{isSignedIn ? 'Dashboard' : 'Start free'} <ArrowRight className="size-4" /></Link>
          </div>
          <button type="button" className="rounded-full p-2 md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden"><nav className="flex flex-col gap-1 text-base font-bold"><Link onClick={() => setMenuOpen(false)} href="/courses" className="rounded-xl px-3 py-3 hover:bg-emerald-50">Courses</Link><Link onClick={() => setMenuOpen(false)} href="/coach" className="rounded-xl px-3 py-3 hover:bg-emerald-50">Career Coach</Link><Link onClick={() => setMenuOpen(false)} href="/jobs" className="rounded-xl px-3 py-3 hover:bg-emerald-50">Job board</Link><Link onClick={() => setMenuOpen(false)} href={isSignedIn ? dashboardUrl : '/sign-up'} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-black text-white">{isSignedIn ? 'Go to dashboard' : 'Start for free'} <ArrowRight className="size-4" /></Link></nav></div>}
      </header>

      <section className="relative flex min-h-[720px] items-end overflow-hidden bg-slate-950 pt-24 sm:min-h-[780px] lg:min-h-[760px]">
        <Image src="/images/landing-career-hero.png" alt="Professional learning at Job AI Technologies" fill priority className="object-cover object-[58%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/10" />
        {/* Floating accent dots */}
        <div className="absolute top-32 right-[15%] w-3 h-3 rounded-full bg-emerald-400/40 float-animation" />
        <div className="absolute top-48 right-[25%] w-2 h-2 rounded-full bg-emerald-300/30 float-animation" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 right-[10%] w-4 h-4 rounded-full bg-emerald-500/20 float-animation" style={{ animationDelay: '2s' }} />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:pb-28">
          <div className="max-w-2xl text-white">
            <p className="mb-6 text-xs font-black uppercase tracking-[.18em] text-emerald-200">Learn. Prove. Belong.</p>
            <h1 className="max-w-xl text-balance text-5xl font-black leading-[.98] tracking-[-.05em] sm:text-7xl">Your next chapter starts here.</h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-7 text-slate-200 sm:text-lg">Build skills that matter, earn proof that travels, and connect with opportunities made for your potential.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href={isSignedIn ? dashboardUrl : '/sign-up'} className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 text-sm font-black text-white transition hover:bg-emerald-400">{isSignedIn ? 'Open your dashboard' : 'Start your journey free'} <ArrowRight className="size-4" /></Link><Link href="/courses" className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">Explore courses</Link></div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 sm:grid-cols-4 sm:px-8"><div><p className="text-2xl font-black tracking-tight text-slate-950">50+</p><p className="mt-1 text-xs font-bold text-slate-500">Practical courses</p></div><div><p className="text-2xl font-black tracking-tight text-slate-950">24/7</p><p className="mt-1 text-xs font-bold text-slate-500">AI career support</p></div><div><p className="text-2xl font-black tracking-tight text-slate-950">2</p><p className="mt-1 text-xs font-bold text-slate-500">Languages to learn in</p></div><div><p className="text-2xl font-black tracking-tight text-emerald-600">1</p><p className="mt-1 text-xs font-bold text-slate-500">Clearer direction</p></div></div></section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28"><div className="mx-auto max-w-7xl"><div className="max-w-xl"><p className="text-xs font-black uppercase tracking-[.16em] text-emerald-700">A clearer route forward</p><h2 className="mt-4 text-balance text-4xl font-black leading-tight tracking-[-.04em] text-slate-950 sm:text-5xl">Your career journey, made practical.</h2><p className="mt-5 text-base leading-7 text-slate-600">Choose a direction, build the proof, and move with confidence. Job AI keeps every step connected.</p></div><div className="mt-12 grid gap-8 md:grid-cols-3">{['Choose your path','Build useful proof','Meet opportunity'].map((title,index)=><div key={title} className="relative border-t-2 border-emerald-600 pt-5"><span className="text-5xl font-black tracking-[-.08em] text-emerald-100">0{index+1}</span><h3 className="mt-3 text-xl font-black text-slate-950">{title}</h3><p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">{['Start with courses and coaching shaped around the work you want.','Turn learning into certificates, projects, and a CV you can stand behind.','Find roles and people that help your next move feel possible.'][index]}</p></div>)}</div></div></section><section className="bg-[#fbfcfb] px-5 py-20 sm:px-8 sm:py-28"><div className="mx-auto max-w-7xl"><div className="max-w-xl"><p className="text-xs font-black uppercase tracking-[.16em] text-emerald-700">Everything you need</p><h2 className="mt-4 text-balance text-4xl font-black leading-tight tracking-[-.04em] text-slate-950 sm:text-5xl">From learning to livelihood.</h2><p className="mt-5 text-base leading-7 text-slate-600">Job AI brings the pieces of a modern career journey into one calm, focused place.</p></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{features.map(({ icon: Icon, eyebrow, title, text, href }) => <Link key={title} href={href} className="group flex min-h-72 flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 sm:p-8"><div><div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Icon className="size-6" /></div><p className="mt-8 text-xs font-black uppercase tracking-[.14em] text-emerald-700">{eyebrow}</p><h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></div><span className="mt-8 inline-flex items-center gap-2 text-sm font-black text-slate-950">Explore <ChevronRight className="size-4 transition group-hover:translate-x-1" /></span></Link>)}</div></div></section>

      <section className="hero-gradient-animated bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 px-5 py-20 text-white sm:px-8 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center"><div><p className="text-xs font-black uppercase tracking-[.16em] text-emerald-200">Built around you</p><h2 className="mt-4 text-balance text-4xl font-black leading-tight tracking-[-.04em] sm:text-5xl">Small steps. Serious momentum.</h2><p className="mt-5 max-w-md text-base leading-7 text-emerald-50/80">No crowded dashboards. No vague advice. Just a clear path from where you are to where you want to go.</p><Link href={isSignedIn ? dashboardUrl : '/sign-up'} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-black text-emerald-800 transition hover:bg-emerald-50">Find your path <ArrowRight className="size-4" /></Link></div><div className="grid gap-3 sm:grid-cols-2">{outcomes.map((outcome, index) => <div key={outcome} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-300 text-emerald-900"><Check className="size-4" /></span><span className="text-sm font-bold">{outcome}</span></div>)}</div></div></section>

      <footer className="relative overflow-hidden bg-slate-950 px-5 pb-8 pt-16 text-slate-300 sm:px-8 sm:pt-20">
        {/* Animated accent circles */}
        <div className="absolute top-10 right-[8%] w-64 h-64 rounded-full bg-emerald-900/20 blur-3xl" />
        <div className="absolute bottom-10 left-[5%] w-48 h-48 rounded-full bg-emerald-800/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl"><div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]"><div><Link href="/" className="flex items-center gap-2.5"><span className="relative size-9 overflow-hidden rounded-xl"><Image src="/icon.png" alt="" fill className="object-cover" /></span><span className="relative h-7 w-28"><Image src="/logo-dark.png" alt="Job AI Technologies" fill className="object-contain object-left" /></span></Link><p className="mt-6 max-w-xs text-sm leading-6 text-slate-400">A practical career platform for ambitious people building their next chapter.</p></div><div><p className="text-xs font-black uppercase tracking-[.16em] text-white">Platform</p><div className="mt-5 flex flex-col gap-3 text-sm font-semibold"><Link href="/courses" className="hover:text-white transition-colors">Courses</Link><Link href="/coach" className="hover:text-white transition-colors">Career Coach</Link><Link href="/jobs" className="hover:text-white transition-colors">Job Board</Link></div></div><div><p className="text-xs font-black uppercase tracking-[.16em] text-white">Company</p><div className="mt-5 flex flex-col gap-3 text-sm font-semibold"><Link href="/certificates" className="hover:text-white transition-colors">Certificates</Link><Link href="/about" className="hover:text-white transition-colors">About Job AI</Link><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></div></div><div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-600/20 to-emerald-800/10 p-6 backdrop-blur"><p className="text-lg font-black text-white">Ready to move forward?</p><p className="mt-2 text-sm leading-6 text-slate-400">Start with one course. Leave with a direction.</p><Link href={isSignedIn ? dashboardUrl : '/sign-up'} className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-black text-white hover:bg-emerald-400 transition">Get started <ArrowRight className="size-4" /></Link></div></div><div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs font-medium text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Job AI Technologies. All rights reserved.</p><p>Silicon Village Tech Hub</p></div></div></footer>
    </main>
  );
}
