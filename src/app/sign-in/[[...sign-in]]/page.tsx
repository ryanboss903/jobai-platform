'use client';

import Image from 'next/image';
import Link from 'next/link';
import { SignIn } from '@clerk/nextjs';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

const benefits = ['Practical courses built for work', 'AI coaching when you need direction', 'Certificates you can confidently share'];

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-[#dff4ed] text-slate-950 selection:bg-emerald-200 selection:text-emerald-950">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[.9fr_1.1fr]">
        <section className="relative hidden overflow-hidden bg-[#075c4f] px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="absolute -right-32 top-24 size-96 rounded-full border border-white/10" />
          <div className="absolute -bottom-48 -left-24 size-[30rem] rounded-full border border-emerald-300/10" />
          <Link href="/" className="relative z-10 flex items-center gap-3">
            <span className="relative size-10 overflow-hidden rounded-xl bg-white"><Image src="/icon.png" alt="" fill className="object-cover" /></span>
            <span className="relative h-8 w-32"><Image src="/logo-dark.png" alt="Job AI Technologies" fill className="object-contain object-left" /></span>
          </Link>
          <div className="relative z-10 max-w-lg pb-16">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-black uppercase tracking-[.14em] text-emerald-100"><Sparkles className="size-3.5" /> Your next chapter</p>
            <h1 className="text-balance text-5xl font-black leading-[.98] tracking-[-.05em] xl:text-6xl">Pick up where your potential left off.</h1>
            <p className="mt-6 max-w-md text-base leading-7 text-emerald-50/75">Sign in to keep learning, keep building, and keep moving toward work that fits you.</p>
            <div className="mt-9 flex flex-col gap-3 text-sm font-bold text-emerald-50/90">{benefits.map((benefit) => <span key={benefit} className="flex items-center gap-3"><CheckCircle2 className="size-5 text-emerald-300" />{benefit}</span>)}</div>
          </div>
          <p className="relative z-10 text-xs font-semibold text-emerald-100/60">Silicon Village Tech Hub · Job AI Technologies</p>
        </section>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 sm:py-10">
          <div className="flex items-center justify-between lg:justify-end"><Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-emerald-700 lg:hidden"><ArrowLeft className="size-4" /> Home</Link><Link href="/sign-up" className="text-sm font-bold text-slate-600">New here? <span className="text-emerald-700">Create account</span></Link></div>
          <div className="my-auto flex justify-center py-10"><div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-[0_24px_80px_rgba(18,91,76,.12)] sm:p-10"><div className="mb-8 lg:hidden"><Link href="/" className="flex items-center gap-3"><span className="relative size-9 overflow-hidden rounded-xl"><Image src="/icon.png" alt="" fill className="object-cover" /></span><span className="relative h-7 w-28"><Image src="/logo-light.png" alt="Job AI Technologies" fill className="object-contain object-left" /></span></Link></div><div className="mb-7"><p className="text-xs font-black uppercase tracking-[.16em] text-emerald-700">Welcome back</p><h2 className="mt-2 text-3xl font-black tracking-[-.04em]">Sign in to Job AI</h2><p className="mt-2 text-sm leading-6 text-slate-500">Your learning path is waiting for you.</p></div><SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" fallbackRedirectUrl="/student" appearance={{ variables: { colorPrimary: '#078b6f', colorText: '#10231f', colorTextSecondary: '#64756f', colorBackground: 'transparent', borderRadius: '1rem', fontFamily: 'inherit' }, elements: { rootBox: 'w-full', card: 'w-full bg-transparent shadow-none p-0', headerTitle: 'hidden', headerSubtitle: 'hidden', socialButtonsBlockButton: 'h-12 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 shadow-none hover:bg-emerald-50 hover:border-emerald-200', socialButtonsProviderIcon: 'size-5', dividerLine: 'bg-slate-200', dividerText: 'text-xs font-bold text-slate-400', formFieldLabel: 'text-xs font-black text-slate-700', formFieldInput: 'h-12 rounded-xl border-slate-200 bg-slate-50 text-sm shadow-none focus:border-emerald-500 focus:ring-emerald-500', formButtonPrimary: 'h-12 rounded-xl bg-emerald-700 text-sm font-black shadow-none hover:bg-emerald-800', footerActionLink: 'font-black text-emerald-700 hover:text-emerald-800' } }} /></div></div>
          <p className="text-center text-xs font-semibold text-slate-500">By continuing, you agree to use Job AI responsibly.</p>
        </section>
      </div>
    </main>
  );
}
