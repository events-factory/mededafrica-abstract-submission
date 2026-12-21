// The API stores all authors in one text field (authorInformation). The form edits them as rows and
// writes one numbered line per author, for example:
// 1. Name: Jane Doe; Degree: MD; Email: jane@example.org; Institution: UNAM; Country: Namibia

export interface Author {
  name: string
  degree: string
  email: string
  institution: string
  country: string
}

const FIELDS: [keyof Author, string][] = [
  ['name', 'Name'],
  ['degree', 'Degree'],
  ['email', 'Email'],
  ['institution', 'Institution'],
  ['country', 'Country'],
]

export const emptyAuthor = (): Author => ({
  name: '',
  degree: '',
  email: '',
  institution: '',
  country: '',
})

export function formatAuthors(authors: Author[]): string {
  return authors
    .map((author, index) => {
      const details = FIELDS.map(([key, label]) => [label, author[key].trim()])
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}`)
        .join('; ')
      return details && `${index + 1}. ${details}`
    })
    .filter(Boolean)
    .join('\n')
}

/** Returns null when the text was not written by formatAuthors, such as older free-text entries. */
export function parseAuthors(text: string): Author[] | null {
  const pattern = new RegExp(
    `^\\d+\\. ${FIELDS.map(([key, label]) => `(?:${label}: (?<${key}>.+?)(?:; |$))?`).join('')}$`
  )
  const authors: Author[] = []
  for (const line of text.split('\n')) {
    const groups = line.match(pattern)?.groups
    if (!groups) return null
    const author = emptyAuthor()
    for (const [key] of FIELDS) author[key] = groups[key] ?? ''
    authors.push(author)
  }
  return formatAuthors(authors) === text ? authors : null
}
