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

export const Secondary = ({ ...args }: NavigationItemProps) => {
  const { isExpanded, icon, badge, hasChevron, isActive, children } = args;

  const [css]: any = useStyletron();

  return (
    <NavigationPanel expanded={true} theme="secondary">
    <NavigationItem isExpanded={true} icon="arrow_back" isActive={isActive} theme="secondary">
      Back
    </NavigationItem>
    <NavigationItem
      isExpanded={true}
      icon={icon}
      badge={badge}
      hasChevron={hasChevron}
      isActive={isActive}
    >
      {children}
    </NavigationItem>
      <NavigationItem
        isExpanded={true}
        icon={icon}
        badge={badge}
        hasChevron={hasChevron}
        isActive={isActive}
      >
        {children}
      </NavigationItem>
      <NavigationItem
        isExpanded={true}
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
