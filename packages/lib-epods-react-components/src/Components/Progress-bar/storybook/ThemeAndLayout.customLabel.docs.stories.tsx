import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { ProgressBar, IPropTypes } from './ProgressBarDoc';

export default {
  title: 'Information/ProgressBar/Theme and layout/Custom Label',
  component: ProgressBar,
  argTypes: {
    value: { table: { category: 'Progress control' } },
    successValue: { table: { category: 'Progress control' } },
    steps: { table: { category: 'Progress control' } },
    infinite: { table: { category: 'Theming and layout' } },
    size: { table: { category: 'Theming and layout' } },
    barcolor: { table: { category: 'Theming and layout' } },
    showLabel: { table: { category: 'Content' } },
    getProgressLabel: { table: { category: 'Content' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const CustomLabel = ({ ...args }: IPropTypes) => {
  const getProgressLabel = (currentValue: number, successValue: number) => {
    return (
      <div className="d-flex justify-content-between">
        <div>
          {' '}
          {currentValue} Mb out of {successValue} Mb downloaded{' '}
        </div>
        <div> {(currentValue * 100) / successValue}% </div>
      </div>
    );
  };
  return (
    <ProgressBar
      {...args}
      value={20}
      aria-label="Download status"
      size="small"
      showLabel
      getProgressLabel={getProgressLabel}
      aria-valuetext="20%, 20MB of 100MB downloaded, 2 minutes remaining"
    />
  );
};
