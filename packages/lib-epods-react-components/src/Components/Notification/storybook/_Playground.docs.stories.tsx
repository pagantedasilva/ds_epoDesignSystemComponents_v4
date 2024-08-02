import React from 'react';

import { Notification, NotificationProps } from '..';

import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Notification',
  component: Notification,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  text = 'User communication coming from the system or from another user, i.e., inbox message',
  externalLink = { text: 'Take action', action: () => alert('click') },
  link = { text: 'Open page', url: 'javascript:void(0)' },
  ...args
}: NotificationProps) => {
  return (
    <div className="px-m pb-l my-0">
      <Notification {...args} text={text} externalLink={externalLink} link={link} />
    </div>
  );
};
