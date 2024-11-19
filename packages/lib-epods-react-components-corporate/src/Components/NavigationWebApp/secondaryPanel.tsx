import React, { useRef } from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import ReactFocusLock from 'react-focus-lock';
import { useSimpleFocusManager } from '../../../../lib-epods-react-components/src/Lib/SimpleFocusManager';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';
import { backButtonStyle } from './styles';

export const SecondaryPanel = (args) => {
  const { 
    submenu, 
    handleItemClick, 
    handleBackClick, 
    showBackButton, 
    // previousActiveItem
   } = args;
  const [css]: any = useStyletron();

  const navigableItems = showBackButton ? ['back', ...submenu] : submenu;
  
  const { handleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({ 
  // const { handleKeyDown: baseHandleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({ 
    xaxisarrows: false,
    onEnter: (index) => {
      const actualIndex = showBackButton ? index - 1 : index;
      if (index === 0 && showBackButton) {
        handleBackClick();
      } else {
        handleItemClick(submenu[actualIndex]);
      }
    }
  });

  React.useEffect(() => {
    if (navigableItems.length > 0) {
      focusFirst()
    }
  }, [navigableItems])

  return (
    <div ref={parentRef} className={showBackButton && css(backButtonStyle())}>
      {showBackButton && (
        <NavigationItem
        isCard={false}
          icon="arrow_back"
          isExpanded
          theme="secondary"
          handleClick={handleBackClick}
          onKeyDown={(e) => {
            handleKeyDown(e, 0, navigableItems.length);
          }}
          data-kb-key={0}
        >
          Back
        </NavigationItem>
      )}
      {submenu.map((item, index) => (
        <NavigationItem
        isCard={false}
          key={index}
          isExpanded={true}
          icon={item.icon}
          badge={item.badge}
          hasChevron={Array.isArray(item.children) && item.children.length > 0}
          handleClick={() => handleItemClick(item)}
          onKeyDown={(e) => {
            handleKeyDown(e, showBackButton ? index + 1 : index, navigableItems.length);
          }}
          data-kb-key={showBackButton ? index + 1 : index}
          item={item}
        >
          {item.label}
        </NavigationItem>
      ))}
    </div>
  );
};