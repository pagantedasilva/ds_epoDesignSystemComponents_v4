import React from 'react';

export const argTypes = {
  height: {
    description: 'Defines the height of the skeleton component',
    table: { category: 'Layout' },
    type: 'string',
    name: (
      <>
        {'height'} <small style={{ color: '#666' }}>{'(e.g.: 100px)'}</small>
      </>
    ),
  },
  width: {
    description: 'Defines the width of the skeleton component',
    table: { category: 'Layout' },
    type: 'string',
    name: (
      <>
        {'width'} <small style={{ color: '#666' }}>{'(e.g.: 200px)'}</small>
      </>
    ),
  },
  rows: {
    description: 'Number of sub-elements in the skeleton component',
    table: { category: 'Layout' },
    type: 'number',
    control: { type: 'number', min: 0 },
  },
  rowHeight: {
    description: 'Defines the height of a row',
    table: { category: 'Layout' },
    type: 'string',
    name: (
      <>
        {'rowHeight'} <small style={{ color: '#666' }}>{'(e.g.: 20px)'}</small>
      </>
    ),
  },
  borderRadius: {
    description: 'Defines the border radius of the skeleton component',
    table: { category: 'Layout' },
    type: 'string',
    name: (
      <>
        {'borderRadius'} <small style={{ color: '#666' }}>{'(e.g.: 4px)'}</small>
      </>
    ),
  },
  animation: {
    description: 'If true, the skeleton is animated',
    table: { category: 'Behaviour' },
    type: 'boolean',
  },
  overrides: { table: { disable: true } },
  story: { table: { disable: true, category: 'Root item properties' } },
  id: { table: { disable: true, category: 'Root item properties' } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  mode: { table: { disable: true } },
  key: { table: { disable: true } },
  className: { table: { disable: true } },
};
