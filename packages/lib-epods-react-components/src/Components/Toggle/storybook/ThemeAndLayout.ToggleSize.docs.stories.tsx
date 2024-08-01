/* eslint-disable react/jsx-pascal-case */
import React from 'react';
import { Toggle as _Toggle } from '..';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Toggle } from './ToggleDoc';

export default {
  title: 'Forms/Toggle/Theme and layout/Toggle Size',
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

export const ToggleSize = () => {
  const ExampleToggle = (props) => {
    const [isChecked, setChecked] = React.useState(false);
    return (
      <_Toggle
        className={'justify-content-between w100 d-flex'}
        checked={isChecked}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChecked(e.target.checked)}
        innerLabels={props.innerLabels}
        overrides={{
          Toggle: { props: { id: 'toggle-trigger' } },
        }}
        toggleSize={props.toggleSize}
      >
        {props.toggleSize}
      </_Toggle>
    );
  };
  return (
    <div className="d-flex">
      <div className="d-flex flex-column mr-xl">
        <ExampleToggle innerLabels={['On', 'Off']} toggleSize={'mini'} />
        <ExampleToggle innerLabels={['On', 'Off']} toggleSize={'compact'} />
        <ExampleToggle innerLabels={['On', 'Off']} toggleSize={'default'} />
        <ExampleToggle innerLabels={['On', 'Off']} toggleSize={'large'} />
      </div>
      <div className="d-flex flex-column">
        <ExampleToggle innerLabels={false} toggleSize={'mini'} />
        <ExampleToggle innerLabels={false} toggleSize={'compact'} />
        <ExampleToggle innerLabels={false} toggleSize={'default'} />
        <ExampleToggle innerLabels={false} toggleSize={'large'} />
      </div>
    </div>
  );
};
