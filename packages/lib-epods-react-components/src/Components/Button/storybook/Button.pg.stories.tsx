import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Drupal/Basics/Button',
  component: Button,
  argTypes: {
    theme: {
      table: { category: 'Theming and layout' },
      options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom'],
    },
    size: { table: { category: 'Theming and layout' }, options: ['mini', 'compact', 'default'] },
    shape: {
      table: { category: 'Theming and layout' },
      options: ['default', 'pill', 'round', 'square', 'first', 'last'],
    },
    buttongroupShape: { table: { disable: true } },
    isSelected: { table: { category: 'Theming and layout' } },
    disabled: { table: { category: 'Theming and layout' } },
    type: { table: { disable: true } },
    ellipsis: { table: { category: 'Theming and layout' }, control: { type: 'boolean' } },
    isLoading: { table: { disable: true, category: 'Theming and layout' } },
    text: { table: { disable: true } },
    children: { table: { disable: true } },
    iconBefore: { table: { category: 'Content' } },
    iconAfter: { table: { category: 'Content' } },
    $as: { table: { disable: true } },
    startEnhancer: { table: { disable: true } },
    endEnhancer: { table: { disable: true } },
    parentTheme: { table: { disable: true } },
    groupPosition: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    href: { table: { disable: true } },
    target: { table: { disable: true } },
    onClick: { table: { disable: true } },
    onFocus: { table: { disable: true } },
    onBlur: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    mode: { table: { disable: true } },
    key: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          {/* <Title />
			<Subtitle />
			<Description /> */}
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
          {/* <Stories /> */}
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ children = 'Button', ...args }: ButtonProps) => (
  <div className="p-m">
    <Button {...args}>{children}</Button>
  </div>
);
