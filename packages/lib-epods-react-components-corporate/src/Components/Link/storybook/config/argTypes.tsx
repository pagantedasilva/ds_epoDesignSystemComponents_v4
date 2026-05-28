export const baseArgTypes = {
  children: {
    table: { category: 'Content' },
    description: 'Describes where the user is linked or what the link contains',
    control: { type: 'text' },
    defaultValue: 'Label content',
  },
  href: {
    table: { category: 'Content' },
    description: 'Href direction',
    control: { type: 'text' },
    defaultValue: '#',
  },
  color: {
    control: { type: 'radio' },
    options: ['default', 'inverted'],
    description: 'Color variant of the link',
    defaultValue: 'default',
    table: {
      category: 'Theme and layout',
      type: { summary: 'string' },
      defaultValue: { summary: 'default' },
    },
  },
  size: {
    table: { category: 'Theme and layout', type: { summary: 'String' } },
    description: 'Defines the visual size of the link.',
    control: { type: 'select', options: ['small', 'default'] },
    defaultValue: 'default',
  },
  hasIcon: {
    table: { category: 'Theme and layout', type: { summary: 'before | list | undefined' } },
    control: { type: 'select', options: ['before', 'list', undefined] },
    description: 'Determines if and where the icon is rendered: before the text or in a list-style layout.',
    defaultValue: undefined,
  },
  icon: {
    table: { category: 'Theme and layout', type: { summary: 'ReactNode' } },
    control: { type: 'text' },
    description: 'The icon to display if `hasIcon` is provided. Can be a ligature, SVG, or React node.',
    defaultValue: 'open_in_new',
  },
};

export const invertedArgTypes = {
  ...baseArgTypes,
  color: {
    control: { type: 'radio' },
    options: ['default', 'inverted'],
    description: 'Color variant of the link',
    defaultValue: 'inverted',
    table: {
      category: 'Theme and layout',
      type: { summary: 'string' },
      defaultValue: { summary: 'default' },
    },
  },
};
