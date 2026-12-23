// Text shown to submitters, in English and French. The French follows the MedEdAfrica 2027
// translation of the call for abstracts and the submission forms where those give the wording.
//
// Only what people read is here. Values sent to the API (sub-themes, presentation types, genders,
// professional statuses, countries, field names) stay in English in lib/submission.ts.

import type { Locale } from './config'
import { auth } from './sections/auth'
import { account } from './sections/account'
import { registration } from './sections/registration'

/** Wording that depends on the type of presentation: abstracts (oral, poster) or workshops */
export interface TypeWording {
  title: string
  body: string
  bodyHint: string
  bodyPlaceholder: string
  bodyTooLong: (max: number) => string
  person: {
    fullName: string
    email: string
    phone: string
    institution: string
    country: string
    gender: string
    status: string
    statusMissing: string
  }
  contributors: {
    heading: string
    hint: string
    item: (n: number) => string
    add: string
    removeButton: string
    remove: (n: number) => string
    legacyHint: string
  }
}

const en = {
  auth: auth.en,
  account: account.en,
  registration: registration.en,
  header: {
    language: 'Language',
    guidelines: 'Guidelines',
    login: 'Login',
    submit: 'Submit',
    mySubmissions: 'My Submissions',
    profile: 'Profile',
    logout: 'Logout',
    dashboard: 'Dashboard',
    participants: 'Participants',
    inviteReviewer: 'Invite Reviewer',
    inviteDelegate: 'Invite Delegate',
    toggleMenu: 'Toggle menu',
  },
  footer: {
    website: 'MedEdAfrica website',
    on: (network: string) => `COMS-A on ${network}`,
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    rights: '© 2026 MedEd Africa. All rights reserved.',
  },
  home: {
    eyebrow: 'MedEdAfrica 2027 · Call for Abstracts',
    theme: 'Driving Ethics, Research, Collaboration, and Impact in Medical Education',
    datePlace: '12–14 July 2027 | Windhoek, Namibia',
    cohost: 'Co-hosted with the University of Namibia (UNAM)',
    createAccount: 'Create an account to submit',
    dashboard: 'Go to Dashboard',
    submit: 'Submit an abstract',
    signIn: 'Sign in',
    participants: 'Participants',
    mySubmissions: 'My Submissions',
    welcomeBack: (name: string) => `Welcome back, ${name}`,
    signedInAs: (email: string) => `Signed in as ${email}`,
    dismiss: 'Dismiss',
    keyDates: 'Key dates',
    subThemes: 'Sub-themes',
    subThemesIntro: 'Every abstract must name one of these four sub-themes.',
    beforeYouSubmit: 'Before you submit',
    checklist: (maxBody: number, maxTitle: number) => [
      `Write in English or French, up to ${maxBody} words, with no tables, figures or references.`,
      `Keep the title to ${maxTitle} words, with no abbreviations.`,
      'State whether you prefer an oral abstract presentation, a poster abstract presentation or a workshop.',
      'Have every author’s name, institution and country ready.',
      'Submit as many abstracts as you want, but each presenter can present only two.',
      'Abstracts must not have been presented at another conference.',
    ],
    readGuidelines: 'Read the full submission guidelines',
    questions: 'Questions? Contact',
  },
  guidelines: {
    metaTitle: 'Submission Guidelines | MedEdAfrica 2027',
    metaDescription: 'Call for abstracts and submission guidelines for MedEdAfrica 2027',
    title: 'Submission guidelines',
    intro: '12–14 July 2027 in Windhoek, Namibia, hosted with the University of Namibia (UNAM).',
    submit: 'Submit an abstract here',
    keyDates: 'Key dates',
    onThisPage: 'On this page',
    sections: {
      about: 'About COMS-A and MedEdAfrica',
      theme: 'The 2027 theme',
      subThemes: 'Sub-themes',
      who: 'Who can submit',
      format: 'Format',
      structure: 'Structure',
      review: 'Review',
      scholarships: 'Scholarships',
      plagiarism: 'Plagiarism',
      contact: 'Contact',
    },
    about: [
      'The Consortium of Medical Schools Africa (COMS-A) is a continental network of nearly 200 African medical schools. It works to strengthen the quality, leadership and African ownership of health professions education, so that Africa trains the health workforce its people need.',
      'MedEdAfrica, the Advancing Medical Education in Africa Conference, is COMS-A’s flagship meeting. It brings together medical schools, ministries of health and education, regulators, faculty, students, researchers and partners to share what works in medical education on the continent. The second edition took place in Addis Ababa, Ethiopia, in July 2026, with the Ethiopia Ministry of Health.',
      'The third edition, MedEdAfrica 2027, will be held in Windhoek, Namibia, on 12–14 July 2027, co-hosted with the University of Namibia (UNAM).',
    ],
    theme: 'Driving Ethics, Research, Collaboration, and Impact in Medical Education',
    themeText:
      'The theme asks how African medical education can train doctors who are ethical and professional, who build and use evidence, who work well with other health professions, and who make a measurable difference to the communities they serve. Abstracts should show what has been tried, what changed, and what others can learn from it.',
    subThemesIntro:
      'Every abstract must name one of these four sub-themes. Only a few exceptional abstracts outside them will be accepted.',
    examples: 'Examples of what fits',
    who: [
      'Researchers, faculty, students, health professionals, regulators, policymakers and technology companies working on medical or health professions education in Africa. Female students and faculty are especially encouraged to submit.',
      'Abstracts are submitted online only, through this submission system, from 22 December 2026 to 1 March 2027.',
    ],
    limits: (maxTitle: number, maxBody: number) => [
      { figure: maxTitle, unit: 'words', detail: 'Maximum title length, with no abbreviations' },
      {
        figure: maxBody,
        unit: 'words',
        detail: 'Maximum length, not counting the title, authors and affiliations',
      },
      {
        figure: 2,
        unit: 'presentations',
        detail: 'Submit as many abstracts as you want, but each presenter can present only two',
      },
    ],
    rules: [
      { rule: 'Language', requirement: 'English or French' },
      { rule: 'Sub-theme', requirement: 'Name one of the four sub-themes' },
      {
        rule: 'Presentation',
        requirement:
          'State a preference: oral abstract presentation, poster abstract presentation or workshop',
      },
      { rule: 'Content', requirement: 'No tables, figures or references in the abstract text' },
      {
        rule: 'Authors',
        requirement: 'Name the presenting author; give every author’s name, institution and country',
      },
    ],
    structureIntro: 'Use the four headings that match your type of abstract or workshop presentation.',
    abstracts: 'Abstracts',
    abstractHeadings: [
      { name: 'Background', description: 'the problem and the aim of the work.' },
      {
        name: 'Methods',
        description: 'the design, setting, participants and how data were collected and analysed.',
      },
      { name: 'Results', description: 'the main findings, with numbers.' },
      { name: 'Conclusion', description: 'what the findings mean and what others can apply.' },
    ],
    workshop: 'Workshop',
    workshopHeadings: [
      'Background',
      'Innovation or intervention',
      'Outcomes or lessons learned',
      'Next steps',
    ],
    reviewIntro: 'Each abstract is peer reviewed against five criteria:',
    criteria: [
      'Fit with the 2027 theme and the chosen sub-theme',
      'Originality and relevance to African medical education settings',
      'Soundness of the methods or approach',
      'Strength and clarity of the results or outcomes',
      'Usefulness to other schools and health systems',
    ],
    outcome:
      'Authors are told the outcome by 13 April 2027. Accepted presenters must register for the conference.',
    scholarships:
      'Limited scholarships are available to help students and faculty from under-represented African medical schools present accepted work.',
    plagiarism:
      'Presenting someone else’s work or ideas as your own is serious professional misconduct. Work that builds on others must credit them.',
    notPresented: 'Abstracts must not have been presented at another conference.',
    contactBefore: 'Send your questions to',
    contactBetween: 'or visit',
  },
  form: {
    loadingEditor: 'Loading editor...',
    submitTitle: 'Submit Your Abstract',
    submitSubtitle: 'MedEdAfrica 2027 · 12–14 July 2027 · Windhoek, Namibia',
    submitIntro:
      'Submissions close on 1 March 2027 at 23:59 CAT. You can submit as many abstracts as you want, but each presenter can present only two.',
    readGuidelines: 'Read the submission guidelines',
    closedTitle: 'Abstract Submissions Are Closed',
    closedText:
      'The submission window has ended. Thank you for your interest in the MedEdAfrica Conference. If you believe this is an error, please contact the organizing committee.',
    submitted: 'Abstract submitted successfully. Redirecting...',
    requiredQuestion: 'Indicates required question',
    requiredField: 'Indicates required field',
    choose: 'Choose',
    yourAnswer: 'Your answer',
    subTheme: 'Sub-Theme Category',
    subThemeHint: 'Select the sub-theme most relevant to your abstract',
    examples: 'Examples of what fits:',
    presentationType: 'Type of presentation',
    titleHint: (max: number) => `Maximum ${max} words, no abbreviations`,
    words: (count: number, max: number) => `Words: ${count} / ${max}`,
    otherSpecify: 'Please specify',
    otherPlaceholder: 'e.g. Resident, Nurse, Researcher',
    deanSubmit:
      'Optional: Please provide the email address and contact details of the Dean of School of Medicine or Provost at your University so we can invite them to the conference.',
    deanEdit: 'Optional: Dean or Provost Contact Information',
    maxWords: (max: number) => `Maximum ${max} words.`,
    submit: 'Submit',
    submitting: 'Submitting...',
    clear: 'Clear form',
    confirmClear: 'Are you sure you want to clear the form?',
    titleTooLong: (max: number) => `Title must be maximum ${max} words`,
    selectSubTheme: 'Please select a sub-theme category',
    selectType: 'Please select a presentation type',
    selectGender: 'Please select a gender',
    submitFailed: 'Submission failed',
    genericError: 'An error occurred. Please try again.',
    authorFields: {
      name: 'Full Name',
      degree: 'Highest Degree',
      email: 'Email',
      institution: 'Institution',
      country: 'Country',
    },
    fillField: (label: string) => `Enter the ${label.toLowerCase()}`,
    abstract: {
      title: 'Abstract Title',
      body: 'Abstract Body',
      bodyHint:
        'In English or French, with no tables, figures or references. Use the headings Background, Methods, Results and Conclusion.',
      bodyPlaceholder: 'Enter your abstract here...',
      bodyTooLong: (max: number) => `Abstract Body must be maximum ${max} words`,
      person: {
        fullName: 'Presenter’s Full Name',
        email: 'Presenter’s Email Address',
        phone: 'Presenter’s Phone Number',
        institution: 'Presenter’s Affiliated Institution',
        country: 'Country of the Presenter’s Affiliated Institution',
        gender: 'Presenter’s Gender',
        status: 'Presenter’s Professional Status',
        statusMissing: 'Please enter the presenter’s professional status',
      },
      contributors: {
        heading: 'Author Information',
        hint: 'Give the details of every author. Use “Add another author” to add as many as you need.',
        item: (n: number) => `Author ${n}`,
        add: '+ Add another author',
        removeButton: 'Remove',
        remove: (n: number) => `Remove author ${n}`,
        legacyHint:
          'To add another author, start a new line with their full name, highest degree, email, institution and country.',
      },
    } as TypeWording,
    workshop: {
      title: 'Workshop Title',
      body: 'Workshop Concept',
      bodyHint:
        'In English or French, with no tables, figures or references. Use the headings Background, Innovation or intervention, Outcomes or lessons learned, and Next steps.',
      bodyPlaceholder: 'Enter your workshop concept here...',
      bodyTooLong: (max: number) => `Workshop Concept must be maximum ${max} words`,
      person: {
        fullName: 'Lead Facilitator’s Full Name',
        email: 'Lead Facilitator’s Email Address',
        phone: 'Lead Facilitator’s Phone Number',
        institution: 'Lead Facilitator’s Affiliated Institution',
        country: 'Country of the Lead Facilitator’s Affiliated Institution',
        gender: 'Lead Facilitator’s Gender',
        status: 'Lead Facilitator’s Professional Status',
        statusMissing: 'Please enter the lead facilitator’s professional status',
      },
      contributors: {
        heading: 'Facilitator Information',
        hint: 'Give the details of every facilitator. Use “Add another facilitator” to add as many as you need.',
        item: (n: number) => `Facilitator ${n}`,
        add: '+ Add another facilitator',
        removeButton: 'Remove',
        remove: (n: number) => `Remove facilitator ${n}`,
        legacyHint:
          'To add another facilitator, start a new line with their full name, highest degree, email, institution and country.',
      },
    } as TypeWording,
    // Edit page
    loadingAbstract: 'Loading abstract...',
    backToSubmissions: 'Back to My Submissions',
    editTitle: 'Edit Abstract',
    editSubtitle: 'Update your abstract submission',
    status: 'Status:',
    statuses: {
      pending: 'pending',
      under_review: 'under review',
      approved: 'approved',
      rejected: 'rejected',
      more_info_requested: 'more information requested',
    } as Record<string, string>,
    cancel: 'Cancel',
    moreInfoTitle: 'Reviewer Requested More Information',
    moreInfoText: 'Please check the reviewer comments and update your abstract accordingly.',
    updated: 'Abstract updated successfully. Redirecting...',
    save: 'Save Changes',
    saving: 'Saving Changes...',
    notOwner: 'You can only edit abstracts you submitted or co-author',
    cannotEditApproved: 'Cannot edit an abstract that has been approved',
    cannotEditRejected: 'Cannot edit an abstract that has been rejected',
    loadFailed: 'Failed to load abstract',
    loadError: 'An error occurred while loading the abstract',
    updateFailed: 'Update failed',
  },
  success: {
    title: 'Submission Successful',
    text: 'Your abstract has been submitted successfully. You will receive a confirmation email shortly. Our review team will evaluate your submission and get back to you soon.',
    mySubmissions: 'View My Submissions',
    another: 'Submit Another Abstract',
    home: 'Back to Home',
  },
  editor: {
    bold: 'Bold',
    italic: 'Italic',
    underline: 'Underline',
    bulletList: 'Bullet List',
    numberedList: 'Numbered List',
    list: 'List',
    paragraph: 'Paragraph',
    heading: 'Heading',
    wordCount: (count: number, max: number) => `Word count: ${count} / ${max}`,
    exceeded: 'Maximum word count exceeded',
  },
}

export type Messages = typeof en

const fr: Messages = {
  auth: auth.fr,
  account: account.fr,
  registration: registration.fr,
  header: {
    language: 'Langue',
    guidelines: 'Consignes',
    login: 'Connexion',
    submit: 'Soumettre',
    mySubmissions: 'Mes soumissions',
    profile: 'Profil',
    logout: 'Déconnexion',
    dashboard: 'Tableau de bord',
    participants: 'Participants',
    inviteReviewer: 'Inviter un évaluateur',
    inviteDelegate: 'Inviter un délégué',
    toggleMenu: 'Ouvrir ou fermer le menu',
  },
  footer: {
    website: 'Site web de MedEdAfrica',
    on: (network: string) => `COMS-A sur ${network}`,
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    rights: '© 2026 MedEd Africa. Tous droits réservés.',
  },
  home: {
    eyebrow: 'MedEdAfrica 2027 · Appel à résumés',
    theme: 'Promouvoir l’éthique, la recherche, la collaboration et l’impact dans l’éducation médicale',
    datePlace: '12–14 juillet 2027 | Windhoek, Namibie',
    cohost: 'Coorganisée avec l’Université de Namibie (UNAM)',
    createAccount: 'Créer un compte pour soumettre',
    dashboard: 'Accéder au tableau de bord',
    submit: 'Soumettre un résumé',
    signIn: 'Se connecter',
    participants: 'Participants',
    mySubmissions: 'Mes soumissions',
    welcomeBack: (name: string) => `Bon retour, ${name}`,
    signedInAs: (email: string) => `Connecté en tant que ${email}`,
    dismiss: 'Fermer',
    keyDates: 'Dates clés',
    subThemes: 'Sous-thèmes',
    subThemesIntro: 'Chaque résumé doit indiquer l’un de ces quatre sous-thèmes.',
    beforeYouSubmit: 'Avant de soumettre',
    checklist: (maxBody: number, maxTitle: number) => [
      `Rédigez en anglais ou en français, ${maxBody} mots maximum, sans tableaux, figures ni références.`,
      `Limitez le titre à ${maxTitle} mots, sans abréviations.`,
      'Indiquez si vous préférez une communication orale, une communication affichée (poster) ou un atelier.',
      'Préparez le nom, l’institution et le pays de chaque auteur.',
      'Soumettez autant de résumés que vous le souhaitez, mais chaque présentateur ne peut présenter que deux travaux.',
      'Les résumés ne doivent pas avoir déjà été présentés lors d’une autre conférence.',
    ],
    readGuidelines: 'Lire l’intégralité des consignes de soumission',
    questions: 'Des questions\u00a0? Écrivez à',
  },
  guidelines: {
    metaTitle: 'Consignes de soumission | MedEdAfrica 2027',
    metaDescription: 'Appel à résumés et consignes de soumission pour MedEdAfrica 2027',
    title: 'Consignes de soumission',
    intro:
      'Du 12 au 14 juillet 2027 à Windhoek, en Namibie, en partenariat avec l’Université de Namibie (UNAM).',
    submit: 'Soumettre un résumé ici',
    keyDates: 'Dates clés',
    onThisPage: 'Sur cette page',
    sections: {
      about: 'À propos du COMS-A et de MedEdAfrica',
      theme: 'Le thème 2027',
      subThemes: 'Sous-thèmes',
      who: 'Qui peut soumettre',
      format: 'Format',
      structure: 'Structure',
      review: 'Évaluation',
      scholarships: 'Bourses',
      plagiarism: 'Plagiat',
      contact: 'Contact',
    },
    about: [
      'Le Consortium of Medical Schools Africa (COMS-A) est un réseau continental regroupant près de 200 facultés de médecine africaines. Il œuvre à renforcer la qualité, le leadership et l’appropriation africaine de la formation des professionnels de santé, afin que l’Afrique forme le personnel de santé dont ses populations ont besoin.',
      'MedEdAfrica, la Conférence pour l’avancement de l’éducation médicale en Afrique, est la rencontre phare du COMS-A. Elle réunit les facultés de médecine, les ministères de la santé et de l’éducation, les instances de régulation, les enseignants, les étudiants, les chercheurs et les partenaires afin de partager les pratiques qui fonctionnent en éducation médicale sur le continent. La deuxième édition s’est tenue à Addis-Abeba, en Éthiopie, en juillet 2026, en collaboration avec le ministère de la Santé d’Éthiopie.',
      'La troisième édition, MedEdAfrica 2027, se tiendra à Windhoek, en Namibie, du 12 au 14 juillet 2027, coorganisée avec l’Université de Namibie (UNAM).',
    ],
    theme: 'Promouvoir l’éthique, la recherche, la collaboration et l’impact dans l’éducation médicale',
    themeText:
      'Le thème interroge la manière dont l’éducation médicale africaine peut former des médecins éthiques et professionnels, capables de produire et d’utiliser des données probantes, de collaborer efficacement avec les autres professions de santé et d’avoir un effet mesurable sur les communautés qu’ils servent. Les résumés doivent montrer ce qui a été entrepris, ce qui a changé et ce que d’autres peuvent en retenir.',
    subThemesIntro:
      'Chaque résumé doit indiquer l’un de ces quatre sous-thèmes. Seuls quelques résumés exceptionnels sortant de ce cadre seront acceptés.',
    examples: 'Exemples de contributions attendues',
    who: [
      'Les chercheurs, les enseignants, les étudiants, les professionnels de santé, les instances de régulation, les décideurs politiques et les entreprises technologiques travaillant sur l’éducation médicale ou la formation des professionnels de santé en Afrique. Les étudiantes et les enseignantes sont particulièrement encouragées à soumettre un résumé.',
      'Les résumés sont soumis exclusivement en ligne, via ce système de soumission, du 22 décembre 2026 au 1ᵉʳ mars 2027.',
    ],
    limits: (maxTitle: number, maxBody: number) => [
      { figure: maxTitle, unit: 'mots', detail: 'Longueur maximale du titre, sans abréviations' },
      { figure: maxBody, unit: 'mots', detail: 'Longueur maximale, hors titre, auteurs et affiliations' },
      {
        figure: 2,
        unit: 'présentations',
        detail:
          'Soumettez autant de résumés que vous le souhaitez, mais chaque présentateur ne peut présenter que deux travaux',
      },
    ],
    rules: [
      { rule: 'Langue', requirement: 'Anglais ou français' },
      { rule: 'Sous-thème', requirement: 'Indiquez l’un des quatre sous-thèmes' },
      {
        rule: 'Présentation',
        requirement:
          'Précisez votre préférence\u00a0: communication orale, communication affichée (poster) ou atelier',
      },
      { rule: 'Contenu', requirement: 'Ni tableaux, ni figures, ni références dans le texte du résumé' },
      {
        rule: 'Auteurs',
        requirement:
          'Indiquez l’auteur présentateur\u00a0; donnez le nom, l’institution et le pays de chaque auteur',
      },
    ],
    structureIntro:
      'Utilisez les quatre rubriques correspondant à votre type de résumé ou de présentation d’atelier.',
    abstracts: 'Résumés',
    abstractHeadings: [
      { name: 'Contexte', description: 'le problème et l’objectif du travail.' },
      {
        name: 'Méthodes',
        description:
          'le protocole, le cadre, les participants, et la manière dont les données ont été recueillies et analysées.',
      },
      { name: 'Résultats', description: 'les principaux résultats, chiffres à l’appui.' },
      {
        name: 'Conclusion',
        description: 'la signification des résultats et ce que d’autres peuvent en appliquer.',
      },
    ],
    workshop: 'Atelier',
    workshopHeadings: [
      'Contexte',
      'Innovation ou intervention',
      'Résultats ou enseignements tirés',
      'Prochaines étapes',
    ],
    reviewIntro: 'Chaque résumé est évalué par les pairs selon cinq critères\u00a0:',
    criteria: [
      'L’adéquation avec le thème 2027 et le sous-thème choisi',
      'L’originalité et la pertinence pour les contextes africains d’éducation médicale',
      'La rigueur des méthodes ou de la démarche',
      'La solidité et la clarté des résultats',
      'L’utilité pour d’autres facultés et systèmes de santé',
    ],
    outcome:
      'Les auteurs sont informés de la décision au plus tard le 13 avril 2027. Les présentateurs retenus doivent s’inscrire à la conférence.',
    scholarships:
      'Un nombre limité de bourses est disponible pour aider les étudiants et les enseignants des facultés de médecine africaines sous-représentées à présenter les travaux acceptés.',
    plagiarism:
      'Présenter le travail ou les idées d’autrui comme les siens constitue une faute professionnelle grave. Tout travail qui s’appuie sur celui d’autres personnes doit le reconnaître.',
    notPresented: 'Les résumés ne doivent pas avoir déjà été présentés lors d’une autre conférence.',
    contactBefore: 'Adressez vos questions à',
    contactBetween: 'ou consultez',
  },
  form: {
    loadingEditor: 'Chargement de l’éditeur...',
    submitTitle: 'Soumettre votre résumé',
    submitSubtitle: 'MedEdAfrica 2027 · 12–14 juillet 2027 · Windhoek, Namibie',
    submitIntro:
      'Les soumissions seront closes le 1ᵉʳ mars 2027 à 23\u00a0h\u00a059, heure d’Afrique centrale (CAT). Vous pouvez soumettre autant de résumés que vous le souhaitez, mais chaque présentateur ne peut présenter que deux travaux.',
    readGuidelines: 'Consultez les consignes de soumission',
    closedTitle: 'Les soumissions de résumés sont closes',
    closedText:
      'La période de soumission est terminée. Merci de l’intérêt que vous portez à la conférence MedEdAfrica. Si vous pensez qu’il s’agit d’une erreur, veuillez contacter le comité d’organisation.',
    submitted: 'Résumé soumis avec succès. Redirection...',
    requiredQuestion: 'Indique une question obligatoire',
    requiredField: 'Indique un champ obligatoire',
    choose: 'Choisir',
    yourAnswer: 'Votre réponse',
    subTheme: 'Catégorie de sous-thème',
    subThemeHint: 'Sélectionnez le sous-thème le plus pertinent pour votre résumé',
    examples: 'Exemples de contributions attendues\u00a0:',
    presentationType: 'Type de présentation',
    titleHint: (max: number) => `${max} mots maximum, sans abréviations`,
    words: (count: number, max: number) => `Mots\u00a0: ${count} / ${max}`,
    otherSpecify: 'Veuillez préciser',
    otherPlaceholder: 'ex.\u00a0: résident, infirmier, chercheur',
    deanSubmit:
      'Facultatif\u00a0: veuillez indiquer l’adresse e-mail et les coordonnées du doyen de la faculté de médecine ou du recteur de votre université, afin que nous puissions l’inviter à la conférence.',
    deanEdit: 'Facultatif\u00a0: coordonnées du doyen ou du recteur',
    maxWords: (max: number) => `${max} mots maximum.`,
    submit: 'Soumettre',
    submitting: 'Envoi en cours...',
    clear: 'Effacer le formulaire',
    confirmClear: 'Voulez-vous vraiment effacer le formulaire\u00a0?',
    titleTooLong: (max: number) => `Le titre ne doit pas dépasser ${max} mots`,
    selectSubTheme: 'Veuillez sélectionner une catégorie de sous-thème',
    selectType: 'Veuillez sélectionner un type de présentation',
    selectGender: 'Veuillez sélectionner un genre',
    submitFailed: 'Échec de la soumission',
    genericError: 'Une erreur s’est produite. Veuillez réessayer.',
    authorFields: {
      name: 'Nom complet',
      degree: 'Diplôme le plus élevé',
      email: 'Adresse e-mail',
      institution: 'Institution',
      country: 'Pays',
    },
    fillField: (label: string) => `Renseignez le champ «\u00a0${label}\u00a0»`,
    abstract: {
      title: 'Titre du résumé',
      body: 'Corps du résumé',
      bodyHint:
        'En anglais ou en français, sans tableaux, figures ni références. Utilisez les rubriques Contexte, Méthodes, Résultats et Conclusion.',
      bodyPlaceholder: 'Saisissez votre résumé ici...',
      bodyTooLong: (max: number) => `Le corps du résumé ne doit pas dépasser ${max} mots`,
      person: {
        fullName: 'Nom complet du présentateur',
        email: 'Adresse e-mail du présentateur',
        phone: 'Numéro de téléphone du présentateur',
        institution: 'Institution d’affiliation du présentateur',
        country: 'Pays de l’institution d’affiliation du présentateur',
        gender: 'Genre du présentateur',
        status: 'Statut professionnel du présentateur',
        statusMissing: 'Veuillez indiquer le statut professionnel du présentateur',
      },
      contributors: {
        heading: 'Informations sur les auteurs',
        hint: 'Indiquez les coordonnées de chaque auteur. Utilisez «\u00a0Ajouter un autre auteur\u00a0» pour en ajouter autant que nécessaire.',
        item: (n: number) => `Auteur ${n}`,
        add: '+ Ajouter un autre auteur',
        removeButton: 'Retirer',
        remove: (n: number) => `Retirer l’auteur ${n}`,
        legacyHint:
          'Pour ajouter un autre auteur, commencez une nouvelle ligne avec son nom complet, son diplôme le plus élevé, son adresse e-mail, son institution et son pays.',
      },
    },
    workshop: {
      title: 'Titre de l’atelier',
      body: 'Note conceptuelle de l’atelier',
      bodyHint:
        'En anglais ou en français, sans tableaux, figures ni références. Utilisez les rubriques Contexte, Innovation ou intervention, Résultats ou enseignements tirés, et Prochaines étapes.',
      bodyPlaceholder: 'Saisissez la note conceptuelle de votre atelier ici...',
      bodyTooLong: (max: number) => `La note conceptuelle de l’atelier ne doit pas dépasser ${max} mots`,
      person: {
        fullName: 'Nom complet du facilitateur principal',
        email: 'Adresse e-mail du facilitateur principal',
        phone: 'Numéro de téléphone du facilitateur principal',
        institution: 'Institution d’affiliation du facilitateur principal',
        country: 'Pays de l’institution d’affiliation du facilitateur principal',
        gender: 'Genre du facilitateur principal',
        status: 'Statut professionnel du facilitateur principal',
        statusMissing: 'Veuillez indiquer le statut professionnel du facilitateur principal',
      },
      contributors: {
        heading: 'Informations sur les facilitateurs',
        hint: 'Indiquez les coordonnées de chaque facilitateur. Utilisez «\u00a0Ajouter un autre facilitateur\u00a0» pour en ajouter autant que nécessaire.',
        item: (n: number) => `Facilitateur ${n}`,
        add: '+ Ajouter un autre facilitateur',
        removeButton: 'Retirer',
        remove: (n: number) => `Retirer le facilitateur ${n}`,
        legacyHint:
          'Pour ajouter un autre facilitateur, commencez une nouvelle ligne avec son nom complet, son diplôme le plus élevé, son adresse e-mail, son institution et son pays.',
      },
    },
    loadingAbstract: 'Chargement du résumé...',
    backToSubmissions: 'Retour à mes soumissions',
    editTitle: 'Modifier le résumé',
    editSubtitle: 'Mettez à jour votre soumission',
    status: 'Statut\u00a0:',
    statuses: {
      pending: 'en attente',
      under_review: 'en cours d’évaluation',
      approved: 'accepté',
      rejected: 'refusé',
      more_info_requested: 'informations supplémentaires demandées',
    },
    cancel: 'Annuler',
    moreInfoTitle: 'L’évaluateur a demandé des informations supplémentaires',
    moreInfoText:
      'Veuillez consulter les commentaires de l’évaluateur et mettre à jour votre résumé en conséquence.',
    updated: 'Résumé mis à jour avec succès. Redirection...',
    save: 'Enregistrer les modifications',
    saving: 'Enregistrement...',
    notOwner: 'Vous ne pouvez modifier que les résumés que vous avez soumis ou dont vous êtes coauteur',
    cannotEditApproved: 'Impossible de modifier un résumé déjà accepté',
    cannotEditRejected: 'Impossible de modifier un résumé refusé',
    loadFailed: 'Échec du chargement du résumé',
    loadError: 'Une erreur s’est produite lors du chargement du résumé',
    updateFailed: 'Échec de la mise à jour',
  },
  success: {
    title: 'Soumission réussie',
    text: 'Votre résumé a bien été soumis. Vous recevrez sous peu un e-mail de confirmation. Notre équipe d’évaluation examinera votre soumission et reviendra vers vous rapidement.',
    mySubmissions: 'Voir mes soumissions',
    another: 'Soumettre un autre résumé',
    home: 'Retour à l’accueil',
  },
  editor: {
    bold: 'Gras',
    italic: 'Italique',
    underline: 'Souligné',
    bulletList: 'Liste à puces',
    numberedList: 'Liste numérotée',
    list: 'Liste',
    paragraph: 'Paragraphe',
    heading: 'Titre',
    wordCount: (count: number, max: number) => `Nombre de mots\u00a0: ${count} / ${max}`,
    exceeded: 'Nombre maximal de mots dépassé',
  },
}

export const MESSAGES: Record<Locale, Messages> = { en, fr }

/** Wording for the type of presentation chosen in the form */
export function typeWording(m: Messages, presentationType?: string): TypeWording {
  return presentationType === 'Workshop' ? m.form.workshop : m.form.abstract
}
