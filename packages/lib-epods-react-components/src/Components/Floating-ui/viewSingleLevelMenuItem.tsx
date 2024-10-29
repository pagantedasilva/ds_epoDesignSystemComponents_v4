import * as React from 'react';
import { SingleLevelMenuItemProps } from './types';
import { singleItemStyles } from './styles';
import {
  useFloatingTree,
  useListItem,
  useMergeRefs,
} from '@floating-ui/react';
import { MenuContext } from '.';
import { useStyletron } from 'styletron-react';
import { PopoverListItem } from './Components/PopoverListItem';

export const SingleLevelMenuItem = React.forwardRef<
  HTMLButtonElement,
  SingleLevelMenuItemProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ item, disabled, icon, label, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const context = React.useContext(MenuContext);
  const { overrides } = context;
  const { singleItemStylesOverrides } = overrides ?? {};
  const listItem = useListItem({ label: disabled ? null : label });
  const tree = useFloatingTree();
  const isActive = listItem.index === context.activeIndex;

  return (
    <div
      ref={useMergeRefs<HTMLElement>([listItem.ref, forwardedRef])}
      role="menuitem"
      tabIndex={isActive ? 0 : -1}
      aria-disabled={item.disabled}
      {...context.getItemProps({
        onClick(event: React.MouseEvent<HTMLButtonElement>) {
          if (disabled) return
          props.onClick?.({ event, item } as any);
          tree?.events.emit('click');
        },
        onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
          if (event.key === "Enter") {
            if (disabled) return
            event.preventDefault();
            props.onClick?.({ event, item } as any);
            tree?.events.emit('click');
          }
        },
        onFocus(event: React.FocusEvent<HTMLButtonElement>) {
          props.onFocus?.(event);
          context.setHasFocusInside(true);
        },
      })}
      aria-label={item.label}
      className={css(singleItemStyles(false, singleItemStylesOverrides))}
    >
      {React.cloneElement(<PopoverListItem />, { label, icon, disabled: item.disabled })}
    </div>
  );
});
