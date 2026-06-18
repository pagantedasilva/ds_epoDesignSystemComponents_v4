import { PLACEMENT } from 'baseui/popover';
import React from 'react';
// import { useUID } from 'react-uid';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { Popover } from '../Popover';
import { SidebarMenuItemProps } from './types';
import { SidebarItem } from './viewSidebarItem';
import { useId } from '@radix-ui/react-id';

const SidebarMenuItemWrapper = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>((props, ref) => {
  const { children, ...rest } = props;

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
});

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
          typeof subItems === 'function'
            ? subItems?.({
                groupProps: {
                  id: menuId,
                },
              })
            : subItems
        }
        placement={popoverPlacement}
        accessibilityType={'none'}
        triggerType={'click'}
        isOpen={isOpened}
        mountNode={mountRef.current}
        onEsc={() => {
          setIsOpened(false);
          setIsFocused(Date.now());
        }}
      >
        <SidebarMenuItemWrapper
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === 'ArrowRight') {
              setIsOpened(true);
            }
          }}
        >
          <SidebarItem
            isFocused={isFocused}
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
        </SidebarMenuItemWrapper>
      </Popover>
      <span ref={mountRef}></span>
    </div>
  );
};
