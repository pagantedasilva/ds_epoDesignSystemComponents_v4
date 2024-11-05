import React from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';

export const SecondaryPanel = (args) => {
  const { submenu, handleItemClick, handleBackClick, showBackButton } = args;
  const [css]: any = useStyletron();

  console.log('SHOWBACK BUTTON', showBackButton);

  return (
    <>
      {showBackButton && (
        <NavigationItem icon="arrow_back" isExpanded theme="secondary" handleClick={handleBackClick}>
          Back
        </NavigationItem>
      )}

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
          {item.label} id: {item.id} parent: {item.parent}
        </NavigationItem>
      ))}
    </>
  );
};
