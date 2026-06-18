import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Toggle } from './ToggleDoc';

export default {
  title: 'Forms/Toggle',
  component: Toggle,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (args) => {
  const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(false);
  const [isChecked, setChecked] = React.useState(false);

  return (
    <div className="p-m" style={{ width: '500px' }}>
      <Toggle
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={!isChecked}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChecked(!e.target.checked)}
      >
        Toggle label
      </Toggle>
      <Toggle
        {...args}
        className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
        checked={isCheckedLargeLabel}
        innerLabels={args.innerLabels && ['On', 'Off']}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCheckedLargeLabel(e.target.checked)}
      >
        Long toggle label used as an example
      </Toggle>
    </div>
  );
};
