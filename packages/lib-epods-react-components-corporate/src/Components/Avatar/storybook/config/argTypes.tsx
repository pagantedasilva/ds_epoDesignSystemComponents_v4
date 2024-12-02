import React from 'react';

export const argTypes = {
  name: {
    description: 'Name of the component',
    name: (
      <>
        <h5 className="m-0 mb-xs">name</h5>
      </>
    ),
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
    defaultValue: 'Florinel Maierean',
  },
  src: {
    description: 'Image of the avatar',
    name: (
      <>
        <h5 className="m-0 mb-xs">
          src<small style={{ color: '#666' }}>{'(image url)'}</small>
        </h5>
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
    defaultValue: undefined,
    name: <h5 className="m-0 mb-xs">size</h5>,
    table: {
      category: 'Theme',
      disable: false,
      type: {
       // summary: 'mini | compact | default | large | x-large',
        summary: 'compact | default | large',
      },
      control: { type: 'select', options: ['small', 'normal', 'large'] },
      defaultValue: {
        summary: 'default',
      },
    },
    control: { type: 'text' },
  },
 /*  shape: {
    description: 'Defines the shape variant of the component',
    name: <h5 className="m-0 mb-xs">shape</h5>,
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'square | circle',
      },
      defaultValue: {
        summary: 'circle',
      },
    },
    control: { type: 'select', options: ['square', 'circle'] },
    defaultValue: 'circle',
  }, */
  // -----------------------------------
  id: { table: { disable: true } },
  key: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  // name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
};
