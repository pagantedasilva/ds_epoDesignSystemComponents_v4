export const argTypes = {
  imageUrl: {
    description: 'Image Url',
    table: {
      category: 'Content',
    },
    control: { type: 'text' },
    defaultValue: 'https://picsum.photos/600/300', //'https://placehold.co/600x300/png',
  },
  aspectRatio: {
    description: 'Aspect Ratio of the image',
    table: {
      category: 'Content',
    },
    control: { type: 'text' },
    defaultValue: '16/9',
  },
  maxHeight: {
    description: 'Maximun height of the image',
    table: {
      category: 'Content',
    },
    control: { type: 'text' },
    defaultValue: '300px',
  },
  maxWidth: {
    description: 'Maximun width of the image',
    table: {
      category: 'Content',
    },
    control: { type: 'text' },
    defaultValue: '948px',
  },
  buttons: { table: { disable: true }, hide: true },
  overrides: { table: { disable: false }, hude: true },
};
