import * as React from 'react';
import { SingleLevelMenuItemProps } from './types';
import { singleItemStyles } from './styles';
import { useFloatingTree, useListItem, useMergeRefs } from '@floating-ui/react';
import { MenuContext } from './viewMultiLevelMenuItem';
import { RootMenuContext } from '.';
import { useStyletron } from 'styletron-react';
import { PopoverListItem } from './Components/PopoverListItem';

export const SingleLevelMenuItem = React.forwardRef<
  HTMLButtonElement,
  SingleLevelMenuItemProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ item, icon, label, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const { overrides } = React.useContext(RootMenuContext);

  const menu = React.useContext(MenuContext);
  const { singleItemStylesOverrides } = overrides ?? {};
  const listItem = useListItem({ label: item.disabled ? null : label });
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
            props.onClick?.({ event, item } as any);
            tree?.events.emit('click');
          }
        },
        onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
          if ((event.target as HTMLElement).tagName === 'INPUT') {
            event.stopPropagation();
            return;
          }
          if (event.key === 'Enter' && !item.disabled) {
            props.onClick?.({ event, item } as any);
            tree?.events.emit('click');
          }
        },
        onFocus(event: React.FocusEvent<HTMLButtonElement>) {
          props.onFocus?.(event as React.FocusEvent<HTMLButtonElement>);
          menu.setHasFocusInside(true);
        },
      })}
      aria-label={item.label}
      className={css(singleItemStyles(false, singleItemStylesOverrides))}
    >
      {React.cloneElement(<PopoverListItem />, { label, icon, disabled: item.disabled })}
    </div>
  );
});
