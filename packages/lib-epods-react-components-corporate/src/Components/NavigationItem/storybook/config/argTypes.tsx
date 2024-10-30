// theme: primary, secondary (para el back)
// quitar isBack (se hace lo mismo con secondary y customizando label e icono()

export const argTypes = {
  isExpanded: {
    description: 'Is expanded',
    table: {
      category: 'Content',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: true,
      },
    },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  children: {
    table: { category: 'Content' },
    description: 'Text of the item',
    control: { type: 'text' },
    defaultValue: 'Item 1',
  },
  icon: {
    table: { category: 'Content' },
    description: 'Icon of the item',
    control: { type: 'text' },
    defaultValue: 'mode_edit',
  },
  badge: {
    table: { category: 'Content' },
    description: 'Content of the badge',
    control: { type: 'text' },
    defaultValue: '',
  },
  hasChevron: {
    description: 'Has subsections',
    table: {
      category: 'Content',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  isActive: {
    description: 'Is the active navigation item',
    table: {
      category: 'Content',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  story: { table: { disable: true }, hide: true },
};
