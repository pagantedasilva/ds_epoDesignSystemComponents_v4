import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { SplitButton } from '..';

export default {
  title: 'Drupal/Basics/Split-button',
  component: SplitButton,
  argTypes: {
    theme: {
      table: { category: 'Control and layout' },
      options: ['primary', 'secondary', 'tertiary', 'toggle'],
    },
    size: {
      table: { category: 'Control and layout' },
      control: { type: 'select' },
      options: ['mini', 'compact', 'default'],
    },
    labeledBy: {
      table: { category: 'Control and layout' },
      control: { type: 'select' },
      options: ['label', 'icon', 'icon-label'],
    },
    labelFromOptions: {
      table: { category: 'Control and layout' },
    },
    toogleActionButton: {
      table: { category: 'Control and layout' },
    },
    hideSelected: {
      table: { category: 'Control and layout' },
    },
    label: {
      table: { category: 'Control and layout' },
    },
    icon: {
      table: { category: 'Control and layout' },
    },
    disabled: {
      table: { category: 'Control and layout' },
    },
    onItemSelect: { table: { disable: true } },
    onClickActionButton: { table: { disable: true } },
    items: { table: { disable: true } },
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

export const PlaygroundLite = ({
  label,
  items = [
    { id: '001-id', label: 'Send', icon: 'send', tooltip: 'Send via email' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ],
  ...args
}) => {
  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton {...args} label={label} items={items} />
    </div>
  );
};
