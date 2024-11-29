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

  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const { itemWrapperStyles = {} } = stylesOverrides ?? {};

  const menu = React.useContext(MenuContext);
  const listItem = useListItem({ label: item.disabled ? null : item.label?.toString() });
  const tree = useFloatingTree();
  const isActive = listItem.index === menu.activeIndex;

  return (
    <div
      ref={useMergeRefs<HTMLElement>([listItem.ref, forwardedRef])}
      role="menuitem"
      tabIndex={isActive ? 0 : -1}
      aria-disabled={item.disabled}
      {...menu.getItemProps({
        onClick(event: React.MouseEvent<HTMLDivElement>) {
          if (!item.disabled) {
            props.onClick?.({ event, item } as TOnClick);
            tree?.events.emit('click');
          }
        },
        onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
          if ((event.target as HTMLElement).tagName === 'INPUT' && event.key !== 'Escape') {
            event.stopPropagation();
            return;
          }
          if (event.key === 'Enter' && !item.disabled) {
            props.onClick?.({ event, item } as TOnClick);
            tree?.events.emit('click');
          }
        },
        onFocus(event: React.FocusEvent<HTMLButtonElement>) {
          props.onFocus?.(event);
          menu.setHasFocusInside(true);
        },
      })}
      className={css(menuItemWrapperStyles(false, itemWrapperStyles))}
    >
      {React.cloneElement(<MenuItem />, { label: item.label, icon: item.icon, disabled: item.disabled })}
    </div>
  );
});
