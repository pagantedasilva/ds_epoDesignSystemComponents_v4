import React from 'react';
import { ProgressBar, IPropTypes } from './ProgressBarDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/ProgressBar',
  component: ProgressBar,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ successValue = 100, size = 'large', showLabel = true, ...args }: IPropTypes) => {
  const [value, setValue] = React.useState<number>(0);
  setTimeout(() => {
    setValue(value >= successValue ? 0 : value + 5);
  }, 1000);
  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
      }}
    >
      <ProgressBar
        {...args}
        ariaLabel="Progressbar for Storybook"
        size={size}
        showLabel={showLabel}
        successValue={successValue}
        value={value}
        getProgressLabel={(currentValue: any, successValue: any) => {
          return (
            <>
              {currentValue} Mb out of {successValue} Mb downloaded
            </>
          );
        }}
      />
    </div>
  );
};
