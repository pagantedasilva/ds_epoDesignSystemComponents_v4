import * as React from 'react';
import { MultiLevelMenuItemProps } from './types';
import { TEST_ID, TEST_ID_WRAPPER } from './constants';
import { ulStyles as ulContainerStyles, menuItemWrapperStyles, ulListWrapperStyles } from './styles';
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
import type { IMenuContext, IMenuItemBase, IMenuItem, TItemLabel } from './types';
import { useStyletron } from 'styletron-react';
import { MenuItem } from './Components/viewMenuElements';
import { getFloatingOverrides, getStylesOverrides } from './utils';

const renderMenuLabel = (isNested: boolean, label: TItemLabel, listItem: IMenuItem): React.ReactNode => {
  if (isNested) {
    return React.cloneElement(<MenuItem />, { item: listItem, isNested });
  }

  if (typeof label === 'function') {
    const LabelComponent = label;
    return <LabelComponent />;
  }

  if (!(label && typeof label === 'object' && 'items' in label)) {
    return label;
  }
};

const getMenuTabIndex = (
  isNested: boolean,
  parentActiveIndex: number | null,
  itemIndex: number
): number | undefined => {
  if (!isNested) return undefined;
  return parentActiveIndex === itemIndex ? 0 : -1;
};

const getFloatingRef = (
  staticListRef: React.RefObject<HTMLElement>,
  anchorEl?: React.RefObject<HTMLElement | null>,
  isRootOfStandalone?: boolean
) => {
  if (isRootOfStandalone) {
    return {
      elements: {
        reference: anchorEl ? anchorEl.current : staticListRef.current,
      },
    };
  }
};

interface FloatingPositionMap {
  placement: 'right-start' | 'bottom-start';
  offset: { mainAxis: number; alignmentAxis: number };
  shift: { crossAxis?: boolean; padding?: number };
}

const getFloatingPositionSettings = <T extends keyof FloatingPositionMap>(
  setting: T,
  params?: { isNested?: boolean; standaloneList?: boolean }
): FloatingPositionMap[T] => {
  const settings: FloatingPositionMap = {
    placement: params?.isNested ? 'right-start' : 'bottom-start',
    offset: {
      mainAxis: params?.isNested ? 0 : 4,
      alignmentAxis: params?.isNested ? -4 : 0,
    },
    shift: params?.standaloneList ? { crossAxis: true, padding: 20 } : {},
  };
  return settings[setting];
};

export const MenuContext = React.createContext<IMenuContext>({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => {},
  setHasFocusInside: () => {},
  isOpen: false,
  setIsOpen: () => {},
  elements: [],
});

export const MenuComponent = React.forwardRef<
  HTMLButtonElement,
  MultiLevelMenuItemProps & React.HTMLProps<HTMLButtonElement>
>(({ item: listItem, children, closeContextMenu, onRefsReady, renderInPortal, portalRoot, ...props }, forwardedRef) => {
  const [css] = useStyletron();
  const { label, itemStylesOverrides = {} } = listItem as IMenuItemBase;
  const { ulStyles, itemWrapperStyles } = itemStylesOverrides;

  const rootMenuContext = React.useContext(RootMenuContext);
  const { floatingOverrides, stylesOverrides, standaloneList, callToClose, overrides, setIsMenuOpen, anchorEl } =
    rootMenuContext;

  const {
    useFloatingOverrides = {},
    useHoverOverrides = {},
    useClickOverrides = {},
    useRoleOverrides = {},
    useDismissOverrides = {},
    useListNavigationOverrides = {},
    useTypeaheadOverrides = {},
    safePolygonOverrides = {},
    floatingPropsOverrides = {},
    focusManagerOverrides = {},
  } = floatingOverrides ?? {};

  const {
    ulStyles: globalUlStyles = {},
    itemWrapperStyles: globalItemWrapperStyles = {},
    ulListWrapperStyles: globalUlListWrapperStyles = {},
  } = stylesOverrides ?? {};

  const [hasFocusInside, setHasFocusInside] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const elementsRef = React.useRef<Array<HTMLButtonElement | null>>([]);
  const labelsRef = React.useRef<Array<string | null>>([]);
  const staticListRef = React.useRef<HTMLElement>(null);
  const parent = React.useContext(MenuContext);

  const tree = useFloatingTree();
  const nodeId = useFloatingNodeId();
  const parentId = useFloatingParentNodeId();
  const item = useListItem();

  const isNested = parentId !== null;

  const [isOpen, setIsOpen] = React.useState(() => {
    if (!isNested) {
      return standaloneList || !!closeContextMenu;
    }
    return false;
  });

  const tabIndex = getMenuTabIndex(isNested, parent.activeIndex, item.index);

  const isRootOfStandalone = !isNested && standaloneList;

  const FloatingParent = renderInPortal ? FloatingPortal : React.Fragment;

  const styleParams = { item: listItem, isOpen };

  const {
    floatingStyles,
    refs,
    context: floatingContext,
  } = useFloating<HTMLButtonElement>({
    nodeId,
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: getFloatingPositionSettings('placement', { isNested }),
    middleware: [
      offset({
        mainAxis: getFloatingPositionSettings('offset', { isNested }).mainAxis,
        alignmentAxis: getFloatingPositionSettings('offset', { isNested }).alignmentAxis,
      }),
      flip(),
      shift(getFloatingPositionSettings('shift', { standaloneList })),
    ],
    ...getFloatingRef(staticListRef, anchorEl, isRootOfStandalone),
    whileElementsMounted: autoUpdate,
    ...getFloatingOverrides(listItem, useFloatingOverrides),
  });

  const hover = useHover(floatingContext, {
    enabled: isNested,
    handleClose: safePolygon(safePolygonOverrides),
    ...getFloatingOverrides(listItem, useHoverOverrides),
  });

  const click = useClick(floatingContext, {
    event: 'mousedown',
    toggle: !isNested,
    ignoreMouse: isNested,
    ...getFloatingOverrides(listItem, useClickOverrides),
  });

  const role = useRole(floatingContext, { role: 'menu', ...getFloatingOverrides(listItem, useRoleOverrides) });
  const dismiss = useDismiss(floatingContext, {
    enabled: !isRootOfStandalone,
    ...getFloatingOverrides(listItem, useDismissOverrides),
  });
  const listNavigation = useListNavigation(floatingContext, {
    listRef: elementsRef,
    activeIndex,
    nested: isNested,
    onNavigate: setActiveIndex,
    ...getFloatingOverrides(listItem, useListNavigationOverrides),
  });

  const typeahead = useTypeahead(floatingContext, {
    listRef: labelsRef,
    onMatch: isOpen ? setActiveIndex : undefined,
    activeIndex,
    ...getFloatingOverrides(listItem, useTypeaheadOverrides),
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
      if (!isRootOfStandalone) setIsOpen(false);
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
    setIsMenuOpen?.(isOpen);
  }, [isOpen]);

  // Close the whole menu given an external event
  React.useEffect(() => {
    if (callToClose) {
      setIsOpen(false);
    }
  }, [callToClose]);

  React.useEffect(() => {
    if (onRefsReady) {
      onRefsReady({
        floating: refs.floating,
        reference: refs.reference,
        elementsRef: elementsRef,
        item: listItem,
      });
    }
  }, [refs.reference.current, onRefsReady, refs.floating.current]);

  const standaloneRef = useMergeRefs([staticListRef, forwardedRef]);
  const nestedRef = useMergeRefs<HTMLElement>([refs.setReference, item.ref, forwardedRef]);

  const menuContextValue = React.useMemo(
    () => ({
      activeIndex,
      setActiveIndex,
      getItemProps,
      setHasFocusInside,
      isOpen,
      elements: elementsRef.current,
      setIsOpen,
    }),
    [activeIndex, getItemProps, isOpen]
  );

  if (!isNested && standaloneList) {
    // The standaloneList has to be inside the FloatingPortal
    // This way we avoid a race condition in the `useListNavigation` hook

    return (
      <FloatingNode id={nodeId}>
        {!anchorEl && <div ref={standaloneRef} />}
        <MenuContext.Provider value={menuContextValue}>
          <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
            <FloatingPortal root={portalRoot}>
              <FloatingFocusManager
                context={floatingContext}
                modal={false}
                initialFocus={isNested ? -1 : 0}
                closeOnFocusOut={false}
                {...getFloatingOverrides(listItem, focusManagerOverrides)}
              >
                <ul
                  ref={refs.setFloating}
                  className={
                    css(
                      ulContainerStyles(
                        getStylesOverrides(styleParams, globalUlStyles),
                        getStylesOverrides(styleParams, ulStyles ?? {}),
                        floatingStyles as StyleObject,
                        renderInPortal
                      )
                    ) + ' motion-safe'
                  }
                  data-testid={`${TEST_ID}-list`}
                  style={floatingStyles}
                  {...getFloatingProps({
                    ...floatingPropsOverrides,
                  })}
                >
                  {children}
                </ul>
              </FloatingFocusManager>
            </FloatingPortal>
          </FloatingList>
        </MenuContext.Provider>
      </FloatingNode>
    );
  }

  return (
    <FloatingNode id={nodeId}>
      <div
        ref={nestedRef}
        tabIndex={tabIndex}
        role={isNested ? 'menuitem' : undefined}
        data-open={isOpen ? '' : undefined}
        data-nested={isNested ? '' : undefined}
        data-focus-inside={hasFocusInside ? '' : undefined}
        className={css(
          menuItemWrapperStyles(
            isOpen,
            getStylesOverrides(styleParams, globalItemWrapperStyles),
            getStylesOverrides(styleParams, itemWrapperStyles ?? {}),
            listItem
          )
        )}
        {...getReferenceProps(
          parent.getItemProps({
            ...props,
            onFocus(event: React.FocusEvent<HTMLButtonElement>) {
              props.onFocus?.(event);
              setHasFocusInside(false);
              parent.setHasFocusInside(true);
            },
            onClick(event: React.MouseEvent<HTMLButtonElement>) {
              if (listItem.subList) {
                event.stopPropagation();
              }
              props.onClick?.(event);
            },
          })
        )}
        aria-label={typeof label === 'string' ? label : undefined}
      >
        {renderMenuLabel(isNested, label, listItem)}
      </div>
      <MenuContext.Provider value={menuContextValue}>
        <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
          {isOpen && (
            <FloatingParent root={portalRoot}>
              <FloatingFocusManager
                context={floatingContext}
                modal={false}
                initialFocus={isNested ? -1 : 0}
                returnFocus={true}
                {...getFloatingOverrides(listItem, focusManagerOverrides)}
              >
                <ul
                  ref={refs.setFloating}
                  className={
                    css(
                      ulContainerStyles(
                        getStylesOverrides(styleParams, globalUlStyles),
                        getStylesOverrides(styleParams, ulStyles ?? {}),
                        floatingStyles as StyleObject,
                        renderInPortal
                      )
                    ) + ' motion-safe'
                  }
                  // style={{ ...floatingStyles}}
                  data-testid={`${TEST_ID}-list`}
                  {...overrides?.ulProps}
                  {...getFloatingProps({
                    ...floatingPropsOverrides,
                  })}
                >
                  <div
                    data-testid={TEST_ID_WRAPPER}
                    className={css(
                      ulListWrapperStyles(getStylesOverrides(styleParams, globalUlListWrapperStyles), renderInPortal)
                    )}
                  >
                    {children}
                  </div>
                </ul>
              </FloatingFocusManager>
            </FloatingParent>
          )}
        </FloatingList>
      </MenuContext.Provider>
    </FloatingNode>
  );
});

export const MultiLevelMenuItem = React.forwardRef<
  HTMLButtonElement,
  MultiLevelMenuItemProps & React.HTMLProps<HTMLButtonElement>
>((props, forwardedRef) => {
  const parentId = useFloatingParentNodeId();

  if (parentId === null) {
    return (
      <FloatingTree>
        <MenuComponent {...props} ref={forwardedRef} onRefsReady={props.onRefsReady} />
      </FloatingTree>
    );
  }

  return <MenuComponent {...props} ref={forwardedRef} onRefsReady={props.onRefsReady} />;
});
