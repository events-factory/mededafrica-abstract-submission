// Content of the abstract submission form, from the MedEdAfrica 2027 call for abstracts.

export const GUIDELINES_URL = '/guidelines'
export const CONTACT_EMAIL = 'mededafrica@coms-africa.org'

// Deadline: 1 March 2027 at 23:59 CAT (UTC+2 → UTC 21:59)
export const SUBMISSION_DEADLINE = new Date('2027-03-01T21:59:00Z')

import type { Locale } from '@/lib/i18n/config'

/** A choice in the form: `value` is what the API receives, `label` is what the submitter reads. */
export interface Option {
  value: string
  label: string
}

type Localized = Record<Locale, string>

/** Options in the submitter's language. The values stay the English ones the API expects. */
function localizedOptions(options: { value: string; label: Localized }[], locale: Locale): Option[] {
  return options.map(({ value, label }) => ({ value, label: label[locale] }))
}

const KEY_DATES_BY_LOCALE: Record<Locale, { step: string; date: string }[]> = {
  en: [
    { step: 'Call opens', date: '22 December 2026' },
    { step: 'Submission deadline', date: '1 March 2027' },
    { step: 'Decisions sent', date: 'By 13 April 2027' },
    { step: 'Conference', date: '12–14 July 2027' },
  ],
  fr: [
    { step: 'Ouverture de l’appel', date: '22 décembre 2026' },
    { step: 'Date limite de soumission', date: '1ᵉʳ mars 2027' },
    { step: 'Envoi des décisions', date: 'Au plus tard le 13 avril 2027' },
    { step: 'Conférence', date: '12–14 juillet 2027' },
  ],
}

export const keyDates = (locale: Locale) => KEY_DATES_BY_LOCALE[locale]
export const KEY_DATES = KEY_DATES_BY_LOCALE.en

export const MAX_TITLE_WORDS = 20
export const MAX_ABSTRACT_WORDS = 300

/**
 * `name` is the value sent to the API and must not change. `fr` is only shown to French readers.
 * Examples start in lower case so they read well both as a list and joined in a sentence.
 */
export const SUB_THEMES = [
  {
    name: 'Ethics, Professionalism, and Quality in the Clinical Learning Environment',
    examples: [
      'teaching and assessing professionalism',
      'ethics curricula',
      'supervision and patient safety in teaching hospitals',
      'learner wellbeing and mistreatment',
      'quality assurance, accreditation and standards of clinical placements',
    ],
    fr: {
      name: 'Éthique, professionnalisme et qualité dans l’environnement d’apprentissage clinique',
      examples: [
        'l’enseignement et l’évaluation du professionnalisme',
        'les programmes d’enseignement de l’éthique',
        'la supervision et la sécurité des patients dans les hôpitaux universitaires',
        'le bien-être des apprenants et la maltraitance',
        'l’assurance qualité, l’accréditation et les normes encadrant les stages cliniques',
      ],
    },
  },
  {
    name: 'Research, Clinical Trials, Innovation, and Technology to Strengthen Medical Education and Healthcare in African Settings',
    examples: [
      'research capacity and training of students and faculty',
      'clinical trial training',
      'simulation',
      'digital learning, telemedicine and AI in teaching and care',
      'low-cost innovations built for African settings',
    ],
    fr: {
      name: 'Recherche, essais cliniques, innovation et technologie au service de l’éducation médicale et des soins de santé en contexte africain',
      examples: [
        'les capacités de recherche et la formation des étudiants et des enseignants',
        'la formation aux essais cliniques',
        'la simulation',
        'l’apprentissage numérique, la télémédecine et l’intelligence artificielle dans l’enseignement et les soins',
        'les innovations à faible coût conçues pour les contextes africains',
      ],
    },
  },
  {
    name: 'Interprofessional Education, Faculty Empowerment, and Collaborative Practice',
    examples: [
      'shared learning across medicine, nursing, pharmacy and allied health',
      'team-based practice',
      'faculty development and mentorship',
      'retention of teaching staff',
      'partnerships between schools and health systems',
    ],
    fr: {
      name: 'Éducation interprofessionnelle, valorisation du corps enseignant et pratique collaborative',
      examples: [
        'l’apprentissage partagé entre la médecine, les soins infirmiers, la pharmacie et les professions paramédicales',
        'la pratique en équipe',
        'le développement professionnel et le mentorat des enseignants',
        'la fidélisation du personnel enseignant',
        'les partenariats entre les facultés et les systèmes de santé',
      ],
    },
  },
  {
    name: 'Socially Accountable Medical Education and Community Impact Beyond the Degree',
    examples: [
      'community-based training and rural placements',
      'selecting and supporting students from underserved areas',
      'graduate tracking and workforce outcomes',
      'serving community health priorities, including maternal and child health',
    ],
    fr: {
      name: 'Éducation médicale socialement responsable et impact communautaire au-delà du diplôme',
      examples: [
        'la formation en milieu communautaire et les stages en zone rurale',
        'la sélection et l’accompagnement d’étudiants issus de zones mal desservies',
        'le suivi des diplômés et les résultats en matière de personnel de santé',
        'la réponse aux priorités de santé communautaire, notamment la santé maternelle et infantile',
      ],
    },
  },
]

/** A sub-theme's name and examples in the reader's language */
export function subThemeText(subTheme: (typeof SUB_THEMES)[number], locale: Locale) {
  return locale === 'fr' ? subTheme.fr : { name: subTheme.name, examples: subTheme.examples }
}

/** Examples joined in a sentence; French puts a (non-breaking) space before a semicolon */
export function joinExamples(examples: string[], locale: Locale) {
  return examples.join(locale === 'fr' ? '\u00a0; ' : '; ')
}

export const subThemeOptions = (locale: Locale): Option[] =>
  SUB_THEMES.map((subTheme) => ({ value: subTheme.name, label: subThemeText(subTheme, locale).name }))
export const SUB_THEME_OPTIONS = subThemeOptions('en')

const PRESENTATION_TYPE_OPTIONS = [
  { value: 'Oral', label: { en: 'Oral Abstract Presentation', fr: 'Communication orale' } },
  { value: 'Poster', label: { en: 'Poster Abstract Presentation', fr: 'Communication affichée (poster)' } },
  { value: 'Workshop', label: { en: 'Workshop', fr: 'Atelier' } },
]

export const presentationTypes = (locale: Locale) => localizedOptions(PRESENTATION_TYPE_OPTIONS, locale)
export const PRESENTATION_TYPES = presentationTypes('en')

/** The name shown for a saved type of presentation */
export function presentationTypeLabel(value: string, locale: Locale = 'en') {
  return presentationTypes(locale).find((type) => type.value === value)?.label ?? value
}

const STATUS_OPTIONS = [
  { value: 'Faculty', label: { en: 'Faculty', fr: 'Enseignant' } },
  { value: 'Postgraduate student', label: { en: 'Postgraduate student', fr: 'Étudiant de troisième cycle' } },
  {
    value: 'MBBS Undergraduate student',
    label: { en: 'MBBS Undergraduate student', fr: 'Étudiant en médecine (MBBS, premier cycle)' },
  },
  { value: 'Other', label: { en: 'Other', fr: 'Autre' } },
]

export const professionalStatusOptions = (locale: Locale) => localizedOptions(STATUS_OPTIONS, locale)
export const PROFESSIONAL_STATUS_OPTIONS = professionalStatusOptions('en')

/** Labels for values saved on an abstract, in the reader's language; unknown values are shown as saved */
const labelFor = (options: Option[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value

export const subThemeLabel = (value: string, locale: Locale) => labelFor(subThemeOptions(locale), value)
export const genderLabel = (value: string, locale: Locale) => labelFor(genderOptions(locale), value)
export const professionalStatusLabel = (value: string, locale: Locale) =>
  labelFor(professionalStatusOptions(locale), value)

/**
 * Adds the saved value of an existing abstract to a list of options when it is no longer offered,
 * so that editing the abstract shows that value instead of silently displaying another one.
 */
export function withSavedValue(options: Option[], saved?: string) {
  if (!saved || options.some((option) => option.value === saved)) return options
  return [{ value: saved, label: saved }, ...options]
}

const GENDERS = [
  { value: 'Male', label: { en: 'Male', fr: 'Homme' } },
  { value: 'Female', label: { en: 'Female', fr: 'Femme' } },
  { value: 'Other', label: { en: 'Other', fr: 'Autre' } },
  { value: 'Prefer not to say', label: { en: 'Prefer not to say', fr: 'Je préfère ne pas répondre' } },
]

export const genderOptions = (locale: Locale) => localizedOptions(GENDERS, locale)
export const GENDER_OPTIONS = genderOptions('en')

export const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
  'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
  'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
  'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
  'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'East Timor',
  'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland',
  'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea',
  'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq',
  'Ireland', 'Israel', 'Italy', 'Ivory Coast', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati',
  'Kosovo', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein',
  'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania',
  'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar',
  'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia',
  'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines',
  'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa',
  'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia',
  'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden',
  'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia',
  'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan',
  'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
]
