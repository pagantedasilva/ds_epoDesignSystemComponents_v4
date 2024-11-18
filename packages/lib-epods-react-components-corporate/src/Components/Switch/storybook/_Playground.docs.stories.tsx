import React from 'react';
import { Switch } from '../index';
import { SwitchProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Switch',
  component: Switch,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: SwitchProps) => {
  const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(false);
  const [isChecked, setChecked] = React.useState(false);

  return (
    <div className="p-m" style={{ width: '300px' }}>
      <Switch
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={isCheckedLargeLabel}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: any) => setCheckedLargeLabel(e.target.checked)}
      >
        Toggle with large label
      </Switch>
      <Switch
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={!isChecked}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: any) => setChecked(!e.target.checked)}
      >
        Toggle label
      </Switch>
    </div>
  );
};
