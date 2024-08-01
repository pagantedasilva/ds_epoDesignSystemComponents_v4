import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { Tooltip, TooltipProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Paragraph } from '../../Typography';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
export default {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ ...args }: TooltipProps) => {
  return (
    <div
      className="py-m my-0 pl-l d-flex"
      style={{ width: 'fit-content', height: '130px', alignItems: 'center', marginLeft: '200px' }}
    >
      <Tooltip
        {...args}
        content={
          <Paragraph size={args.size as any} className="m-0 text-inverted">
            Download invoice
          </Paragraph>
        }
      >
        <span>
          <Button theme="primary">Hover here</Button>
        </span>
      </Tooltip>
    </div>
  );
};
