import { Job, JobType } from './types';

export const JOB_LISTINGS: Job[] = [
  {
    id: '1',
    title: 'Hörakustikmeister (m/w/d)',
    company: 'Hörgeräte Müller GmbH',
    location: 'Berlin, Mitte',
    type: JobType.FULL_TIME,
    salaryRange: '45.000€ - 60.000€',
    postedAt: 'Vor 2 Tagen',
    description: 'Wir suchen einen erfahrenen Meister für die Leitung unserer Filiale in Berlin Mitte. Sie übernehmen Verantwortung für das Team und die Kundenberatung.',
    tags: ['Leitung', 'Modernste Technik', 'Bonus'],
    imageUrl: 'https://picsum.photos/seed/hearing1/200/200'
  },
  {
    id: '2',
    title: 'Hörakustiker Geselle (m/w/d)',
    company: 'AudioKlang',
    location: 'München, Schwabing',
    type: JobType.FULL_TIME,
    salaryRange: '35.000€ - 42.000€',
    postedAt: 'Vor 1 Woche',
    description: 'Unterstützen Sie unser dynamisches Team bei der Anpassung und Beratung. Wir bieten Fortbildungen und überdurchschnittliche Bezahlung.',
    tags: ['Fortbildung', 'Junges Team'],
    imageUrl: 'https://picsum.photos/seed/hearing2/200/200'
  },
  {
    id: '3',
    title: 'Ausbildung zum Hörakustiker 2024',
    company: 'Hörwelt Nord',
    location: 'Hamburg',
    type: JobType.APPRENTICESHIP,
    postedAt: 'Gestern',
    description: 'Starte deine Karriere in einem zukunftssicheren Handwerk! Wir bieten eine fundierte Ausbildung mit toller Betreuung.',
    tags: ['Ausbildung', 'Karrierestart'],
    imageUrl: 'https://picsum.photos/seed/hearing3/200/200'
  },
  {
    id: '4',
    title: 'Audiologe / Pädakustiker (m/w/d)',
    company: 'Kinderhörzentrum Süd',
    location: 'Stuttgart',
    type: JobType.PART_TIME,
    salaryRange: 'Nach Vereinbarung',
    postedAt: 'Vor 3 Tagen',
    description: 'Spezialisierte Stelle für die Versorgung von Kindern. Erfahrung in der Pädakustik ist Voraussetzung.',
    tags: ['Kinder', 'Spezialist', 'Teilzeit'],
    imageUrl: 'https://picsum.photos/seed/hearing4/200/200'
  },
  {
    id: '5',
    title: 'Filialleiter Hörakustik (m/w/d)',
    company: 'SoundLife AG',
    location: 'Köln',
    type: JobType.FULL_TIME,
    salaryRange: '55.000€ - 70.000€',
    postedAt: 'Neu',
    description: 'Führen Sie Ihre eigene Filiale mit viel Gestaltungsspielraum bei einem der Marktführer.',
    tags: ['Führungskraft', 'Dienstwagen'],
    imageUrl: 'https://picsum.photos/seed/hearing5/200/200'
  }
];

export const NAV_LINKS = [
  { label: 'Jobsuche', href: '#/' },
  { label: 'Für Arbeitgeber', href: '#/employer' },
  { label: 'Magazin', href: '#/blog' },
];