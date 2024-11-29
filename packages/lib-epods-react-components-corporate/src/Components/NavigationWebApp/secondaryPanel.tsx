import React from 'react';
import { useStyletron } from '../../Themes';
import { NavigationItem } from '../NavigationItem/index';
import ReactFocusLock from 'react-focus-lock';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';

export const SecondaryPanel = (args) => {
  const { submenu, handleItemClick, handleBackClick, showBackButton } = args;
  const [css]: any = useStyletron();

  const navigableItems = showBackButton ? ['back', ...submenu] : submenu;

  const {
    handleKeyDown: baseHandleKeyDown,
    parentRef,
    focusFirst,
  } = useSimpleFocusManager({
    // xaxisarrows: false,
    onEnter: (index) => {
      const actualIndex = showBackButton ? index - 1 : index;
      if (index === 0 && showBackButton) {
        handleBackClick();
      } else {
        handleItemClick(submenu[actualIndex]);
      }
    },
  });

  const handleKeyDown = (e: React.KeyboardEvent, index: number, length: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleItemClick(submenu[showBackButton ? index - 1 : index]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleBackClick();
    } else if (e.key === 'Home') {
      e.preventDefault();
      const firstElement = parentRef.current.querySelector('[data-kb-key="0"]') as HTMLElement;
      if (firstElement) {
        firstElement.focus();
      }
    } else if (e.key === 'End') {
      e.preventDefault();
      const lastElement = parentRef.current.querySelector(
        `[data-kb-key="${showBackButton ? submenu.length : submenu.length - 1}"]`
      ) as HTMLElement;
      if (lastElement) {
        lastElement.focus();
      }
    } else {
      baseHandleKeyDown(e, index, length);
    }
  };

  React.useEffect(() => {
    if (navigableItems.length > 0) {
      focusFirst();
    }
  }, [navigableItems]);

  // const { handleKeyDown: baseHandleKeyDown, parentRef, focusFirst } = useSimpleFocusManager({
  //   xaxisarrows: false,
  //   onEnter: (index) => {
  //     const actualIndex = showBackButton ? index - 1 : index;
  //     if (index === 0 && showBackButton) {
  //       handleBackClick();
  //     } else {
  //       handleItemClick(submenu[actualIndex]);
  //     }
  //   },
  // });

  // const handleKeyDown = (e: React.KeyboardEvent, index: number, length: number) => {
  //   if (e.key === 'ArrowRight') {
  //     console.log('AQUI 1');
  //     e.preventDefault();
  //     handleItemClick(submenu[index]);
  //   } else {
  //     console.log('AQUI 2');
  //     baseHandleKeyDown(e, index, length);
  //   }
  // };

  return (
    <div className={`d-flex flex-column ${css({ gap: 'var(--epods--space-inset-xs2)' })}`} ref={parentRef}>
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
          key={item.label.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}
          isExpanded={true}
          icon={item.icon}
          badge={item.badge}
          hasChevron={Array.isArray(item.children) && item.children.length > 0}
          handleClick={() => handleItemClick(item)}
          onKeyDown={(e) => {
            // handleKeyDown(e, index, navigableItems.length);
            handleKeyDown(e, showBackButton ? index + 1 : index, navigableItems.length);
          }}
          // data-kb-key={index}
          data-kb-key={showBackButton ? index + 1 : index}
          item={item}
        >
          {item.label}
        </NavigationItem>
      ))}
    </div>
  );
};
