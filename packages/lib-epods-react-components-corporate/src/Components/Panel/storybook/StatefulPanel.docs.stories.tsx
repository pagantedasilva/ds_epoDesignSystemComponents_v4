import React from 'react';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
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
      <StatefulPanel {...args}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </StatefulPanel>
    </div>
  );
};
