import React from 'react';

import { Textarea } from '../../../Textarea';
import { Button } from '../..';
import { Button as BaseButton, ButtonProps } from '../../base';
import { getStorybookBaseTableConfig } from '../../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../../Themes';

export default {
  title: 'Basics/Button',
  component: Button,
  argTypes: {
    theme: {
      table: { category: 'Theming and layout' },
      options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom', 'outline'],
    },
    size: { table: { category: 'Theming and layout' } },
    shape: { table: { category: 'Theming and layout' } },
    isSelected: { table: { category: 'Theming and layout' } },
    disabled: { table: { category: 'Theming and layout' } },
    type: { table: { category: 'Theming and layout' } },
    isLoading: { table: { category: 'Theming and layout' } },
    text: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    iconBefore: { table: { category: 'Content' } },
    iconAfter: { table: { category: 'Content' } },
    startEnhancer: { table: { category: 'Content' } },
    endEnhancer: { table: { category: 'Content' } },
    id: { table: { category: 'Element attributes' } },
    ref: { table: { category: 'Element attributes' } },
    href: { table: { category: 'Element attributes' } },
    target: { table: { category: 'Element attributes' } },
    ...getStorybookBaseTableConfig,
    onClick: { table: { category: 'Events' }, action: 'clicked' },
    onFocus: { table: { category: 'Events' }, action: 'focused' },
    onBlur: { table: { category: 'Events' }, action: 'blured' },
  },
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const BaseComponent = ({ children = 'Button', ...args }: ButtonProps) => {
  return (
    <>
      <BaseButton {...args}>Primary</BaseButton>{' '}
      <BaseButton kind="secondary" {...args}>
        Secondary
      </BaseButton>{' '}
      <BaseButton kind="tertiary" {...args}>
        Tertiary
      </BaseButton>{' '}
    </>
  );
};
