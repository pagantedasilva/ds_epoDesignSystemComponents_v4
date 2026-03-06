import * as React from 'react';
import { SingleLevelMenuItemProps, TOnClick, IMenuItemBase, IFloatingCommonProps } from './types';
import { menuItemWrapperStyles, complexItemWrapperStyles } from './styles';
import { useFloatingTree, useListItem, useMergeRefs } from '@floating-ui/react';
import { MenuContext } from './viewMultiLevelMenuItem';
import { RootMenuContext, RecursiveSubMenu } from '.';
import { useStyletron, StyleObject } from 'styletron-react';
import { MenuItem } from './Components/viewMenuElements';

interface MenuItemWrapperProps extends Pick<IFloatingCommonProps, 'floatingOverrides'> {
  item: IMenuItemBase;
  forwardedRef: React.ForwardedRef<HTMLDivElement>;
  originalProps: Omit<SingleLevelMenuItemProps, 'item'> & React.ButtonHTMLAttributes<HTMLDivElement>;
  css: (style: StyleObject) => string;
}

const MenuItemWrapper = ({
  item,
  forwardedRef,
  originalProps: props,
  css,
  floatingOverrides,
}: MenuItemWrapperProps) => {
  const { label, disabled, itemStylesOverrides, closeOnClick = true } = item;
  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const { itemWrapperStyles: globalItemWrapperStyles } = stylesOverrides ?? {};

  const getListItemLabel = () => {
    let newLabel: string | null;

    if (disabled) {
      newLabel = null;
    } else if (typeof label === 'string') {
      newLabel = label;
    } else {
      newLabel = null;
    }

    return newLabel;
  };

  const menu = React.useContext(MenuContext);
  const listItem = useListItem({ label: getListItemLabel() });
  const tree = useFloatingTree();
  const isActive = listItem.index === menu.activeIndex;

  const { itemProps: { mergeOverrides = true, overrides = undefined } = {} } = floatingOverrides ?? {};

  const { onKeyDown, onClick, onFocus, ...restOverrides } = overrides?.({ tree, item, props }) ?? {};

  return (
    <div
      ref={useMergeRefs<HTMLElement>([listItem.ref, forwardedRef])}
      role="menuitem"
      tabIndex={isActive ? 0 : -1}
      aria-disabled={disabled}
      {...menu.getItemProps({
        onClick(event: React.MouseEvent<HTMLDivElement>) {
          if (!disabled) {
            props.onClick?.({ event, item } as TOnClick);
            if (closeOnClick) {
              tree?.events.emit('click');
            }
          }

          if (mergeOverrides && onClick) {
            onClick(event);
          }
        },
        onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
          const target = event.target as HTMLElement;

          // Stop propagation for input interactions except Escape
          if (target.tagName === 'INPUT' && event.key !== 'Escape') {
            event.stopPropagation();
            return;
          }

          // Check for clear button inside the input component
          const isClearButton =
            target.tagName === 'SPAN' &&
            target.getAttribute('role') === 'button' &&
            target.getAttribute('aria-label') === 'Clear';

          if (isClearButton && event.key === 'Enter') {
            event.stopPropagation();
            return;
          }

          // Default Enter behavior for other elements
          if (event.key === 'Enter' && !disabled) {
            event.preventDefault();

            props.onClick?.({ event, item } as TOnClick);

            if (closeOnClick) {
              tree?.events.emit('click');
            }
          }

          if (mergeOverrides && onKeyDown) {
            onKeyDown(event);
          }
        },
        onFocus(event: React.FocusEvent<HTMLDivElement>) {
          props.onFocus?.(event);
          menu.setHasFocusInside(true);

          if (mergeOverrides && onFocus) {
            onFocus(event);
          }
        },

        ...(mergeOverrides ? restOverrides : overrides?.({ tree, item, props })),
      })}
      className={css(
        menuItemWrapperStyles(false, globalItemWrapperStyles, itemStylesOverrides?.itemWrapperStyles, item)
      )}
    >
      {React.cloneElement(<MenuItem />, { item: item })}
    </div>
  );
};

export const SingleLevelMenuItem = React.forwardRef<
  HTMLDivElement,
  SingleLevelMenuItemProps & React.ButtonHTMLAttributes<HTMLDivElement>
>(({ item, renderInPortal, floatingOverrides, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const { label } = item as IMenuItemBase;
  const { stylesOverrides, isMenuOpen } = React.useContext(RootMenuContext);
  const multiLabelRef = React.useRef<HTMLDivElement | null>(null);
  const { setActiveIndex, activeIndex, elements } = React.useContext(MenuContext);

  const findNextValidIndex = (
    startIndex: number,
    elements: HTMLElement[],
    direction: 'down' | 'up',
    multiLabelRef: React.RefObject<HTMLElement>
  ): number | null => {
    for (let i = 0; i < elements.length; i++) {
      const index =
        direction === 'down'
          ? (startIndex + i) % elements.length
          : (startIndex - i + elements.length) % elements.length;

      const currentElement = elements[index];

      if (!multiLabelRef.current?.contains(currentElement)) {
        if (
          currentElement.parentElement?.['role'] !== 'menu' &&
          currentElement.parentElement?.childNodes[0] !== currentElement
        ) {
          continue;
        }
        return index;
      }
    }
    return null;
  };

  const handleKeyboardFocus = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = activeIndex ?? 0;

    if (e.key === 'ArrowDown') {
      const nextIndex = findNextValidIndex(currentIndex + 1, elements, 'down', multiLabelRef);
      if (nextIndex !== null) {
        e.stopPropagation();
        setActiveIndex(nextIndex);
      }
    }

    if (e.key === 'ArrowUp') {
      const startIndex = currentIndex - 1 < 0 ? elements.length - 1 : currentIndex - 1;
      const nextIndex = findNextValidIndex(startIndex, elements, 'up', multiLabelRef);
      if (nextIndex !== null) {
        e.stopPropagation();
        setActiveIndex(nextIndex);
      }
    }

    if (e.key === 'ArrowRight') {
      if (!multiLabelRef.current?.contains(elements[currentIndex + 1])) return;
      e.stopPropagation();
      setActiveIndex((prev) => (prev ?? 0) + 1);
    }

    if (e.key === 'ArrowLeft') {
      if (!multiLabelRef.current?.contains(elements[currentIndex - 1])) return;
      e.stopPropagation();
      setActiveIndex((prev) => (prev !== 0 ? (prev ?? 0) - 1 : 0));
    }
  };

  if (label && typeof label === 'object' && 'items' in label) {
    return (
      <div
        role="toolbar"
        className={css(
          complexItemWrapperStyles(stylesOverrides?.itemWrapperStyles, label?.wrapperStyles, item, isMenuOpen)
        )}
        ref={multiLabelRef}
        onKeyDown={(e) => {
          if (label?.onKeyDown) {
            label.onKeyDown(e, { activeIndex, setActiveIndex, elements });
          } else {
            handleKeyboardFocus(e);
          }
        }}
      >
        <RecursiveSubMenu
          items={label.items || []}
          onClick={props.onClick}
          renderInPortal={renderInPortal}
          floatingOverrides={floatingOverrides}
        />
      </div>
    );
  }

  return (
    <MenuItemWrapper
      css={css}
      forwardedRef={forwardedRef}
      item={item as IMenuItemBase}
      originalProps={props}
      floatingOverrides={floatingOverrides}
    />
  );
});
