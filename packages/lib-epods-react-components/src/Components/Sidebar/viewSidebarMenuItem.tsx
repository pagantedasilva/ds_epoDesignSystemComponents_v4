import { PLACEMENT } from 'baseui/popover';
import React, { useId } from 'react';
// import { useUID } from 'react-uid';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { Popover } from '../Popover';
import { SidebarMenuItemProps } from './types';
import { SidebarItem } from './viewSidebarItem';

export const SidebarMenuItem = (props: SidebarMenuItemProps) => {
  const { id, isCollapsible = true, subItems, callToClose, popoverPlacement = PLACEMENT.rightTop, className } = props;
  const menuId = useId();
  const [isOpened, setIsOpened] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState<any>(null);

  React.useEffect(() => {
    setIsOpened(false);
  }, [callToClose]);

  const mountRef = React.useRef<any>(null);

  const { ref } = useOnClickOutside(() => {
    setIsOpened(false);
  });

  return (
    <div ref={ref} id={id}>
      <Popover
        inverted
        ignoreBoundary
        autoFocus={true}
        focusLock={true}
        returnFocus
        content={() =>
          subItems({
            groupProps: {
              id: menuId,
            },
          })
        }
        placement={popoverPlacement}
        accessibilityType={'none'}
        triggerType={'click'}
        isOpen={isOpened}
        mountNode={mountRef.current}
        onEsc={() => {
          setIsOpened(false);
          setIsFocused(Date.now()); // TODO: experimental
        }}
      >
        <div
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === 'ArrowRight') {
              setIsOpened(true);
            }
          }}
        >
          <SidebarItem
            isFocused={isFocused} // TODO: experimental
            as="button"
            {...props}
            hasSubitems
            aria-expanded={isOpened}
            aria-controls={menuId}
            icon={props.icon}
            isCollapsible={isCollapsible}
            className={className}
            onClick={() => setIsOpened(!isOpened)}
            hasTooltip={!isOpened}
          >
            {props.children}
          </SidebarItem>
        </div>
      </Popover>
      <span ref={mountRef}></span>
    </div>
  );
};
