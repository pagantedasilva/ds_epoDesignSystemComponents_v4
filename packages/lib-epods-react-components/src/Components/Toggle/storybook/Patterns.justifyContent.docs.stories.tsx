import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Toggle as _Toggle } from '..';
import { Toggle } from './ToggleDoc';

export default {
  title: 'Forms/Toggle/Pattern/Justify Labels',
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

export const JustifyLabels = () => {
  const [isChecked, setChecked] = React.useState(false);
  return (
    <div className="p-m w-fitcontent">
      <_Toggle
        checked={isChecked}
        className={'justify-content-between w100 d-flex'}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked)}
        overrides={{
          Toggle: { props: { id: 'toggle-trigger' } },
        }}
      >
        Toggle label
      </_Toggle>
      <_Toggle
        checked={isChecked}
        className={'justify-content-between w100 d-flex'}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked)}
        overrides={{
          Toggle: { props: { id: 'toggle-trigger-2' } },
        }}
      >
        Toggle other label
      </_Toggle>
    </div>
  );
};
