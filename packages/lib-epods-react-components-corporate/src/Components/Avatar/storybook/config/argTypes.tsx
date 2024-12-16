import React from 'react';

export const argTypes = {
  name: {
    description: 'Name of the component',
    name: 'name',
    table: {
      category: 'Content',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'text' },
    defaultValue: 'John Marston',
  },
  src: {
    description: 'Image of the avatar',
    name: (
      <>
        src <small style={{ color: '#666' }}>{'(image url)'}</small>
      </>
    ),
    table: {
      category: 'Content',
      type: {
        summary: 'https://picsum.photos/id/433/72',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'text' },
  },

  size: {
    description: 'Defines the size variant of the component',
    name: 'size',
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'small | normal | large',
      },

      defaultValue: {
        summary: 'normal',
      },
    },
    control: { type: 'select', options: ['small', 'normal', 'large'] },
    defaultValue: 'normal',
  },
  icon: {
    description: 'Defines if is shown as an icon',
    name: 'icon',
    table: {
      category: 'Content',
      disable: false,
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

  // -----------------------------------
  id: { table: { disable: true } },
  key: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
};
