'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { User } from '@/lib/types';
import {
  CONTACT_EMAIL,
  GUIDELINES_URL,
  KEY_DATES,
  MAX_ABSTRACT_WORDS,
  MAX_TITLE_WORDS,
  SUB_THEMES,
} from '@/lib/submission';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [welcomeToast, setWelcomeToast] = useState<User | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const parsed = JSON.parse(userStr) as User;
        setUser(parsed);
        // Show the welcome toast at most once per browser session, only when an
        // existing session is detected on the landing page.
        if (sessionStorage.getItem('welcome-toast-shown') !== '1') {
          sessionStorage.setItem('welcome-toast-shown', '1');
          setWelcomeToast(parsed);
        }
      } catch {
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    if (!welcomeToast) return;
    const t = setTimeout(() => setWelcomeToast(null), 6000);
    return () => clearTimeout(t);
  }, [welcomeToast]);

  const isReviewer = Boolean(user && (user.isSuperAdmin || user.isStaff));
  const primaryAction = !user
    ? { href: '/auth/register', label: 'Create an account to submit' }
    : isReviewer
    ? { href: '/dashboard', label: 'Go to Dashboard' }
    : { href: '/submit', label: 'Submit an abstract' };
  const secondaryAction = !user
    ? { href: '/auth/login', label: 'Sign in' }
    : isReviewer
    ? { href: '/participants', label: 'Participants' }
    : { href: '/my-submissions', label: 'My Submissions' };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary-50 to-primary-100">
      {welcomeToast && (
        <div className="fixed top-4 right-4 z-50 max-w-sm bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-top-2">
          <div className="px-4 py-3 flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold shrink-0">
              {(welcomeToast.firstName?.charAt(0) ?? '') + (welcomeToast.lastName?.charAt(0) ?? '') || '·'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900">
                Welcome back, {welcomeToast.firstName} {welcomeToast.lastName}
              </p>
              <p className="text-xs text-gray-500 truncate">
                Signed in as {welcomeToast.email}
              </p>
            </div>
            <button
              onClick={() => setWelcomeToast(null)}
              aria-label="Dismiss"
              className="text-gray-400 hover:text-gray-600 transition-colors shrink-0"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <section className="text-center mb-12">
            <p className="text-lg font-semibold text-primary-500 mb-3">
              MedEdAfrica 2027 · Call for Abstracts
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-700 mb-4">
              Driving Ethics, Research, Collaboration, and Impact in Medical Education
            </h1>
            <p className="text-lg md:text-xl text-primary-600 mb-8">
              12–14 July 2027 | Windhoek, Namibia
              <br />
              Co-hosted with the University of Namibia (UNAM)
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                href={primaryAction.href}
                className="px-8 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-semibold"
              >
                {primaryAction.label}
              </Link>
              <Link
                href={secondaryAction.href}
                className="px-8 py-3 bg-white border-2 border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
              >
                {secondaryAction.label}
              </Link>
            </div>
          </section>

          <section className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-primary-700 mb-4">Key dates</h2>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {KEY_DATES.map(({ step, date }) => (
                <div key={step} className="border-l-4 border-accent-green pl-4">
                  <dt className="text-sm text-gray-600">{step}</dt>
                  <dd className="font-semibold text-gray-900">{date}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-primary-700 mb-2">Sub-themes</h2>
            <p className="text-gray-600 mb-6">Every abstract must name one of these four sub-themes.</p>
            <ol className="grid md:grid-cols-2 gap-x-8 gap-y-6">
              {SUB_THEMES.map(({ name, examples }, index) => (
                <li key={name}>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {index + 1}. {name}
                  </h3>
                  <p className="text-sm text-gray-600">{examples}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <h2 className="text-2xl font-bold text-primary-700 mb-4">Before you submit</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
              <li>
                Write in English or French, up to {MAX_ABSTRACT_WORDS} words, with no tables, figures or references.
              </li>
              <li>Keep the title to {MAX_TITLE_WORDS} words, with no abbreviations.</li>
              <li>State whether you prefer an oral abstract presentation, a poster abstract presentation or a workshop.</li>
              <li>Have every author&apos;s name, institution and country ready.</li>
              <li>Submit as many abstracts as you want, but each presenter can present only two.</li>
              <li>Abstracts must not have been presented at another conference.</li>
            </ul>
            <Link
              href={GUIDELINES_URL}
              className="text-primary-600 font-semibold underline hover:text-primary-700"
            >
              Read the full submission guidelines
            </Link>
            <p className="text-gray-700 mt-6">
              Questions? Contact{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-primary-600 underline hover:text-primary-700"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
