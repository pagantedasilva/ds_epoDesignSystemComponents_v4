import React from 'react';
import { NavigationItem } from '../index';
import { NavigationItemProps } from '../types';
import { argTypes } from './config/argTypes';
import { useStyletron } from '../../../Themes';
import { NavigationPanel }from '../../NavigationPanel'

export default {
  title: 'Navigation/NavigationItem',
  component: NavigationItem,
  argTypes: argTypes,
};

export const Primary = ({ ...args }: NavigationItemProps) => {
  const { isExpanded, icon, badge, hasChevron, isActive, children } = args;

  const [css]: any = useStyletron();

  return (
    // <div className={css({ backgroundColor: 'var(--epods--color-corporate-cool-grey-15)' })}>
    <NavigationPanel expanded={isExpanded}>
    <NavigationItem
      isExpanded={isExpanded}
      icon={icon}
      badge={badge}
      hasChevron={hasChevron}
      isActive={isActive}
    >
      {children}
    </NavigationItem>
      <NavigationItem
        isExpanded={isExpanded}
        icon={icon}
        badge={badge}
        hasChevron={hasChevron}
        isActive={isActive}
      >
        {children}
      </NavigationItem>
      <NavigationItem
        isExpanded={isExpanded}
        icon={icon}
        badge={badge}
        hasChevron={hasChevron}
        isActive={isActive}
      >
        {children}
      </NavigationItem>
    </NavigationPanel>
  );
};
