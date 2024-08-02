import React, { useState } from 'react';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Panel } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Panel/Stateless',
  component: Panel,
  argTypes: {
    ...argTypes,
  },
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ accordion, ...args }: { accordion: boolean; args: PanelProps }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div
      className="p-m my-0"
      style={{
        maxWidth: '876px',
      }}
    >
      <Panel
        {...args}
        onChange={() => {
          setIsExpanded(!isExpanded);
        }}
        expanded={isExpanded}
      >
        <PlaceholderComponent className="mt-0 mb-0" />
      </Panel>
    </div>
  );
};
