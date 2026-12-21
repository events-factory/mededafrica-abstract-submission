import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import {
  CONTACT_EMAIL,
  KEY_DATES,
  MAX_ABSTRACT_WORDS,
  MAX_TITLE_WORDS,
  SUB_THEMES,
} from '@/lib/submission'

export const metadata: Metadata = {
  title: 'Submission Guidelines | MedEdAfrica 2027',
  description: 'Call for abstracts and submission guidelines for MedEdAfrica 2027',
}

const LIMITS = [
  { figure: MAX_ABSTRACT_WORDS, unit: 'words', detail: 'Maximum length, not counting the title, authors and affiliations' },
  { figure: MAX_TITLE_WORDS, unit: 'words', detail: 'Maximum title length, with no abbreviations' },
  { figure: 2, unit: 'abstracts', detail: 'Maximum per presenting author' },
]

const FORMAT_RULES = [
  { rule: 'Language', requirement: 'English' },
  { rule: 'Sub-theme', requirement: 'Name one of the four sub-themes' },
  { rule: 'Presentation', requirement: 'State a preference: oral, poster or workshop' },
  { rule: 'Content', requirement: 'No tables, figures or references in the abstract text' },
  {
    rule: 'Authors',
    requirement: "Name the presenting author; give every author's name, institution and country",
  },
]

const RESEARCH_HEADINGS = [
  { name: 'Background', description: 'the problem and the aim of the work.' },
  {
    name: 'Methods',
    description: 'the design, setting, participants and how data were collected and analysed.',
  },
  { name: 'Results', description: 'the main findings, with numbers.' },
  { name: 'Conclusion', description: 'what the findings mean and what others can apply.' },
]

const REVIEW_CRITERIA = [
  'Fit with the 2027 theme and the chosen sub-theme',
  'Originality and relevance to African medical education settings',
  'Soundness of the methods or approach',
  'Strength and clarity of the results or outcomes',
  'Usefulness to other schools and health systems',
]

const PRACTICE_HEADINGS = [
  'Background',
  'Innovation or intervention',
  'Outcomes or lessons learned',
  'Next steps',
]

const CONTENTS = [
  { id: 'theme', title: 'The 2027 theme' },
  { id: 'sub-themes', title: 'Sub-themes' },
  { id: 'who', title: 'Who can submit' },
  { id: 'format', title: 'Format' },
  { id: 'structure', title: 'Structure' },
  { id: 'review', title: 'Review' },
  { id: 'scholarships', title: 'Scholarships' },
  { id: 'plagiarism', title: 'Plagiarism' },
  { id: 'about', title: 'About COMS-A and MedEdAfrica' },
  { id: 'contact', title: 'Contact' },
]

// The four colours of the MedEdAfrica logo
const LOGO_COLORS = ['bg-primary-500', 'bg-primary-light', 'bg-accent-green', 'bg-accent-red']
const LOGO_FILLS = ['fill-primary-500', 'fill-primary-light', 'fill-accent-green', 'fill-accent-red']

const LINK_CLASS = 'text-primary-600 underline underline-offset-4 hover:text-primary-700'
const FOCUS_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-light'

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 xl:scroll-mt-32 space-y-5">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary-700">
        {CONTENTS.find((section) => section.id === id)?.title}
      </h2>
      {children}
    </section>
  )
}

/** The radiating bars of the MedEdAfrica logo, cropped by the edge of the hero. */
function Starburst() {
  return (
    <svg
      viewBox="-240 -240 480 480"
      aria-hidden="true"
      className="hidden lg:block absolute -right-28 -top-16 w-[38rem] h-[38rem]"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={-21}
          y={-230}
          width={42}
          height={160}
          transform={`rotate(${i * 45})`}
          className={LOGO_FILLS[i % LOGO_FILLS.length]}
        />
      ))}
    </svg>
  )
}

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="relative overflow-hidden bg-primary-700 text-white">
          <Starburst />
          <div className="relative max-w-6xl mx-auto px-4 pt-14 pb-28 md:pt-20 md:pb-36">
            <div className="max-w-2xl">
              <p className="text-lg font-medium text-primary-100">MedEdAfrica 2027</p>
              <h1 className="mt-2 text-4xl md:text-6xl font-bold tracking-tight">
                Submission guidelines
              </h1>
              <p className="mt-5 text-lg md:text-xl text-primary-100 leading-relaxed max-w-xl">
                12–14 July 2027 in Windhoek, Namibia, hosted with the University of Namibia (UNAM).
              </p>
              <Link
                href="/submit"
                className={`inline-block mt-8 px-7 py-3.5 bg-white text-primary-700 rounded-lg font-semibold hover:bg-primary-50 active:translate-y-px transition ${FOCUS_CLASS}`}
              >
                Submit an abstract
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <dl
            aria-label="Key dates"
            className="relative -mt-14 md:-mt-16 bg-white rounded-xl shadow-xl shadow-primary-800/15 grid sm:grid-cols-2 lg:grid-cols-4 overflow-hidden"
          >
            {KEY_DATES.map(({ step, date }, index) => (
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
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-32">
                <p className="font-semibold text-gray-900 mb-3">On this page</p>
                <ul className="border-l border-gray-200">
                  {CONTENTS.map(({ id, title }) => (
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
              <Section id="theme">
                <p className="text-2xl md:text-3xl font-semibold leading-snug text-primary-500 max-w-2xl">
                  Driving Ethics, Research, Collaboration, and Impact in Medical Education
                </p>
                <p className="max-w-prose">
                  The theme asks how African medical education can train doctors who are ethical and
                  professional, who build and use evidence, who work well with other health
                  professions, and who make a measurable difference to the communities they serve.
                  Abstracts should show what has been tried, what changed, and what others can learn
                  from it.
                </p>
              </Section>

              <Section id="sub-themes">
                <p className="max-w-prose">
                  Every abstract must name one of these four sub-themes. Only a few exceptional
                  abstracts outside them will be accepted.
                </p>
                <ol className="border-b border-gray-200">
                  {SUB_THEMES.map(({ name, examples }, index) => (
                    <li
                      key={name}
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
                        <p className="mt-3 text-sm font-medium text-gray-900">Examples of what fits</p>
                        <ul className="mt-1 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                          {examples.split('; ').map((example) => (
                            <li key={example} className="first-letter:uppercase">
                              {example}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section id="who">
                <p className="max-w-prose">
                  Researchers, faculty, students, health professionals, regulators, policymakers and
                  technology companies working on medical or health professions education in Africa.
                  Female students and faculty are especially encouraged to submit.
                </p>
                <p className="max-w-prose">
                  Abstracts are submitted online only, through this submission system, from 22 December
                  2026 to 1 March 2027.
                </p>
              </Section>

              <Section id="format">
                <ul className="grid sm:grid-cols-3 gap-8 sm:gap-6">
                  {LIMITS.map(({ figure, unit, detail }) => (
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
                  {FORMAT_RULES.map(({ rule, requirement }) => (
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

              <Section id="structure">
                <p>Use the four headings that match your type of abstract.</p>
                <div className="grid md:grid-cols-5 rounded-xl overflow-hidden">
                  <div className="md:col-span-3 bg-primary-50 p-6 md:p-8">
                    <h3 className="text-lg font-semibold text-primary-700">Research abstracts</h3>
                    <ol className="mt-4 space-y-4">
                      {RESEARCH_HEADINGS.map(({ name, description }) => (
                        <li key={name}>
                          <p className="font-semibold text-gray-900">{name}</p>
                          <p className="text-sm first-letter:uppercase">{description}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="md:col-span-2 bg-primary-100 p-6 md:p-8">
                    <h3 className="text-lg font-semibold text-primary-700">
                      Innovation and practice abstracts
                    </h3>
                    <ol className="mt-4 space-y-4">
                      {PRACTICE_HEADINGS.map((name) => (
                        <li key={name} className="font-semibold text-gray-900">
                          {name}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </Section>

              <Section id="review">
                <p>Each abstract is peer reviewed against five criteria:</p>
                <ul className="space-y-3">
                  {REVIEW_CRITERIA.map((criterion) => (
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
                <p className="max-w-prose">
                  Authors are told the outcome by 13 April 2027. Accepted presenters must register for
                  the conference.
                </p>
              </Section>

              <Section id="scholarships">
                <p className="max-w-prose">
                  Limited scholarships help students and faculty from under-represented African medical
                  schools present accepted work.
                </p>
              </Section>

              <Section id="plagiarism">
                <p className="max-w-prose">
                  Presenting someone else&apos;s work or ideas as your own is serious professional
                  misconduct. Work that builds on others must credit them.
                </p>
                <p className="max-w-prose font-semibold text-gray-900">
                  Abstracts must not have been presented at another conference.
                </p>
              </Section>

              <Section id="about">
                <p className="max-w-prose">
                  The Consortium of Medical Schools Africa (COMS-A) is a continental network of nearly
                  200 African medical schools. It works to strengthen the quality, leadership and
                  African ownership of health professions education, so that Africa trains the health
                  workforce its people need.
                </p>
                <p className="max-w-prose">
                  MedEdAfrica, the Advancing Medical Education in Africa Conference, is COMS-A&apos;s
                  flagship meeting. It brings together medical schools, ministries of health and
                  education, regulators, faculty, students, researchers and partners to share what works
                  in medical education on the continent. The second edition took place in Addis Ababa,
                  Ethiopia, in July 2026, with the Ethiopia Ministry of Health.
                </p>
                <p className="max-w-prose">
                  The third edition, MedEdAfrica 2027, will be held in Windhoek, Namibia, on 12–14 July
                  2027, co-hosted with the University of Namibia (UNAM).
                </p>
              </Section>

              <Section id="contact">
                <p>
                  Send your questions to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or visit{' '}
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
