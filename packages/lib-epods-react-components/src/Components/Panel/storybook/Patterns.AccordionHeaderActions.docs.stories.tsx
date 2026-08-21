import React from 'react';

import { Panel } from '..';
import { Accordion } from '../../Accordion';
import { Button } from '../../Button';
import { Paragraph } from '../../Typography';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Information/Panel/Patterns/Accordion with Header Actions',
  component: Panel,

  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

const HeaderAction = ({ label }: { label: string }) => (
  <Button theme="tertiary" size="default" onClick={() => alert(`${label} clicked`)}>
    Action
  </Button>
);

export const AccordionHeaderActions = () => {
  const title = 'Panel title';

  const placeholder = 'Use this area to add text, images or videos.';

  return (
    <div className="p-m my-0" style={{ width: '500px' }}>
      <Paragraph size="compact" className="mb-m">
        Each panel exposes a header <strong>Action</strong> button alongside the expand/collapse toggle. Because the
        panels are wrapped in an <strong>Accordion</strong>, focusing a panel header title and pressing{' '}
        <strong>Arrow Up / Arrow Down</strong> moves focus between the header titles. <strong>Home / End</strong> jump
        to the first / last header, and <strong>Enter / Space</strong> expand or collapse the focused panel. The header
        action stays a separate tab stop and does not trigger expand/collapse.
      </Paragraph>

      <Accordion size="compact">
        <Panel accordionList title={title} headerActions={<HeaderAction label="Action 1" />}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title} headerActions={<HeaderAction label="Action 2" />}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title} headerActions={<HeaderAction label="Action 3" />}>
          {placeholder}
        </Panel>

        <Panel accordionList title={title} headerActions={<HeaderAction label="Action 4" />}>
          {placeholder}
        </Panel>
      </Accordion>
    </div>
  );
};

AccordionHeaderActions.storyName = 'Accordion with Header Actions';
