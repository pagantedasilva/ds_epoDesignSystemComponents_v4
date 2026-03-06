import React from 'react';

import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingList,
  FloatingNode,
  FloatingPortal,
  FloatingTree,
  offset,
  safePolygon,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useFloatingNodeId,
  useFloatingParentNodeId,
  useFloatingTree,
  useHover,
  useInteractions,
  useListItem,
  useListNavigation,
  useMergeRefs,
  useRole,
  useTypeahead,
} from '@floating-ui/react';

import { useStyletron } from 'styletron-react';
import { PopoverListItem } from './PopoverListItem';
import { MenuItemProps } from '../types';

const hoverFocusLiCss = {
  border: 'var(--epods--list-item-hover-border)',
  borderRadius: 'var(--epods--list-item-border-radius)',
};

const liCss = {
  backgroundColor: 'transparent',
  outline: 'none',
  padding: '0',
  listStyleType: 'none',
  border: 'var(--epods--list-item-transparent-border)',
  ':focus': hoverFocusLiCss,
  ':focus-visible': hoverFocusLiCss,
};

const MenuContext = React.createContext<{
  getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
  activeIndex: number | null;
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
}>({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => {},
  setHasFocusInside: () => {},
  isOpen: false,
});

interface MenuProps {
  label: string;
  nested?: boolean;
  children?: React.ReactNode;
  icon?: any;
  closeContextMenu?: () => void;
}

const testId = 'floating-popover';

const getMenuTabIndex = (
  isNested: boolean,
  parentActiveIndex: number | null,
  itemIndex: number
): number | undefined => {
  if (!isNested) return undefined;
  return parentActiveIndex === itemIndex ? 0 : -1;
};

export const MenuComponent = React.forwardRef<HTMLButtonElement, MenuProps & React.HTMLProps<HTMLButtonElement>>(
  ({ children, label, icon, closeContextMenu, ...props }, forwardedRef) => {
    const [css] = useStyletron();

    const [isOpen, setIsOpen] = React.useState(!!closeContextMenu);
    const [hasFocusInside, setHasFocusInside] = React.useState(false);
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    const elementsRef = React.useRef<Array<HTMLButtonElement | null>>([]);
    const labelsRef = React.useRef<Array<string | null>>([]);
    const parent = React.useContext(MenuContext);

    const tree = useFloatingTree();
    const nodeId = useFloatingNodeId();
    const parentId = useFloatingParentNodeId();
    const item = useListItem();

    const isNested = parentId != null;
    const { floatingStyles, refs, context } = useFloating<HTMLButtonElement>({
      nodeId,
      open: isOpen,
      onOpenChange: setIsOpen,
      // @ts-ignore
      placement: isNested ? 'right-start' : 'bottom-start',
      middleware: [offset({ mainAxis: isNested ? 0 : 4, alignmentAxis: isNested ? -4 : 0 }), flip(), shift()],
      whileElementsMounted: autoUpdate,
    });

    const hover = useHover(context, {
      enabled: isNested,
      handleClose: safePolygon(),
    });
    const click = useClick(context, {
      event: 'mousedown',
      toggle: !isNested,
      ignoreMouse: isNested,
    });
    const role = useRole(context, { role: 'menu' });
    const dismiss = useDismiss(context, { bubbles: true });
    const listNavigation = useListNavigation(context, {
      listRef: elementsRef,
      activeIndex,
      nested: isNested,
      onNavigate: setActiveIndex,
    });
    const typeahead = useTypeahead(context, {
      listRef: labelsRef,
      onMatch: isOpen ? setActiveIndex : undefined,
      activeIndex,
    });

    const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
      hover,
      click,
      role,
      dismiss,
      listNavigation,
      typeahead,
    ]);

    const tabIndex = getMenuTabIndex(isNested, parent.activeIndex, item.index);

    // Event emitter allows you to communicate across tree components.
    // This effect closes all menus when an item gets clicked anywhere
    // in the tree.
    React.useEffect(() => {
      if (!tree) return;

      function handleTreeClick() {
        setIsOpen(false);
      }

      function onSubMenuOpen(event: { nodeId: string; parentId: string }) {
        if (event.nodeId !== nodeId && event.parentId === parentId) {
          setIsOpen(false);
        }
      }

      tree.events.on('click', handleTreeClick);
      tree.events.on('menuopen', onSubMenuOpen);

      return () => {
        tree.events.off('click', handleTreeClick);
        tree.events.off('menuopen', onSubMenuOpen);
      };
    }, [tree, nodeId, parentId]);

    React.useEffect(() => {
      if (isOpen && tree) {
        tree.events.emit('menuopen', { parentId, nodeId });
      }
    }, [tree, isOpen, nodeId, parentId]);

    // If it is in ContextMenu mode, call to close the root useContextMenu
    React.useEffect(() => {
      if (!isOpen && closeContextMenu) {
        closeContextMenu();
      }
    }, [isOpen]);

    const menuContextValue = React.useMemo(
      () => ({
        activeIndex,
        setActiveIndex,
        getItemProps,
        setHasFocusInside,
        isOpen,
      }),
      [activeIndex, getItemProps, isOpen]
    );

    return (
      <FloatingNode id={nodeId}>
        <div
          ref={useMergeRefs<HTMLElement>([refs.setReference, item.ref, forwardedRef])}
          tabIndex={tabIndex}
          role={isNested ? 'menuitem' : undefined}
          data-open={isOpen ? '' : undefined}
          data-nested={isNested ? '' : undefined}
          data-focus-inside={hasFocusInside ? '' : undefined}
          className={css(liCss)}
          {...getReferenceProps(
            parent.getItemProps({
              ...props,
              onFocus(event: React.FocusEvent<HTMLButtonElement>) {
                props.onFocus?.(event);
                setHasFocusInside(false);
                parent.setHasFocusInside(true);
              },
            })
          )}
          aria-label={label}
        >
          {isNested ? React.cloneElement(<PopoverListItem />, { label, icon, isNested }) : label}
        </div>
        <MenuContext.Provider value={menuContextValue}>
          <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
            {isOpen && (
              <FloatingPortal>
                <FloatingFocusManager
                  context={context}
                  modal={false}
                  initialFocus={isNested ? -1 : 0}
                  returnFocus={!isNested}
                >
                  <ul
                    ref={refs.setFloating}
                    className={css({
                      padding: 'var(--epods--space-inset-xs)',
                      borderRadius: '6px',
                      outline: '0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--epods--space-inset-s)',
                      minWidth: '22.8rem',
                      maxWidth: '30rem',
                      maxHeight: '80vh',
                      overflowY: 'auto',
                      boxShadow: 'var(--epods--box-shadow-third-bottom)',
                      background: 'var(--epods--color-bg-third-elevation)',
                      border: '1px solid lightgrey',
                      zIndex: 'var(--epods--zindex-dropdown)',
                    })}
                    style={floatingStyles}
                    data-testid={`${testId}-list`}
                    {...getFloatingProps()}
                  >
                    {children}
                  </ul>
                </FloatingFocusManager>
              </FloatingPortal>
            )}
          </FloatingList>
        </MenuContext.Provider>
      </FloatingNode>
    );
  }
);

export const MenuItem = React.forwardRef<
  HTMLButtonElement,
  MenuItemProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ item, disabled, icon, label, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const menu = React.useContext(MenuContext);
  const listItem = useListItem({ label: disabled ? null : label });
  const tree = useFloatingTree();
  const isActive = listItem.index === menu.activeIndex;

  return (
    <div
      ref={useMergeRefs<HTMLElement>([listItem.ref, forwardedRef])}
      role="menuitem"
      tabIndex={isActive ? 0 : -1}
      aria-disabled={item.disabled}
      {...menu.getItemProps({
        onClick(event: React.MouseEvent<HTMLButtonElement>) {
          props.onClick?.({ event, item } as any);
          tree?.events.emit('click');
        },
        onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
          if (event.key === 'Enter') {
            event.preventDefault();
            props.onClick?.({ event, item } as any);
            tree?.events.emit('click');
          }
        },
        onFocus(event: React.FocusEvent<HTMLButtonElement>) {
          props.onFocus?.(event);
          menu.setHasFocusInside(true);
        },
      })}
      aria-label={item.label}
      className={css(liCss)}
    >
      {React.cloneElement(<PopoverListItem />, { label, icon, disabled: item.disabled })}
    </div>
  );
});

export const Menu = React.forwardRef<HTMLButtonElement, MenuProps & React.HTMLProps<HTMLButtonElement>>(
  (props, ref) => {
    const parentId = useFloatingParentNodeId();

    if (parentId === null) {
      return (
        <FloatingTree>
          <MenuComponent {...props} ref={ref} />
        </FloatingTree>
      );
    }

    return <MenuComponent {...props} ref={ref} />;
  }
);
