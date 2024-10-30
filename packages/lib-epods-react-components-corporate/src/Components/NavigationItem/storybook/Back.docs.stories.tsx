import React from 'react';
import { NavigationItem } from '../index';
import { NavigationItemProps } from '../types';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Navigation/NavigationItem',
  component: NavigationItem,
  argTypes: {
    isExpanded: {
      description: 'Is expanded',
      table: {
        category: 'Content',
        type: {
          summary: 'Boolean',
        },
        defaultValue: {
          summary: true,
        },
      },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    children: { table: { disable: true }, hide: true },
    icon: { table: { disable: true }, hide: true, defaultValue: 'arrow_back' },
    badge: { table: { disable: true }, hide: true, defaultValue: '' },
    hasChevron: { table: { disable: true }, hide: true, defaultValue: false },
    isActive: { table: { disable: true }, hide: true, defaultValue: false },
    story: { table: { disable: true }, hide: true },
  },
};

export const Back = ({ ...args }: NavigationItemProps) => {
  const { isExpanded, isActive } = args;

  const [css]: any = useStyletron();

  return (
    <div className={css({ backgroundColor: 'var(--epods--color-corporate-cool-grey-29)' })}>
      <NavigationItem isExpanded={isExpanded} icon="arrow_back" isActive={isActive} theme="secondary">
        Back
      </NavigationItem>
    </div>
  );
};
