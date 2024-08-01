import React from 'react';
import { ProgressBar, IPropTypes } from './ProgressBarDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { argTypes } from './config/argTypes';

export default {
  title: 'Drupal/Information/Progress-bar',
  component: ProgressBar,
  argTypes: argTypes,
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (props: IPropTypes) => {
  const { successValue = 100, size = 'large', showLabel = true, ...args } = props;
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
