import React from 'react';

import { Link, LinkProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
  title: 'Drupal/Navigation/Link',
  component: Link,
  argTypes: {
    disabled: { table: { category: 'Theme and layout' } },
    iconBefore: { table: { category: 'Theme and layout' } },
    iconAfter: { table: { category: 'Theme and layout' }, defaultValue: 'open_in_new' },
    children: { table: { disable: true } },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    as: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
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

export const PlaygroundLite = ({ ...args }: LinkProps) => {
  return (
    <p className="p-m my-0 ">
      Go to{' '}
      <Link href={''} {...args}>
        Patent Workbench (PWB)
      </Link>
    </p>
  );
};
