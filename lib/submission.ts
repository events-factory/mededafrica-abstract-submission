// Content of the abstract submission form, from the MedEdAfrica 2027 call for abstracts.

export const GUIDELINES_URL = '/guidelines'
export const CONTACT_EMAIL = 'mededafrica@coms-africa.org'

// Deadline: 1 March 2027 at 23:59 CAT (UTC+2 → UTC 21:59)
export const SUBMISSION_DEADLINE = new Date('2027-03-01T21:59:00Z')

export const KEY_DATES = [
  { step: 'Call opens', date: '22 December 2026' },
  { step: 'Submission deadline', date: '1 March 2027' },
  { step: 'Decisions sent', date: 'By 13 April 2027' },
  { step: 'Conference', date: '12–14 July 2027' },
]

export const MAX_TITLE_WORDS = 20
export const MAX_ABSTRACT_WORDS = 300

export const SUB_THEMES = [
  {
    name: 'Ethics, Professionalism, and Quality in the Clinical Learning Environment',
    examples:
      'Teaching and assessing professionalism; ethics curricula; supervision and patient safety in teaching hospitals; learner wellbeing and mistreatment; quality assurance, accreditation and standards of clinical placements',
  },
  {
    name: 'Research, Clinical Trials, Innovation, and Technology to Strengthen Medical Education and Healthcare in African Settings',
    examples:
      'Research capacity and training of students and faculty; clinical trial training; simulation; digital learning, telemedicine and AI in teaching and care; low-cost innovations built for African settings',
  },
  {
    name: 'Interprofessional Education, Faculty Empowerment, and Collaborative Practice',
    examples:
      'Shared learning across medicine, nursing, pharmacy and allied health; team-based practice; faculty development and mentorship; retention of teaching staff; partnerships between schools and health systems',
  },
  {
    name: 'Socially Accountable Medical Education and Community Impact Beyond the Degree',
    examples:
      'Community-based training and rural placements; selecting and supporting students from underserved areas; graduate tracking and workforce outcomes; serving community health priorities, including maternal and child health',
  },
]

export const SUB_THEME_OPTIONS = SUB_THEMES.map(({ name }) => ({ value: name, label: name }))

export const PRESENTATION_TYPES = [
  { value: 'Oral', label: 'Oral Abstract Presentation' },
  { value: 'Poster', label: 'Poster Abstract Presentation' },
  { value: 'Workshop', label: 'Workshop' },
]

/** The name shown for a saved type of presentation */
export function presentationTypeLabel(value: string) {
  return PRESENTATION_TYPES.find((type) => type.value === value)?.label ?? value
}

/**
 * Wording shown to submitters for a type of presentation. Only the visible text changes: workshops
 * are still sent to the API in the same presenter* and abstractBody fields.
 */
export function submissionWording(presentationType?: string) {
  return presentationType === 'Workshop'
    ? {
        person: 'Lead Facilitator',
        contributor: 'Facilitator',
        title: 'Workshop Title',
        body: 'Workshop Concept',
        bodyHint:
          'In English or French, with no tables, figures or references. Use the headings Background, Innovation or intervention, Outcomes or lessons learned, and Next steps.',
        bodyPlaceholder: 'Enter your workshop concept here...',
      }
    : {
        person: 'Presenter',
        contributor: 'Author',
        title: 'Abstract Title',
        body: 'Abstract Body',
        bodyHint:
          'In English or French, with no tables, figures or references. Use the headings Background, Methods, Results and Conclusion.',
        bodyPlaceholder: 'Enter your abstract here...',
      }
}

export const PROFESSIONAL_STATUS_OPTIONS = [
  { value: 'Faculty', label: 'Faculty' },
  { value: 'Postgraduate student', label: 'Postgraduate student' },
  { value: 'MBBS Undergraduate student', label: 'MBBS Undergraduate student' },
  { value: 'Other', label: 'Other' },
]

/**
 * Adds the saved value of an existing abstract to a list of options when it is no longer offered,
 * so that editing the abstract shows that value instead of silently displaying another one.
 */
export function withSavedValue(options: { value: string; label: string }[], saved?: string) {
  if (!saved || options.some((option) => option.value === saved)) return options
  return [{ value: saved, label: saved }, ...options]
}

export const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
]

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
