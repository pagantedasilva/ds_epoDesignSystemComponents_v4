import React, { useRef } from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import { LinkedListItemType } from './types';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import { mainWrapperInPrimaryPanel } from './styles';

interface PrimaryPanelProps {
  isExpanded: boolean;
  navigationTree: LinkedListItemType[];
  handleItemClick: (item: LinkedListItemType) => void;
}

export const PrimaryPanel = (args: PrimaryPanelProps) => {
  const { isExpanded, navigationTree, handleItemClick } = args;
  const [css]: any = useStyletron();
  const itemRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const { handleKeyDown: baseHandleKeyDown, parentRef } = useSimpleFocusManager({
    xaxisarrows: false,
    onEnter: (index) => {
      handleItemClick(navigationTree[index]);
    },
  });

  const handleKeyDown = (e: React.KeyboardEvent, index: number, length: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleItemClick(navigationTree[index]);
    } else {
      baseHandleKeyDown(e, index, length);
    }
    if (e.key === 'Home') {
      e.preventDefault();
      const firstElement = parentRef.current.querySelector('[data-kb-key="0"]') as HTMLElement;
      if (firstElement) {
        firstElement.focus();
      }
    } else if (e.key === 'End') {
      e.preventDefault();
      const lastElement = parentRef.current.querySelector(
        `[data-kb-key="${navigationTree.length - 1}"]`
      ) as HTMLElement;
      if (lastElement) {
        lastElement.focus();
      }
    } else {
      baseHandleKeyDown(e, index, length);
    }
  };

  return (
    <div className={`d-flex flex-column ${css({ gap: 'var(--epods--space-inset-xs2)' })}`} ref={parentRef}>
      {navigationTree.map((item, index) => (
        <NavigationItem
          isCard={false}
          key={item.id}
          ref={(el) => (itemRefs.current[item.id] = el)}
          isExpanded={isExpanded}
          icon={item.icon}
          badge={item.badge}
          hasChevron={Array.isArray(item.children) && item.children.length > 0}
          isActive={item.isActive}
          theme="primary"
          handleClick={() => {
            handleItemClick(item);
            itemRefs.current[item.id]?.focus();
          }}
          onKeyDown={(e) => {
            handleKeyDown(e, index, navigationTree.length);
          }}
          data-kb-key={index}
          tabIndex={0}
          aria-expanded={item.isActive && Array.isArray(item.children) && item.children.length > 0}
          item={item}
        >
          {item.label}
        </NavigationItem>
      ))}
    </div>
  );
};
