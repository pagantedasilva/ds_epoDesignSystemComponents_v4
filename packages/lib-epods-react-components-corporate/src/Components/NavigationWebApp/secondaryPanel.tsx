import React, { useEffect } from 'react';
import { StyleObject, useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { NavigationItemType } from '../NavigationItem/types';

export const SecondaryPanel = (args) => {
    const { submenu, handleItemClick, handleBackClick } = args;
    const [css]: any = useStyletron();
  
    return (
      <>
        <NavigationItem icon="arrow_back" isExpanded theme="secondary" handleClick={handleBackClick}>
          Back
        </NavigationItem>
        {submenu.map((item, index) => {
          return (
            <NavigationItem
              isExpanded={true}
              icon={item.icon}
              badge={item.badge}
              hasChevron={'submenu' in item}
              // isActive={isActive}
              handleClick={handleItemClick}
            >
              {item.label}
            </NavigationItem>
          );
        })}
      </>
    );
  };