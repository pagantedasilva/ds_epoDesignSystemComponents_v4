import React, { useRef } from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import ReactFocusLock from 'react-focus-lock';
import { useSimpleFocusManager } from '../../../../lib-epods-react-components/src/Lib/SimpleFocusManager';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';

export const SecondaryPanel = (args) => {
  const { submenu, handleItemClick, handleBackClick, showBackButton } = args;
  const [css]: any = useStyletron();
	const { handleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({ xaxisarrows: false });

  React.useEffect(() => {
    if (submenu.length > 0) {
      focusFirst()
    }
  }, [submenu])

  return (
    <>
    <div ref={parentRef}>
         {showBackButton &&  <NavigationItem icon="arrow_back" isExpanded theme="secondary" handleClick={handleBackClick} style={{display:showBackButton ? 'flex' : 'none'}}>
            Back
          </NavigationItem>}

        {submenu.map((item, index) => {
          return  (
          <NavigationItem
            key={index}
            isExpanded={true}
            icon={item.icon}
            badge={item.badge}
            hasChevron={Array.isArray(item.children) && item.children.length > 0}
            handleClick={() => handleItemClick(item)}
            onKeyDown={(e) => {
              handleKeyDown(e, index, submenu.length);
            }}
            data-kb-key={index}
            item={item}
          >
            {item.label}
          </NavigationItem>
        )})}
      </div>
    </>
  );
};
