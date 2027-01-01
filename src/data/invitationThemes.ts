import { asset } from '../lib/asset'
export type ArtworkTheme = 'mehndi' | 'barat' | 'walima'

export interface InvitationArtworkTheme {
  paper: string
  paperEdge: string
  ink: string
  accent: string
  script: string
  plaque: string
  gold: string
  title: string
  coupleSrc: string
  cornerFloralSrc: string
}

export const invitationArtworkThemes: Record<ArtworkTheme, InvitationArtworkTheme> = {
  mehndi: {
    paper: '#fdf6e3',
    paperEdge: '#f3e2b6',
    ink: '#17341f',
    accent: '#2f6b3a',
    script: '#1f5a30',
    plaque: '#173a22',
    gold: '#b0893e',
    title: 'Mehndi',
    coupleSrc: asset('illustrations/couple-mehndi-front.png'),
    cornerFloralSrc: asset('illustrations/florals-mehndi-corner.png'),
  },
  barat: {
    paper: '#fdf1e9',
    paperEdge: '#f3d9cc',
    ink: '#2e1216',
    accent: '#8b1e2d',
    script: '#8b1e2d',
    plaque: '#4d0f18',
    gold: '#b0893e',
    title: 'Barat',
    coupleSrc: asset('illustrations/couple-barat-front.png'),
    cornerFloralSrc: asset('illustrations/florals-barat-corner.png'),
  },
  walima: {
    paper: '#fcf0e5',
    paperEdge: '#f3ddca',
    ink: '#231a17',
    accent: '#8a641f',
    script: '#9a6f1e',
    plaque: '#261c19',
    gold: '#b0893e',
    title: 'Walima',
    coupleSrc: asset('illustrations/couple-walima-front.png'),
    cornerFloralSrc: asset('illustrations/florals-walima-corner.png'),
  },
}
