import React from 'react';
import { ProgressBar, IPropTypes } from './ProgressBarDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
  title: 'Drupal/Information/Progress-bar',
  component: ProgressBar,
  argTypes: {
    value: { table: { disable: true } },
    successValue: { table: { category: 'Progress control' }, defaultValue: 100 },
    steps: { table: { category: 'Progress control' } },
    infinite: { table: { category: 'Theming and layout' } },
    size: { table: { category: 'Theming and layout' }, options: ['small', 'large'], defaultValue: 'large' },
    barcolor: { table: { category: 'Theming and layout' }, control: { type: 'color' } },
    showLabel: { table: { category: 'Content' }, defaultValue: true },
    getProgressLabel: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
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
