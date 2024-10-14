import { PlaceholderComponent } from '@epo/epods-react-components/lib/Utilities/utils/Storybook/Customs';
import React from 'react';
import { StatefulPanel } from '../StatefulPanel';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Panel/Stateful',
  component: StatefulPanel,
  argTypes: {
    ...argTypes,
  },
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ accordion, ...args }: { accordion: boolean; args: PanelProps }) => {
  return (
    <div
      className="p-m my-0"
      style={{
        maxWidth: '876px',
      }}
    >
      <StatefulPanel {...args} expanded={true}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>
    </div>
  );
};
