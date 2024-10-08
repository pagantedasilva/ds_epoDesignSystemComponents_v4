import React from 'react';
import { Toggle } from '../index';
import { ToggleProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Switch',
  component: Toggle,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: ToggleProps) => {
  const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(false);
  const [isChecked, setChecked] = React.useState(false);

  return (
    <div className="p-m" style={{ width: '300px' }}>
      <Toggle
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={isCheckedLargeLabel}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: any) => setCheckedLargeLabel(e.target.checked)}
      >
        Toggle with large label
      </Toggle>
      <Toggle
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={!isChecked}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: any) => setChecked(!e.target.checked)}
      >
        Toggle label
      </Toggle>
    </div>
  );
};
