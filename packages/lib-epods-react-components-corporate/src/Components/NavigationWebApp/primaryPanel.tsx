import React from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';

export const PrimaryPanel = (args) => {
    const { isExpanded, navigationTree, handleItemClick } = args;
    const [css]: any = useStyletron();

    return (
      <>
        {navigationTree.map((item, index) => (
          <NavigationItem
            key={index}
            isExpanded={isExpanded}
            icon={item.icon}
            badge={item.badge}
            hasChevron={Array.isArray(item.children) && item.children.length > 0}
            isActive={item.isActive}
            theme="primary"
            handleClick={() => handleItemClick(item)}
            item={item}
          >
            {item.label}
          </NavigationItem>
        ))}
      </>
    );
};
