'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import { GUIDELINES_URL } from '@/lib/submission';
import { useLanguage } from '@/components/LanguageProvider';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { m } = useLanguage();
  const t = m.header;
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const userStr =
      typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        setUser(null);
      }
    }
  }, [pathname]); // Re-check when pathname changes

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
    setMenuOpen(false);
    router.push('/');
  };

  const isActive = (path: string) => {
    return pathname === path;
  };

  const menuButton = (visibility: string) => (
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className={`${visibility} p-2 rounded-lg hover:bg-gray-100 transition-colors`}
      aria-label={t.toggleMenu}
    >
      <svg
        className="w-6 h-6 text-gray-700"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        {menuOpen ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        )}
      </svg>
    </button>
  );

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Partner Logos */}
          <Link href="/" className="inline-block">
            <div className="flex items-center gap-1.5 min-[360px]:gap-2 xl:gap-4">
              <img
                src="/mededlogo.png"
                alt="MedEd Africa Logo"
                className="h-6 min-[360px]:h-8 sm:h-10 xl:h-16 w-auto"
              />
              <div className="h-8 xl:h-12 w-px bg-gray-300"></div>
              <img
                src="/unam-logo.jpg"
                alt="University of Namibia Logo"
                className="h-8 min-[360px]:h-10 sm:h-12 xl:h-16 w-auto"
              />
              <div className="h-8 xl:h-12 w-px bg-gray-300"></div>
              <img
                src="/comsa.png"
                alt="COMS-A Logo"
                className="h-5 min-[360px]:h-7 sm:h-9 xl:h-14 w-auto"
              />
            </div>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-4">
            <LanguageSwitcher />
            <Link
              href={GUIDELINES_URL}
              className="hidden md:inline-block px-2.5 xl:px-4 py-2 text-primary-500 hover:text-primary-600 transition-colors font-medium"
            >
              {t.guidelines}
            </Link>

            {user ? (
              <>
                {/* Logged in navigation */}
                <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                  {user.isSuperAdmin || user.isStaff ? (
                    <>
                      <Link
                        href="/dashboard"
                        className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                          isActive('/dashboard')
                            ? 'bg-primary-500 text-white'
                            : 'text-gray-700 hover:bg-primary-50'
                        }`}
                      >
                        {t.dashboard}
                      </Link>
                      <Link
                        href="/participants"
                        className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                          isActive('/participants')
                            ? 'bg-primary-500 text-white'
                            : 'text-gray-700 hover:bg-primary-50'
                        }`}
                      >
                        {t.participants}
                      </Link>
                      <Link
                        href="/invite-staff"
                        className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                          isActive('/invite-staff')
                            ? 'bg-primary-500 text-white'
                            : 'text-gray-700 hover:bg-primary-50'
                        }`}
                      >
                        {t.inviteReviewer}
                      </Link>
                      <Link
                        href="/invite-delegates"
                        className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                          isActive('/invite-delegates')
                            ? 'bg-primary-500 text-white'
                            : 'text-gray-700 hover:bg-primary-50'
                        }`}
                      >
                        {t.inviteDelegate}
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/submit"
                        className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                          isActive('/submit')
                            ? 'bg-primary-500 text-white'
                            : 'text-gray-700 hover:bg-primary-50'
                        }`}
                      >
                        {t.submit}
                      </Link>
                      <Link
                        href="/my-submissions"
                        className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                          isActive('/my-submissions')
                            ? 'bg-primary-500 text-white'
                            : 'text-gray-700 hover:bg-primary-50'
                        }`}
                      >
                        {t.mySubmissions}
                      </Link>
                    </>
                  )}
                  <Link
                    href="/profile"
                    className={`px-2.5 xl:px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/profile')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                  >
                    {t.profile}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-2.5 xl:px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    {t.logout}
                  </button>
                </nav>

                {menuButton('lg:hidden')}
              </>
            ) : (
              <>
                {/* Not logged in: phones get the menu button, to leave room for the logos */}
                <Link
                  href="/auth/login"
                  className="hidden sm:inline-block px-4 py-2 text-primary-500 hover:text-primary-600 transition-colors font-medium"
                >
                  {t.login}
                </Link>
                {menuButton('sm:hidden')}
              </>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && !user && (
          <nav className="sm:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              <Link
                href={GUIDELINES_URL}
                className="px-4 py-2 text-gray-700 hover:bg-primary-50 rounded-lg transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {t.guidelines}
              </Link>
              <Link
                href="/auth/login"
                className="px-4 py-2 text-primary-500 hover:bg-primary-50 rounded-lg transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {t.login}
              </Link>
            </div>
          </nav>
        )}

        {menuOpen && user && (
          <nav className="lg:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              <Link
                href={GUIDELINES_URL}
                className="px-4 py-2 text-gray-700 hover:bg-primary-50 rounded-lg transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {t.guidelines}
              </Link>
              {user.isSuperAdmin || user.isStaff ? (
                <>
                  <Link
                    href="/dashboard"
                    className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/dashboard')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.dashboard}
                  </Link>
                  <Link
                    href="/participants"
                    className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/participants')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.participants}
                  </Link>
                  <Link
                    href="/invite-staff"
                    className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/invite-staff')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.inviteReviewer}
                  </Link>
                  <Link
                    href="/invite-delegates"
                    className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/invite-delegates')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.inviteDelegate}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/submit"
                    className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/submit')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.submit}
                  </Link>
                  <Link
                    href="/my-submissions"
                    className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                      isActive('/my-submissions')
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-700 hover:bg-primary-50'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t.mySubmissions}
                  </Link>
                </>
              )}
              <Link
                href="/profile"
                className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                  isActive('/profile')
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-700 hover:bg-primary-50'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {t.profile}
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-left"
              >
                {t.logout}
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
