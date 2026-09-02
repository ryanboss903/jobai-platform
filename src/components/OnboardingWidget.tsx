'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ArrowRight, BookOpen, MessageCircle } from 'lucide-react';

const interests = [
  'Technology', 'Business', 'Marketing', 'Finance',
  'Healthcare', 'Education', 'Creative', 'Agriculture',
];

export default function OnboardingWidget() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    if (!localStorage.getItem('jobai_onboarded') && !localStorage.getItem('pathfwd_onboarded')) {
      setShow(true);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem('jobai_onboarded', '1');
    setShow(false);
  };

  const toggleInterest = (interest: string) => {
    setSelected(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full mx-4 p-8 sm:p-10 space-y-6">
        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step 0: Welcome */}
        {step === 0 && (
          <div className="text-center space-y-4">
            <div className="text-5xl">🎯</div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Welcome to Job AI!
            </h2>
            <p className="text-gray-500 text-base">
              Your career growth starts here.
            </p>
            <button
              onClick={() => setStep(1)}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-2xl transition flex items-center justify-center gap-2 text-base"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 1: Pick Interests */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="text-center">
              <h2 className="text-xl font-extrabold text-gray-900">Pick your interests</h2>
              <p className="text-gray-500 text-sm mt-1">Select one or more topics you care about.</p>
            </div>
            <div className="flex flex-wrap gap-2.5 justify-center">
              {interests.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition ${
                    selected.includes(interest)
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                localStorage.setItem('jobai_interests', JSON.stringify(selected));
                localStorage.setItem('jobai_onboarded', '1');
                setStep(2);
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl transition text-base"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: All Set */}
        {step === 2 && (
          <div className="text-center space-y-5">
            <div className="text-5xl">🚀</div>
            <h2 className="text-2xl font-extrabold text-gray-900">You&apos;re ready to explore.</h2>
            <p className="text-gray-500 text-sm">
              Start with a course or chat with your AI career coach.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/courses"
                onClick={dismiss}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-2xl transition text-sm"
              >
                <BookOpen className="w-4 h-4" />
                Browse Courses
              </Link>
              <Link
                href="/coach"
                onClick={dismiss}
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-2xl transition text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with Coach
              </Link>
            </div>
          </div>
        )}

        {/* Step dots */}
        <div className="flex justify-center gap-2 pt-2">
          {[0, 1, 2].map(s => (
            <button
              key={s}
              onClick={() => setStep(s)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                s === step ? 'bg-blue-600 scale-110' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to step ${s + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
