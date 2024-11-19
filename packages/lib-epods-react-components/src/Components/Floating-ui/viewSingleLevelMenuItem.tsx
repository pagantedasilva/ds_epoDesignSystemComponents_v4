import * as React from 'react';
import { SingleLevelMenuItemProps } from './types';
import { singleItemStyles } from './styles';
import { useFloatingTree, useListItem, useMergeRefs } from '@floating-ui/react';
import { MenuContext } from '.';
import { useStyletron } from 'styletron-react';
import { PopoverListItem } from './Components/PopoverListItem';
import { useSimpleFocusManager } from 'src/Lib/SimpleFocusManager';

export const SingleLevelMenuItem = React.forwardRef<
  HTMLButtonElement,
  SingleLevelMenuItemProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ item, icon, label, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const context = React.useContext(MenuContext);
  const { overrides } = context;
  const { singleItemStylesOverrides } = overrides ?? {};
  const listItem = useListItem({ label: item.disabled ? null : label });
  const tree = useFloatingTree();
  const isActive = listItem.index === context.activeIndex;
  const parentRef = React.useRef();

  const getFocusableElements = (referencedItem) => {
    const FOCUSABLE_SELECTORS =
      'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]:not([disabled]))';
    return referencedItem.current.querySelectorAll(FOCUSABLE_SELECTORS);
  };

  const getCurrentFocusedElement = (referencedItem) => {
    const focusableElements: any[] = Array.from(getFocusableElements(referencedItem));
    return {
      focusableElements: focusableElements,
      currentIndex: focusableElements.findIndex((element) => element === document.activeElement),
    };
  };

  const focusNext = () => {
    if (parentRef.current) {
      const { focusableElements, currentIndex } = getCurrentFocusedElement(parentRef);

      if (currentIndex !== -1 && currentIndex < focusableElements.length - 1) {
        focusableElements[currentIndex + 1].focus();
      } else if (currentIndex === -1 && focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }
  };

  const focusPrevious = () => {
    if (parentRef.current) {
      const { focusableElements, currentIndex } = getCurrentFocusedElement(parentRef);

      if (currentIndex > 0) {
        focusableElements[currentIndex - 1].focus();
      } else if (currentIndex === -1 && focusableElements.length > 0) {
        focusableElements[focusableElements.length - 1].focus();
      }
    }
  };
  return (
    <div ref={parentRef as any}>
      <div
        ref={useMergeRefs<HTMLElement>([listItem.ref, forwardedRef])}
        role="menuitem"
        tabIndex={isActive ? 0 : -1}
        aria-disabled={item.disabled}
        onClick={(event: React.MouseEvent<HTMLDivElement>) => {
          if (!item.disabled) {
            props.onClick?.({ event, item } as any);
            tree?.events.emit('click');
          }
        }}
        onKeyDown={(event: React.KeyboardEvent<HTMLElement>) => {
          if (event.code != 'ArrowUp' && event.code != 'ArrowDown') {
            if ((event.target as HTMLElement).tagName === 'INPUT') {
              if (event.code == 'ArrowLeft') {
                event.stopPropagation();
                return;
              } else {
                return;
              }
            }
          }
          event.preventDefault();
          if (event.key === 'Enter' && !item.disabled) {
            props.onClick?.({ event, item } as any);
            tree?.events.emit('click');
          }
          if (event.code == 'ArrowDown') {
            focusNext();
          }
          if (event.code == 'ArrowUp') {
            focusPrevious();
          }
        }}
        onFocus={(event: React.FocusEvent<HTMLElement>) => {
          props.onFocus?.(event as React.FocusEvent<HTMLButtonElement>);
          context.setHasFocusInside(true);
        }}
        // TODO: Check why context props are not working
        // {...context.getItemProps({
        // onClick(event: React.MouseEvent<HTMLDivElement>) {
        //   console.log('onClick');
        //   if (disabled) return;
        //   props.onClick?.({ event, item } as any);
        //   tree?.events.emit('click');
        // },
        // onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        //   if (event.key === 'Enter') {
        //     if (disabled) return;
        //     event.preventDefault();
        //     props.onClick?.({ event, item } as any);
        //     tree?.events.emit('click');
        //   }
        // },
        // onFocus(event: React.FocusEvent<HTMLButtonElement>) {
        //   props.onFocus?.(event);
        //   context.setHasFocusInside(true);
        // },
        // })}
        aria-label={item.label}
        className={css(singleItemStyles(false, singleItemStylesOverrides))}
      >
        {React.cloneElement(<PopoverListItem />, { label, icon, disabled: item.disabled })}
      </div>
    </div>
  );
});
