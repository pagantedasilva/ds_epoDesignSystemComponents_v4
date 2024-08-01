import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Skeleton, IPropTypes } from './SkeletonDoc';

export default {
  title: 'Information/Skeleton/Behaviours/Animations',
  component: Skeleton,
  argTypes: {
    height: { table: { category: 'Layout' } },
    width: { table: { category: 'Layout' } },
    rows: { table: { category: 'Layout' } },
    rowHeight: { table: { category: 'Layout' } },
    borderRadius: { table: { category: 'Layout' } },
    animation: { table: { category: 'Behaviour' } },
    overrides: { table: { disable: true } },
    id: { table: { disable: true, category: 'Root item properties' } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    mode: { table: { disable: true } },
    key: { table: { disable: true } },
    className: { table: { disable: true } },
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

export const Animations = (args: IPropTypes) => {
  return <Skeleton {...args} height="100px" width="100px" borderRadius="50%" animation />;
};
