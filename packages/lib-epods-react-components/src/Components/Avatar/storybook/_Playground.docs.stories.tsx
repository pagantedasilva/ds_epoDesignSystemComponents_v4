//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'Information/Avatar',
  component: Avatar,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({ name = 'Florinel Maierean', ...args }: AvatarProps) => {
  return (
    <div className="p-m d-flex align-items-center">
      <Avatar {...args} name={name}></Avatar>
      <span className="ml-s">{name}</span>
    </div>
  );
};
