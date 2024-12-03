import React, { useEffect } from 'react';
import { Switch } from '../index';
import { SwitchProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Switch',
  component: Switch,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: SwitchProps) => {
  const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(args.checked);
  const [isCheckedNoLabel, setCheckedNoLabel] = React.useState(args.checked);
  const [isChecked, setChecked] = React.useState(args.checked);

  useEffect(() => {
    setCheckedLargeLabel(args.checked);
    setCheckedNoLabel(args.checked);
    setChecked(args.checked);
  }, [args.checked]);

  return (
    <div className="p-m" style={{ width: '300px' }}>
      <Switch
        className="d-flex"
        {...args}
        checked={isCheckedLargeLabel}
        onChange={(e: any) => setCheckedLargeLabel(e.target.checked)}
      >
        Toggle with large label
      </Switch>
      <Switch className="d-flex" {...args} checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
        Toggle label
      </Switch>
      <Switch {...args} checked={isCheckedNoLabel} onChange={(e: any) => setCheckedNoLabel(e.target.checked)} />
    </div>
  );
};
