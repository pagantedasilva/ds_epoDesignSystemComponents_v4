import * as React from 'react';
import { SingleLevelMenuItemProps, TOnClick } from './types';
import { menuItemWrapperStyles } from './styles';
import { useFloatingTree, useListItem, useMergeRefs } from '@floating-ui/react';
import { MenuContext } from './viewMultiLevelMenuItem';
import { RootMenuContext } from '.';
import { useStyletron } from 'styletron-react';
import { MenuItem } from './Components/viewMenuElements';

export const SingleLevelMenuItem = React.forwardRef<
  HTMLButtonElement,
  SingleLevelMenuItemProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ item, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const { label, icon, disabled, itemStylesOverrides } = item;
  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const { itemWrapperStyles: globalItemWrapperStyles = {} } = stylesOverrides ?? {};

  const menu = React.useContext(MenuContext);
  const listItem = useListItem({ label: disabled ? null : label?.toString() });
  const tree = useFloatingTree();
  const isActive = listItem.index === menu.activeIndex;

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
            tree?.events.emit('click');
          }
        },
        onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
          const target = event.target as HTMLElement;

          // Stop propagation for input interactions except Escape
          if (target.tagName === 'INPUT' && event.key !== 'Escape') {
            event.stopPropagation();
            return;
          }

          // Check for clear button inside the input component"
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
            props.onClick?.({ event, item } as TOnClick);
            tree?.events.emit('click');
          }
        },
        onFocus(event: React.FocusEvent<HTMLButtonElement>) {
          props.onFocus?.(event);
          menu.setHasFocusInside(true);
        },
      })}
      className={css(menuItemWrapperStyles(false, globalItemWrapperStyles, itemStylesOverrides?.itemWrapperStyles))}
    >
      {React.cloneElement(<MenuItem />, { item: item })}
    </div>
  );
});
