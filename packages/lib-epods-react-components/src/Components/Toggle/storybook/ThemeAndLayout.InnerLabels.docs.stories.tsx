/* eslint-disable react/jsx-pascal-case */
import React from 'react';
import { Toggle as _Toggle } from '..';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { IPropTypes, Toggle } from './ToggleDoc';

export default {
  title: 'Forms/Toggle/Theme and layout/Inner Labels',
  component: Toggle,
  argTypes: {
    checked: { table: { category: 'Status' } },
    disabled: { table: { category: 'Status' } },
    error: { table: { category: 'Status' } },
    children: { table: { category: 'Content' } },
    labelPlacement: { table: { category: 'Content' } },
    autoFocus: { table: { category: 'Control' } },
    required: { table: { category: 'Control' } },
    onBlur: { table: { category: 'Events' } },
    onChange: { table: { category: 'Events' } },
    onFocus: { table: { category: 'Events' } },
    onMouseDown: { table: { category: 'Events' } },
    onMouseUp: { table: { category: 'Events' } },
    onMouseEnter: { table: { category: 'Events' } },
    onMouseLeave: { table: { category: 'Events' } },
    ...getStorybookBaseTableConfig,
    id: { table: { category: 'Input item properties' } },
    ...getStorybookFormTableConfig,
    inputRef: { table: { category: 'Input item properties' } },
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const InnerLabels = (onChange, checked, args: IPropTypes) => {
  const [isChecked, setChecked] = React.useState(false);
  return (
    <_Toggle
      checked={isChecked}
      onChange={(e: any) => setChecked(e.target.checked)}
      innerLabels={['On', 'Off']}
      overrides={{
        Toggle: { props: { id: 'toggle-trigger' } },
      }}
    >
      Toggle label
    </_Toggle>
  );
};
