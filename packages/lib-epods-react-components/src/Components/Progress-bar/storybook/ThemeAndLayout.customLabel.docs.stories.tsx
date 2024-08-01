import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import MemoProgressBar, { ProgressBar, IPropTypes } from './ProgressBarDoc';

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
    id: { table: { category: 'Root item properties' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const CustomLabel = ({ ...args }: IPropTypes) => (
  <ProgressBar
    {...args}
    value={20}
    showLabel
    getProgressLabel={(currentValue: any, successValue: any) => {
      return (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            {' '}
            {currentValue} Mb out of {successValue} Mb downloaded{' '}
          </div>
          <div> {(currentValue * 100) / successValue}% </div>
        </div>
      );
    }}
  />
);
