export const siteConfig = {
  name: 'Lumina Tale',
  title: 'Lumina Tale — Нейро-анимация Pixar-стиля',
  description:
    'Мультфильмы и ИИ-видео в стиле Pixar/Disney. Reels от 3 500 ₽, пак 30 — 94 500 ₽. Липсинк, команда под ключ.',
  url: 'https://luminatale.studio',
  locale: 'ru_RU',
  telegram: 'your_username',
  email: 'hello@luminatale.studio',
  social: {
    telegram: 'https://t.me/your_username',
    instagram: '',
    youtube: '',
  },
  showreel: {
    type: 'local' as const,
    src: '/videos/showreel.mp4',
    poster: '/videos/showreel-poster.jpg',
    youtubeId: '',
  },
  portfolio: [
    {
      title: 'Звёзный друг',
      type: 'local' as const,
      src: '/videos/01-zvezdniy-drug.mp4',
      poster: '/videos/01-zvezdniy-drug-poster.jpg',
      youtubeId: '',
    },
    {
      title: 'Волшебный сад',
      type: 'local' as const,
      src: '/videos/02-volshebnyy-sad.mp4',
      poster: '',
      youtubeId: '',
    },
    {
      title: 'Город огней',
      type: 'local' as const,
      src: '/videos/03-gorod-ogney.mp4',
      poster: '',
      youtubeId: '',
    },
    {
      title: 'Летний дождь',
      type: 'local' as const,
      src: '/videos/04-letniy-dozhd.mp4',
      poster: '',
      youtubeId: '',
    },
    {
      title: 'Хрустальные сны',
      type: 'local' as const,
      src: '/videos/05-hrustalnye-sny.mp4',
      poster: '',
      youtubeId: '',
    },
    {
      title: 'Астронавт',
      type: 'local' as const,
      src: '/videos/06-kosmonavt.mp4',
      poster: '',
      youtubeId: '',
    },
  ],
};

export type SiteConfig = typeof siteConfig;
export type PortfolioItem = SiteConfig['portfolio'][number];
