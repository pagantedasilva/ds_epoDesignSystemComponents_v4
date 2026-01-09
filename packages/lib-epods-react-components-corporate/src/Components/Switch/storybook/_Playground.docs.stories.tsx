import React, { useEffect } from 'react';
import { Switch } from '../index';
import { SwitchProps } from '../types';
import { argTypes } from './config/argTypes';
import { FormControl } from '../../';

export default {
  title: 'Forms/Switch',
  component: Switch,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: SwitchProps) => {
  const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(args.checked);

  useEffect(() => {
    setCheckedLargeLabel(args.checked);
  }, [args.checked]);

  return (
    <div className="p-m" style={{ width: '300px' }}>
      <FormControl label="Label" caption="Helper message" error={args.error} disabled={args.disabled}>
        <Switch
          className="d-flex"
          {...args}
          checked={isCheckedLargeLabel}
          onChange={(e: any) => setCheckedLargeLabel(e.target.checked)}
        >
          Toggle with label
        </Switch>
      </FormControl>
    </div>
  );
};
