import React from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';

export const SecondaryPanel = (args) => {
  const { submenu, handleItemClick, handleBackClick, showBackButton } = args;
  const [css]: any = useStyletron();

  return (
    <>
      <FocusManager direction={ArrowDirection.UpDown} enableLooping={true}>
          <NavigationItem icon="arrow_back" isExpanded theme="secondary" handleClick={handleBackClick} style={{display:showBackButton ? 'flex' : 'none'}}>
            Back
          </NavigationItem>

        {submenu.map((item, index) => (
          <NavigationItem
            key={index}
            isExpanded={true}
            icon={item.icon}
            badge={item.badge}
            hasChevron={Array.isArray(item.children) && item.children.length > 0}
            handleClick={() => handleItemClick(item)}
            item={item}
          >
            {item.label}
          </NavigationItem>
        ))}
      </FocusManager>
    </>
  );
};
