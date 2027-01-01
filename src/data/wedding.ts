import { asset } from '../lib/asset'
export type EventTheme = 'mehndi' | 'barat' | 'walima'

export interface WeddingEvent {
  id: 'mehndi' | 'barat' | 'walima'
  name: string
  subtitle: string
  theme: EventTheme
  dateISO: string
  dayLabel: string
  dateLabel: string
  startTime: string
  endTime: string
  venueName: string
  addressLines: string[]
  mapsUrl: string
  downloadFileName: string
  calendarStart: string
  calendarEnd: string
}

export interface SehraBandiEvent {
  id: 'sehra-bandi'
  parentEventId: 'barat'
  name: string
  subtitle: string
  dateISO: string
  dayLabel: string
  dateLabel: string
  startTime: string
  venueName: string
  addressLines: string[]
  mapsUrl: null
}

export const wedding = {
  groomName: 'Muhammad Zeeshan Butt',
  groomShortName: 'Zeeshan',
  brideName: 'Daughter of Ijaz Butt',
  familyLine: 'Son of Mr. & Mrs. Muhammad Ashiq Butt',
  city: 'Lahore',
  timezone: 'Asia/Karachi',
  invitationMessage:
    'With the blessings of Allah, we request the honour of your presence as our families celebrate the wedding of Muhammad Zeeshan Butt and the Daughter of Ijaz Butt.',
  closingMessage:
    'Your presence, prayers, and blessings will make these celebrations complete. We look forward to welcoming you with warmth and joy.',
  duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  duaTranslation: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
  bismillah: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ',
  audioSrc: asset('audio/wedding-ambience.wav'),
} as const

export const events: WeddingEvent[] = [
  {
    id: 'mehndi',
    name: 'Mehndi',
    subtitle: 'A joyful evening of colour, music, and celebration',
    theme: 'mehndi',
    dateISO: '2027-01-22',
    dayLabel: 'Friday',
    dateLabel: '22 January 2027',
    startTime: '6:00 PM',
    endTime: '10:00 PM',
    venueName: 'Naulakha Marriage Hall and Garden',
    addressLines: ['H8QR+GVW, Makhan Pura Chah Miran', 'Lahore, Pakistan'],
    mapsUrl: 'https://maps.app.goo.gl/qmeXsaQ6mbnEx4Uh8',
    downloadFileName: 'Zeeshan-Mehndi-Invitation.png',
    calendarStart: '20270122T180000',
    calendarEnd: '20270122T220000',
  },
  {
    id: 'barat',
    name: 'Barat',
    subtitle: 'The wedding celebration',
    theme: 'barat',
    dateISO: '2027-01-23',
    dayLabel: 'Saturday',
    dateLabel: '23 January 2027',
    startTime: '6:00 PM',
    endTime: '10:00 PM',
    venueName: 'Celebration Marquee',
    addressLines: [
      'Roshan Soap, 125 Allama Iqbal Rd',
      'Larex Colony Garhi Shahu, Lahore, 54000, Pakistan',
    ],
    mapsUrl: 'https://maps.app.goo.gl/r9De8RSYXscftM3B9',
    downloadFileName: 'Zeeshan-Barat-Invitation.png',
    calendarStart: '20270123T180000',
    calendarEnd: '20270123T220000',
  },
  {
    id: 'walima',
    name: 'Walima',
    subtitle: 'An elegant reception with family and friends',
    theme: 'walima',
    dateISO: '2027-01-24',
    dayLabel: 'Sunday',
    dateLabel: '24 January 2027',
    startTime: '6:00 PM',
    endTime: '10:00 PM',
    venueName: 'Saleem Palace',
    addressLines: ['HC72+G3H, Tajpura, Phatak', 'Lahore, Pakistan'],
    mapsUrl: 'https://maps.app.goo.gl/S3RFNX8yQXEgL4Qz9',
    downloadFileName: 'Zeeshan-Walima-Invitation.png',
    calendarStart: '20270124T180000',
    calendarEnd: '20270124T220000',
  },
]

export const sehraBandi: SehraBandiEvent = {
  id: 'sehra-bandi',
  parentEventId: 'barat',
  name: 'Sehra Bandi',
  subtitle: 'A special prelude to the Barat',
  dateISO: '2027-01-23',
  dayLabel: 'Saturday',
  dateLabel: '23 January 2027',
  startTime: '5:00 PM',
  venueName: 'Muhammad Ashiq Butt House',
  addressLines: [
    'House 7A, Street Number 44',
    'Bangali Muhallah, Ghaziabad, Lahore',
  ],
  mapsUrl: null,
}

export function getEventById(id: WeddingEvent['id']): WeddingEvent {
  const event = events.find((item) => item.id === id)
  if (!event) {
    throw new Error(`Unknown event: ${id}`)
  }
  return event
}

export function formatAddress(lines: string[]): string {
  return lines.join(', ')
}
