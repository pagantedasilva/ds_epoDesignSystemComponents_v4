//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ExaminerA } from '../../../Icons/ExaminerA';

export default {
  title: 'Drupal/Information/Avatar',
  component: Avatar,
  argTypes: {
    name: { table: { category: 'Content' }, control: { type: 'text' }, defaultValue: 'Florinel Maierean' },
    size: {
      table: { category: 'Content' },
      control: { type: 'text' },
      name: (
        <>
          {'size'} <small style={{ color: '#666' }}>{'(e.g.: 50px)'}</small>
        </>
      ),
    },
    src: {
      table: { category: 'Content' },
      control: { type: 'text' },
      name: (
        <>
          {'src'} <small style={{ color: '#666' }}>{'(image url)'}</small>
        </>
      ),
    },
    children: { table: { disable: true } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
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

export const PlaygroundLite = ({ name = 'Florinel Maierean', ...args }: AvatarProps) => {
  return (
    <div className="p-m d-flex align-items-center">
      <Avatar {...args} name={name}></Avatar>
      <span className="ml-s">{name}</span>
    </div>
  );
};

export const Examiners = ({ name = 'Florinel Maierean', ...args }: AvatarProps) => {
  return (
    <div className="p-m d-inline-flex align-items-center resizable-x border border-info border-dashed rounded">
      <ExaminerA size="large" />
      <span className="ml-s text-ellipsis-2">Really long username</span>
    </div>
  );
};
