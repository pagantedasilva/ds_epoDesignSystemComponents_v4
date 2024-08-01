import React, { useEffect, useRef } from 'react';
import { ProgressBar, IPropTypes } from './ProgressBarDoc';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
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
  const timeoutId = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setValue(0);
  }, [successValue]);

  useEffect(() => {
    timeoutId.current = setTimeout(() => {
      setValue(value >= successValue ? 0 : value + 5);
    }, 1000);

    return () => timeoutId && clearTimeout(timeoutId.current);
  }, [value]);

  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
      }}
    >
      <ProgressBar
        {...args}
        aria-label="Progressbar for Storybook"
        size={size}
        showLabel={showLabel}
        successValue={successValue}
        value={value}
        getProgressLabel={(currentValue: number, successValue: number) => {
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
