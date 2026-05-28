export const coverArgTypes = {
  backgroundImage: {
    description: 'URL of the hero image shown behind (or above) the copy. Use a wide image for best results.',
    table: { category: 'Media' },
    control: { type: 'text' },
  },
  title: {
    description: 'Main heading. Also used for the root `aria-label` and for the image `alt` suffix when set.',
    table: { category: 'Copy' },
    control: { type: 'text' },
  },
  description: {
    description: 'Supporting paragraph under the heading.',
    table: { category: 'Copy' },
    control: { type: 'text' },
  },
  icon: {
    description:
      'Optional Material icon name rendered in the top-right of the image (e.g. `person`, `help`). Leave empty to hide.',
    table: { category: 'Media' },
    control: { type: 'text' },
  },
  actions: {
    description:
      'CTA buttons (`type: "button"`) and footer links (`type: "link"`). Buttons render in overlay and stacked layouts; links render below.',
    table: {
      category: 'Actions',
      type: {
        summary: 'CoverAction[]',
        detail:
          '{ type: "button"; text: string; icon?: string; onClick?: () => void } | { type: "link"; text: string; href: string }',
      },
    },
    control: { type: 'object' },
  },
};
