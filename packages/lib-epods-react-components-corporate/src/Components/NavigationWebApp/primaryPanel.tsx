import React from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { ArrowDirection, FocusManager } from '@epo/epods-react-components/lib/Lib/FocusManager';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';

export const PrimaryPanel = (args) => {
  const { isExpanded, navigationTree, handleItemClick } = args;
  const [css]: any = useStyletron();

	const { handleKeyDown, parentRef } = useSimpleFocusManager({ xaxisarrows: false });

  return (
    <>
      <div ref={parentRef}
      >
        {navigationTree.map((item, index) => (
          <NavigationItem
            key={index}
            isExpanded={isExpanded}
            icon={item.icon}
            badge={item.badge}
            hasChevron={Array.isArray(item.children) && item.children.length > 0}
            isActive={item.isActive}
            theme="primary"
            handleClick={() => {
              handleItemClick(item)
            }}
            onKeyDown={(e) => {
              handleKeyDown(e, index, navigationTree.length);
            }}
            data-kb-key={index}
            item={item}
          >
            {item.label}
          </NavigationItem>
        ))}
      </div>
    </>
  );
};
