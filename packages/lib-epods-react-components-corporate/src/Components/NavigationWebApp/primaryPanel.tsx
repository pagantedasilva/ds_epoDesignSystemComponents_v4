import React from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';

export const PrimaryPanel = (args) => {
    const { isExpanded, navigationTree, handleItemClick } = args;
    const [css]: any = useStyletron();

    return (
      <>
        <FocusManager direction={ArrowDirection.UpDown} enableLooping={true}>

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
        </FocusManager >

      </>
    );
};
