// Case studies — drives the Work banners on the home page and /work/[slug].
// Copy below is placeholder until the client confirms it.

export interface Project {
  slug: string
  client: string
  /** One line about the project, shown on the banner. */
  headline: string
  /** Short meta lines under the title on the case study page. */
  meta: string[]
  /** Brief at the top of the case study page, one string per paragraph. */
  brief: string[]
  banner: {
    src: string
    /** CSS object-position — where to crop the portrait source for a wide banner. */
    position: string
  }
  images: string[]
}

const dir = (folder: string, files: string[]) => files.map((f) => `/media/projects/${folder}/${f}`)

export const PROJECTS: Project[] = [
  {
    slug: 'hoka',
    client: 'HOKA',
    headline: 'Race-day energy at the Clifton Pro Circuit.',
    meta: ['Event Coverage', 'Photography'],
    brief: [
      'Trackside coverage of HOKA’s Clifton Pro Circuit — capturing the speed, the finish-line moments and the community that showed up to run.',
    ],
    banner: { src: '/media/projects/hoka/HokaxGoodwood-25.jpg', position: '50% 45%' },
    images: dir('hoka', [
      'HokaxGoodwood-25.jpg',
      'HokaxGoodwood-22.jpg',
      'HokaxGoodwood-34.jpg',
      'HokaxGoodwood-35.jpg',
      'HokaxGoodwood-41.jpg',
      'HokaxGoodwood-46.jpg',
      'HokaxGoodwood-49.jpg',
    ]),
  },
  {
    slug: 'ugg',
    client: 'UGG',
    headline: 'Kicking off a new season with UGG.',
    meta: ['Brand Activation', 'Event Photography'],
    brief: [
      'An in-person launch for UGG’s new season — product in hand, food on the table and a room full of people getting to know the collection.',
    ],
    banner: { src: '/media/projects/ugg/UGGSeasonEdits-19.jpg', position: '50% 40%' },
    images: dir('ugg', [
      'UGGSeasonEdits-19.jpg',
      'UGGSeasonEdits-5.jpg',
      'UGGSeasonEdits-10.jpg',
      'UGGSeasonEdits-11.jpg',
      'UGGSeasonEdits-30.jpg',
      'UGGSeasonEdits-34.jpg',
      'UGGSeasonEdits-36.jpg',
    ]),
  },
  {
    slug: 'steam-whistle',
    client: 'Steam Whistle',
    headline: 'Cold ones and summer sun with Steam Whistle.',
    meta: ['Brand Activation', 'Event Photography'],
    brief: [
      'An outdoor summer activation for Steam Whistle, shot on the day — the cold ones, the crowd and the moments in between.',
    ],
    banner: { src: '/media/projects/steamwhistle/SWxTrinity-7-31.jpg', position: '50% 45%' },
    images: dir('steamwhistle', [
      'SWxTrinity-7-31.jpg',
      'SWxTrinity-7-7.jpg',
      'SWxTrinity-7-24.jpg',
    ]),
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
