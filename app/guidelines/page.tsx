import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getLocale, getMessages } from '@/lib/i18n/server'
import {
  CONTACT_EMAIL,
  MAX_ABSTRACT_WORDS,
  MAX_TITLE_WORDS,
  SUB_THEMES,
  keyDates,
  subThemeText,
} from '@/lib/submission'

export async function generateMetadata(): Promise<Metadata> {
  const { guidelines } = await getMessages()
  return { title: guidelines.metaTitle, description: guidelines.metaDescription }
}

const SECTION_IDS = {
  about: 'about',
  theme: 'theme',
  subThemes: 'sub-themes',
  who: 'who',
  format: 'format',
  structure: 'structure',
  review: 'review',
  scholarships: 'scholarships',
  plagiarism: 'plagiarism',
  contact: 'contact',
} as const

type SectionKey = keyof typeof SECTION_IDS

// The four colours of the MedEdAfrica logo
const LOGO_COLORS = ['bg-primary-500', 'bg-primary-light', 'bg-accent-green', 'bg-accent-red']

const LINK_CLASS = 'text-primary-600 underline underline-offset-4 hover:text-primary-700'
const FOCUS_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-light'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 xl:scroll-mt-32 space-y-5">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary-700">{title}</h2>
      {children}
    </section>
  )
}

export default async function GuidelinesPage() {
  const locale = await getLocale()
  const { guidelines: g } = await getMessages()
  const sections = (Object.keys(SECTION_IDS) as SectionKey[]).map((key) => ({
    key,
    id: SECTION_IDS[key],
    title: g.sections[key],
  }))
  const section = (key: SectionKey) => ({ id: SECTION_IDS[key], title: g.sections[key] })

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-primary-700 text-white">
          <div className="max-w-6xl mx-auto px-4 pt-14 pb-28 md:pt-20 md:pb-36">
            <div className="max-w-2xl">
              <p className="text-lg font-medium text-primary-100">MedEdAfrica 2027</p>
              <h1 className="mt-2 text-4xl md:text-6xl font-bold tracking-tight">{g.title}</h1>
              <p className="mt-5 text-lg md:text-xl text-primary-100 leading-relaxed max-w-xl">
                {g.intro}
              </p>
              <Link
                href="/submit"
                className={`inline-block mt-8 px-7 py-3.5 bg-white text-primary-700 rounded-lg font-semibold hover:bg-primary-50 active:translate-y-px transition ${FOCUS_CLASS}`}
              >
                {g.submit}
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <dl
            aria-label={g.keyDates}
            className="relative -mt-14 md:-mt-16 bg-white rounded-xl shadow-xl shadow-primary-800/15 grid sm:grid-cols-2 lg:grid-cols-4 overflow-hidden"
          >
            {keyDates(locale).map(({ step, date }, index) => (
              <div key={step} className="relative px-6 py-6 md:py-8">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-full w-1 sm:h-1 sm:w-full ${LOGO_COLORS[index]}`}
                />
                <dt className="text-sm text-gray-600">{step}</dt>
                <dd className="mt-1 text-xl font-bold text-primary-700">{date}</dd>
              </div>
            ))}
          </dl>

          <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 py-14 md:py-20">
            <nav aria-label={g.onThisPage} className="hidden lg:block">
              <div className="sticky top-32">
                <p className="font-semibold text-gray-900 mb-3">{g.onThisPage}</p>
                <ul className="border-l border-gray-200">
                  {sections.map(({ id, title }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className={`block -ml-px border-l-2 border-transparent pl-4 py-1.5 text-sm text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors ${FOCUS_CLASS}`}
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="space-y-16 md:space-y-20 text-gray-700 leading-relaxed">
              <Section {...section('about')}>
                {g.about.map((paragraph) => (
                  <p key={paragraph} className="max-w-prose">
                    {paragraph}
                  </p>
                ))}
              </Section>

              <Section {...section('theme')}>
                <p className="text-2xl md:text-3xl font-semibold leading-snug text-primary-500 max-w-2xl">
                  {g.theme}
                </p>
                <p className="max-w-prose">{g.themeText}</p>
              </Section>

              <Section {...section('subThemes')}>
                <p className="max-w-prose">{g.subThemesIntro}</p>
                <ol className="border-b border-gray-200">
                  {SUB_THEMES.map((subTheme, index) => {
                    const { name, examples } = subThemeText(subTheme, locale)
                    return (
                      <li
                        key={subTheme.name}
                        className="border-t border-gray-200 py-6 grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4"
                      >
                        <span className="text-3xl font-bold leading-none text-primary-700 tabular-nums">
                          {index + 1}
                          <span
                            aria-hidden="true"
                            className={`block mt-3 h-1 w-7 ${LOGO_COLORS[index]}`}
                          />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold leading-snug text-gray-900">{name}</h3>
                          <p className="mt-3 text-sm font-medium text-gray-900">{g.examples}</p>
                          <ul className="mt-1 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                            {examples.map((example) => (
                              <li key={example} className="first-letter:uppercase">
                                {example}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </Section>

              <Section {...section('who')}>
                {g.who.map((paragraph) => (
                  <p key={paragraph} className="max-w-prose">
                    {paragraph}
                  </p>
                ))}
              </Section>

              <Section {...section('format')}>
                <ul className="grid sm:grid-cols-3 gap-8 sm:gap-6">
                  {g.limits(MAX_TITLE_WORDS, MAX_ABSTRACT_WORDS).map(({ figure, unit, detail }) => (
                    <li key={detail}>
                      <p className="text-primary-700">
                        <span className="text-5xl font-bold tracking-tight">{figure}</span>{' '}
                        <span className="text-lg font-semibold">{unit}</span>
                      </p>
                      <p className="mt-2 text-sm">{detail}</p>
                    </li>
                  ))}
                </ul>
                <dl className="border-b border-gray-200">
                  {g.rules.map(({ rule, requirement }) => (
                    <div
                      key={rule}
                      className="border-t border-gray-200 py-3 sm:grid sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
                    >
                      <dt className="font-semibold text-gray-900">{rule}</dt>
                      <dd>{requirement}</dd>
                    </div>
                  ))}
                </dl>
              </Section>

              <Section {...section('structure')}>
                <p>{g.structureIntro}</p>
                <div className="grid md:grid-cols-5 rounded-xl overflow-hidden">
                  <div className="md:col-span-3 bg-primary-50 p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-primary-700">{g.abstracts}</h3>
                    <ol className="mt-4 space-y-4">
                      {g.abstractHeadings.map(({ name, description }) => (
                        <li key={name}>
                          <p className="text-lg font-semibold text-gray-900">{name}</p>
                          <p className="text-sm first-letter:uppercase">{description}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="md:col-span-2 bg-primary-100 p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-primary-700">{g.workshop}</h3>
                    <ol className="mt-4 space-y-4">
                      {g.workshopHeadings.map((name) => (
                        <li key={name} className="text-lg font-semibold text-gray-900">
                          {name}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </Section>

              <Section {...section('review')}>
                <p>{g.reviewIntro}</p>
                <ul className="space-y-3">
                  {g.criteria.map((criterion) => (
                    <li key={criterion} className="flex gap-3">
                      <svg
                        className="w-5 h-5 mt-1 shrink-0 text-primary-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="square" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-900">{criterion}</span>
                    </li>
                  ))}
                </ul>
                <p className="max-w-prose">{g.outcome}</p>
              </Section>

              <Section {...section('scholarships')}>
                <p className="max-w-prose">{g.scholarships}</p>
              </Section>

              <Section {...section('plagiarism')}>
                <p className="max-w-prose">{g.plagiarism}</p>
                <p className="max-w-prose font-semibold text-gray-900">{g.notPresented}</p>
              </Section>

              <Section {...section('contact')}>
                <p>
                  {g.contactBefore}{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
                    {CONTACT_EMAIL}
                  </a>{' '}
                  {g.contactBetween}{' '}
                  <a href="https://www.mededafrica.org/" className={LINK_CLASS}>
                    mededafrica.org
                  </a>
                  .
                </p>
              </Section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
