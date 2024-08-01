import React from 'react';
import { Accordion } from '..';
import { Panel } from '../../Panel';

export default {
  title: 'Experimental/Accordion/Demo',
  component: Accordion,
  argTypes: {
    accordion: { table: { category: 'Layout' }, control: { type: 'boolean' } },
  },
  parameters: {
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the badge definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Demo = ({ accordion, onChange, ...args }: any) => {
  const onExpand = (expanded) => console.log(`Accordion expanded value=${expanded}`);
  return (
    <div style={{ width: '400px', marginLeft: '40px' }}>
      <Accordion
        onChange={({ expanded }: any) => console.log(`Accordion expanded value=${expanded}`)}
        accordion={accordion}
        {...args}
      >
        <Panel title="Panel 1">Content 1</Panel>
        <Panel title="Panel 2">Content 2</Panel>
        <Panel title="Panel 3">Content 3</Panel>
      </Accordion>
    </div>
  );
};

export const AccordionProps = ({ accordion, onChange, ...args }: any) => {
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
        <Panel title="Panel 1">Content 1</Panel>
        <Panel title="Panel 2" hideVerticalSpacing>
          <Accordion
            size="mini"
            onExpand={onExpand}
            accordion={accordion}
            {...args}
            secondLevel
            chevronPlacement="left"
          >
            <Panel title="Panel 2.1">Content 1</Panel>
            <Panel title="Panel 2.2">Content 2</Panel>
            <Panel title="Panel 2.3">Content 3</Panel>
          </Accordion>
        </Panel>
        <Panel title="Panel 3">Content 3</Panel>
      </Accordion>
    </div>
  );
};

/*
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    background: white;
    border-bottom: 1px solid var(--epods--color-border-light);
    margin-bottom: -1px;
    border-top: 1px solid var(--epods--color-border-light);
    margin-top: -1px;
	*/

export const StickyHeaders = ({ accordion, onChange, ...args }: any) => {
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
            <Panel title="Panel 2.1">Content 1</Panel>
            <Panel title="Panel 2.2">Content 2</Panel>
            <Panel title="Panel 2.3">Content 3</Panel>
          </Accordion>
        </Panel>
        <Panel
          title="Panel 3"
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
