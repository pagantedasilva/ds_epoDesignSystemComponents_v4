export const argTypes = {
  cards: {
    description: 'Array of carousel items to display. Each item must include an id, label, and src render function.',
    control: { type: 'object' },
    table: {
      type: {
        summary: 'CarouselCard[]',
        detail: 'Array<{ id: number; label: string; src: () => React.ReactNode }>',
      },
      defaultValue: { summary: '[]' },
      category: 'Content',
    },
  },
  autoplayInterval: {
    description: 'Time in milliseconds between automatic slide transitions. Set to 0 to disable autoplay entirely.',
    control: {
      type: 'number',
      min: 0,
      max: 10000,
      step: 500,
    },
    table: {
      type: { summary: 'number' },
      defaultValue: { summary: '5000' },
      category: 'Behaviour',
    },
  },
  animationDuration: {
    description: 'Cross-fade duration in seconds.',
    control: {
      type: 'number',
      min: 0.1,
      max: 6,
      step: 0.1,
    },
    table: {
      type: { summary: 'number' },
      defaultValue: { summary: 3 },
      category: 'Behaviour',
    },
  },
  type: {
    description: 'Theme variant of the component.',
    control: {
      type: 'radio',
      options: ['default', 'inverted'],
    },
    table: {
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: 'inverted',
      },
      category: 'Theme and Appearance',
    },
  },
};
