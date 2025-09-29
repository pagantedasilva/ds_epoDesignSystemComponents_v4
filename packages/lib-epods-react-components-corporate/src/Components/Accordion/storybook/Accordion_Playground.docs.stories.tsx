import { PlaceholderComponent } from '@epo/epods-react-components/lib/Utilities/utils/Storybook/Customs';
import React from 'react';
import { Accordion, AccordionProps } from '../';
import { Panel } from '../../Panel';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Accordion',
  component: Accordion,
  argTypes: {
    ...argTypes,
  },
};

export const PlaygroundLite = ({ accordion, ...args }: { accordion: boolean; args: AccordionProps }) => {
  return (
    <div
      className="p-m my-0"
      style={{
        maxWidth: '876px',
      }}
    >
      <Accordion
        {...args}
        onChange={({ expanded }: any) => console.log(`Accordion expanded value=${expanded}`)}
        accordion={accordion}
        chevronPlacement="right"
      >
        <Panel className="my-s" title="Accordion Title" headerIcon="devices_other">
          <PlaceholderComponent className="mt-0 mb-0" />
        </Panel>
        <Panel className="my-s" title="Accordion Title" headerIcon="devices_other">
          <PlaceholderComponent className="mt-0 mb-0" />
        </Panel>
        <Panel className="my-s" title="Accordion Title" headerIcon="devices_other">
          <PlaceholderComponent className="mt-0 mb-0" />
        </Panel>
      </Accordion>
    </div>
  );
};
