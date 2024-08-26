//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ExternalPanel, ExternalPanelProps } from '../index';
import { Button } from '../../Button';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Drupal/Information/ExternalPanel',
  component: ExternalPanel,
  argTypes: {
    engine: { table: { disable: true } },
    title: { table: { disable: true } },
    expanded: { table: { category: 'Control' }, control: { type: 'boolean' } },
    children: { table: { disable: true } },
    cover: { table: { category: 'Control' }, control: { type: 'boolean' } },
    layout: {
      table: { category: 'Control' },
      control: { type: 'select', options: ['relative', 'fit-content', 'default', '600px'] },
      options: ['relative', 'fit-content', 'default', '600px'],
    }, //'relative' | 'fit-content' | string
    action: { table: { disable: true } },
    onAction: { table: { disable: true } },
    multiple: { table: { disable: true } },
    id: { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ expanded, ...args }: ExternalPanelProps) => {
  const [_expanded, setExpanded] = React.useState(expanded);

  const handleClick = (_e: any) => {
    setExpanded(!_expanded);
  };

  return (
    <div style={{ height: _expanded && !args.cover ? '300px' : '220px' }}>
      <Button onClick={(e: any) => handleClick(e)} aria-controls="panel-example-id">
        Trigger element
      </Button>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua.
      </p>
      <div style={{ width: '400px', position: 'relative' }}>
        <ExternalPanel expanded={_expanded} id="panel-example-id" {...args}>
          <PlaceholderComponent />
        </ExternalPanel>
      </div>
      <p>
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
        aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>
  );
};
