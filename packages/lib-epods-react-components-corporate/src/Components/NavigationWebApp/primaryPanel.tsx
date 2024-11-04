import React, { useEffect } from 'react';
import { StyleObject, useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { NavigationItemType } from '../NavigationItem/types';

export const PrimaryPanel = (args) => {
    const { isExpanded, icon, badge, hasChevron, isActive, children, navigationTree, handleItemClick} = args;
    const [selectedItem, setSelectedItem] = React.useState('');
  
    const [css]: any = useStyletron();
  
    return (
      <>
        {navigationTree.map((item, index) => {
          return (
            <NavigationItem
              isExpanded={isExpanded}
              icon={item.icon}
              badge={item.badge}
              hasChevron={'submenu' in item}
              isActive={false}
              theme="primary"
              handleClick={handleItemClick}
              item={item}
            >
              {item.label}
            </NavigationItem>
          );
        })}
      </>
    );
  };