import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { LayerTooltip } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Button } from '../../Button';
import { Paragraph } from '../../Typography';
export default {
  title: 'Drupal/Overlays/LayerTooltip',
  component: LayerTooltip,
  argTypes: {
    size: { options: ['mini', 'compact', 'default', 'large'] },
    mouseTooltipLifetime: { type: 'number', defaultValue: '5000' },
    mouseTooltipDelay: { type: 'number', defaultValue: '400' },
    triggerType: {
      defaultValue: 'hover',
      options: ['hover', 'click'],
      control: { type: 'select', options: ['hover', 'click'] },
    },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
        code: ``,
      },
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

export const PlaygroundLite = (args: any) => {
  return (
    <div style={{ margin: '125px auto 125px 500px' }}>
      <LayerTooltip
        {...args}
        content={
          <Paragraph size={args.size} className="m-0 text-inverted">
            Tether component provides a behavior where its content positioned relatively to a provided anchor element.
          </Paragraph>
        }
      >
        <Button ellipsis onClick={() => alert('Button event')}>
          Hover me
        </Button>
      </LayerTooltip>
    </div>
  );
};
