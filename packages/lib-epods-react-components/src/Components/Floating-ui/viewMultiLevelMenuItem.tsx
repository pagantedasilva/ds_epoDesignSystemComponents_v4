import * as React from 'react';
import { MultiLevelMenuItemProps } from './types';
import { TEST_ID } from './constants';
import { ulStyles as ulContainerStyles, menuItemWrapperStyles } from './styles';
import type { StyleObject } from 'styletron-react';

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
import { RootMenuContext } from '.';
import type { IMenuContext } from './types';
import { useStyletron } from 'styletron-react';
import { MenuItem } from './Components/viewMenuElements';

export const MenuContext = React.createContext<IMenuContext>({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => {},
  setHasFocusInside: () => {},
  isOpen: false,
});

export const MultiLevelMenuItem = React.forwardRef<
  HTMLButtonElement,
  MultiLevelMenuItemProps & React.HTMLProps<HTMLButtonElement>
>(({ item: listItem, children, closeContextMenu, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const { label, itemStylesOverrides = {} } = listItem;
  const { ulStyles, itemWrapperStyles } = itemStylesOverrides;

  const rootMenuContext = React.useContext(RootMenuContext);
  const { floatingOverrides, stylesOverrides, standaloneList, callToClose } = rootMenuContext;

  const {
    useFloatingOverrides = {},
    useHoverOverrides = {},
    useClickOverrides = {},
    useRoleOverrides = {},
    useDismissOverrides = {},
    useListNavigationOverrides = {},
    useTypeaheadOverrides = {},
    safePolygonOverrides = {},
  } = floatingOverrides ?? {};

  const { ulStyles: globalUlStyles = {}, itemWrapperStyles: globalItemWrapperStyles = {} } = stylesOverrides ?? {};

  const [isOpen, setIsOpen] = React.useState(closeContextMenu ? true : false);
  const [hasFocusInside, setHasFocusInside] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const elementsRef = React.useRef<Array<HTMLButtonElement | null>>([]);
  const labelsRef = React.useRef<Array<string | null>>([]);
  const parent = React.useContext(MenuContext);

  const tree = useFloatingTree();
  const nodeId = useFloatingNodeId();
  const parentId = useFloatingParentNodeId();
  const item = useListItem();

  const isNested = parentId !== null;

  const {
    floatingStyles,
    refs,
    context: floatingContext,
  } = useFloating<HTMLButtonElement>({
    nodeId,
    open: isOpen,
    onOpenChange: setIsOpen,
    // @ts-ignore // TODO: REVIEW TYPING ISSUE
    placement: isNested ? 'right-start' : 'bottom-start',
    middleware: [offset({ mainAxis: isNested ? 0 : 4, alignmentAxis: isNested ? -4 : 0 }), flip(), shift()],
    whileElementsMounted: autoUpdate,
    ...useFloatingOverrides,
  });

  const hover = useHover(floatingContext, {
    enabled: isNested,
    handleClose: safePolygon(safePolygonOverrides),
    ...useHoverOverrides,
  });
  const click = useClick(floatingContext, {
    event: 'mousedown',
    toggle: !isNested,
    ignoreMouse: isNested,
    ...useClickOverrides,
  });
  const role = useRole(floatingContext, { role: 'menu', ...useRoleOverrides });
  const dismiss = useDismiss(floatingContext, { ...useDismissOverrides });
  const listNavigation = useListNavigation(floatingContext, {
    listRef: elementsRef,
    activeIndex,
    nested: isNested,
    onNavigate: setActiveIndex,
    ...useListNavigationOverrides,
  });
  const typeahead = useTypeahead(floatingContext, {
    listRef: labelsRef,
    onMatch: isOpen ? setActiveIndex : undefined,
    activeIndex,
    ...useTypeaheadOverrides,
  });

  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    hover,
    click,
    role,
    dismiss,
    listNavigation,
    typeahead,
  ]);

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

  // Close the whole menu given an external event
  React.useEffect(() => {
    if (callToClose) {
      setIsOpen(false);
    }
  }, [callToClose]);

  // Used for standalone list
  const renderItemWrapper = (
    <FloatingNode id={nodeId}>
      <div
        ref={useMergeRefs<HTMLElement>([refs.setReference, item.ref, forwardedRef])}
        tabIndex={!isNested ? undefined : parent.activeIndex === item.index ? 0 : -1}
        role={isNested ? 'menuitem' : undefined}
        data-open={isOpen ? '' : undefined}
        data-nested={isNested ? '' : undefined}
        data-focus-inside={hasFocusInside ? '' : undefined}
        className={css(menuItemWrapperStyles(isOpen, globalItemWrapperStyles, itemWrapperStyles))}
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
        aria-label={typeof label === 'string' ? label : undefined}
      >
        <MenuContext.Provider
          value={{
            activeIndex,
            setActiveIndex,
            getItemProps,
            setHasFocusInside,
            isOpen,
          }}
        >
          <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
            <FloatingFocusManager
              context={floatingContext}
              modal={false}
              initialFocus={isNested ? -1 : 0}
              returnFocus={true}
            >
              <ul
                ref={refs.setFloating}
                className={css(ulContainerStyles(globalUlStyles, ulStyles, floatingStyles as StyleObject))}
                data-testid={`${TEST_ID}-list`}
                {...getFloatingProps()}
              >
                {children}
              </ul>
            </FloatingFocusManager>
          </FloatingList>
        </MenuContext.Provider>
      </div>
    </FloatingNode>
  );

  const renderItem = (
    <FloatingNode id={nodeId}>
      <div
        ref={useMergeRefs<HTMLElement>([refs.setReference, item.ref, forwardedRef])}
        tabIndex={!isNested ? undefined : parent.activeIndex === item.index ? 0 : -1}
        role={isNested ? 'menuitem' : undefined}
        data-open={isOpen ? '' : undefined}
        data-nested={isNested ? '' : undefined}
        data-focus-inside={hasFocusInside ? '' : undefined}
        className={css(menuItemWrapperStyles(isOpen, globalItemWrapperStyles, itemWrapperStyles))}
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
        aria-label={typeof label === 'string' ? label : undefined}
      >
        {isNested ? React.cloneElement(<MenuItem />, { item: listItem, isNested: isNested }) : label}
      </div>
      <MenuContext.Provider
        value={{
          activeIndex,
          setActiveIndex,
          getItemProps,
          setHasFocusInside,
          isOpen,
        }}
      >
        <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
          {isOpen && (
            <FloatingPortal>
              <FloatingFocusManager
                context={floatingContext}
                modal={false}
                initialFocus={isNested ? -1 : 0}
                returnFocus={true}
              >
                <ul
                  ref={refs.setFloating}
                  className={css(ulContainerStyles(globalUlStyles, ulStyles, floatingStyles as StyleObject))}
                  // style={{ ...floatingStyles}}
                  data-testid={`${TEST_ID}-list`}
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

  if (!isNested && standaloneList) {
    return <FloatingTree>{renderItemWrapper}</FloatingTree>;
  }

  if (!isNested) {
    return <FloatingTree>{renderItem}</FloatingTree>;
  }

  return renderItem;
});
