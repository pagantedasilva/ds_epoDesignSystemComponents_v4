import React from 'react';
import { Accordion } from '..';
import { Panel } from '../../Panel';
import { argsTypes } from './config/argsTypes';

export default {
  title: 'Navigation/Accordion/Demo',
  component: Accordion,
  argTypes: {
    accordion: { table: { category: 'Layout' }, control: { type: 'boolean' } },
  },
  parameters: {
    nonstable: true,
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const Demo = ({ accordion, onChange, ...args }) => {
  return (
    <div style={{ width: '400px', marginLeft: '40px' }}>
      <Accordion
        onChange={({ expanded }) => console.log(`Accordion expanded value=${expanded}`)}
        accordion={accordion}
        {...args}
      >
        <Panel accordionList title="Panel 1">
          Content 1
        </Panel>
        <Panel accordionList title="Panel 2">
          Content 2
        </Panel>
        <Panel accordionList title="Panel 3">
          Content 3
        </Panel>
      </Accordion>
    </div>
  );
};

export const AccordionProps = ({ accordion, onChange, ...args }) => {
  const onExpand = (expanded) => console.log(`Accordion expanded value=${expanded}`);

  return (
    <div style={{ width: '400px', marginLeft: '40px' }}>
      <Accordion
        size="compact"
        rounded="rounded-lg"
        onExpand={onExpand}
        accordion={accordion}
        chevronPlacement="right"
        {...args}
      >
        <Panel accordionList title="Panel 1">
          Content 1
        </Panel>
        <Panel accordionList title="Panel 2" hideVerticalSpacing>
          <Accordion
            size="mini"
            onExpand={onExpand}
            accordion={accordion}
            {...args}
            secondLevel
            chevronPlacement="left"
          >
            <Panel accordionList title="Panel 2.1">
              Content 1
            </Panel>
            <Panel accordionList title="Panel 2.2">
              Content 2
            </Panel>
            <Panel accordionList title="Panel 2.3">
              Content 3
            </Panel>
          </Accordion>
        </Panel>
        <Panel accordionList title="Panel 3">
          Content 3
        </Panel>
      </Accordion>
    </div>
  );
};

export const StickyHeaders = ({ accordion, onChange, ...args }) => {
  const onExpand = (expanded) => console.log(`Accordion expanded value=${expanded}`);

  return (
    <div style={{ width: '400px', marginLeft: '40px' }} className="resizable border border-dashed rounded">
      <Accordion
        size="compact"
        rounded="rounded-lg"
        onExpand={onExpand}
        accordion={accordion}
        chevronPlacement="right"
        {...args}
      >
        <Panel
          title="Panel 1"
          accordionList
          {...{
            'header-props': {
              style: {
                position: 'sticky',
                top: '0',
                background: 'white',
                borderBottom: '1px solid var(--epods--color-border-light)',
                marginBottom: '-1px',
                borderTop: '1px solid var(--epods--color-border-light)',
                marginTop: '-1px',
              },
            },
          }}
        >
          Content 1
        </Panel>
        <Panel
          title="Panel 2"
          accordionList
          {...{
            'header-props': {
              style: {
                position: 'sticky',
                top: '0',
                background: 'white',
                borderBottom: '1px solid var(--epods--color-border-light)',
                marginBottom: '-1px',
                borderTop: '1px solid var(--epods--color-border-light)',
                marginTop: '-1px',
              },
            },
          }}
          hideVerticalSpacing
        >
          <Accordion
            size="mini"
            onExpand={onExpand}
            accordion={accordion}
            {...args}
            secondLevel
            chevronPlacement="left"
          >
            <Panel accordionList title="Panel 2.1">
              Content 1
            </Panel>
            <Panel accordionList title="Panel 2.2">
              Content 2
            </Panel>
            <Panel accordionList title="Panel 2.3">
              Content 3
            </Panel>
          </Accordion>
        </Panel>
        <Panel
          title="Panel 3"
          accordionList
          {...{
            'header-props': {
              style: {
                position: 'sticky',
                top: '0',
                background: 'white',
                borderBottom: '1px solid var(--epods--color-border-light)',
                marginBottom: '-1px',
                borderTop: '1px solid var(--epods--color-border-light)',
                marginTop: '-1px',
              },
            },
          }}
        >
          Content 3
        </Panel>
      </Accordion>
    </div>
  );
};
