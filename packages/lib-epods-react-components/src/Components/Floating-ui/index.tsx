import React from 'react';
import { MultiLevelMenuItem } from './viewMultiLevelMenuItem';
import { SingleLevelMenuItem } from './viewSingleLevelMenuItem';
import { MenuSeparator } from './Components/viewMenuElements';
import { contextMenuRootStyle } from './styles';
import { useStyletron } from 'styletron-react';
import {
  IMenuItem,
  IRootMenuContext,
  TDropdownMenuProps,
  TListProps,
  TContextMenuProps,
  TRecursiveSubMenuProps,
  IMenuItemBase,
} from './types';

export const RootMenuContext = React.createContext<IRootMenuContext>({
  floatingOverrides: {},
  stylesOverrides: {},
  overrides: {},
});

export const FloatingDropdownMenu = (props: TDropdownMenuProps) => {
  const {
    items,
    buttonComponent: baseButtonComponent,
    onClick,
    callToClose,
    floatingOverrides,
    stylesOverrides,
    overrides,
    wrapperRef,
    onRefsReady,
    renderInPortal = true,
    buttonComponentStyles,
  } = props;

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const contextValue = React.useMemo(
    () => ({
      floatingOverrides,
      callToClose,
      stylesOverrides,
      overrides,
      isMenuOpen,
      setIsMenuOpen,
    }),
    [floatingOverrides, callToClose, stylesOverrides, overrides, isMenuOpen, setIsMenuOpen]
  );

  const buttonComponent =
    typeof baseButtonComponent === 'function' ? baseButtonComponent(isMenuOpen) : baseButtonComponent;

  const rootItem: IMenuItem = {
    label: buttonComponent,
    itemStylesOverrides: {
      itemWrapperStyles: buttonComponentStyles,
    },
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem item={rootItem} renderInPortal={renderInPortal} ref={wrapperRef} onRefsReady={onRefsReady}>
        <RecursiveSubMenu
          items={items}
          onClick={onClick}
          renderInPortal={renderInPortal}
          floatingOverrides={floatingOverrides}
        />
      </MultiLevelMenuItem>
    </RootMenuContext.Provider>
  );
};

export const FloatingContextMenu = (props: TContextMenuProps) => {
  const {
    items,
    onClick,
    menuProps,
    closeContextMenu,
    callToClose,
    floatingOverrides,
    onRefsReady,
    stylesOverrides,
    renderInPortal = true,
  } = props;
  const [css] = useStyletron();

  const contextValue = React.useMemo(
    () => ({
      floatingOverrides,
      callToClose,
      stylesOverrides,
    }),
    [floatingOverrides, callToClose, stylesOverrides]
  );

  if (!menuProps.visible) return null;

  const rootItem: IMenuItem = { label: '' };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <div
        ref={menuProps.ref}
        className={css(contextMenuRootStyle(menuProps))}
        onKeyDown={(e) => e.key === 'Tab' && e.shiftKey && closeContextMenu()}
      >
        <MultiLevelMenuItem
          item={rootItem}
          closeContextMenu={closeContextMenu}
          renderInPortal={renderInPortal}
          onRefsReady={onRefsReady}
        >
          <RecursiveSubMenu
            items={items}
            onClick={onClick}
            renderInPortal={renderInPortal}
            floatingOverrides={floatingOverrides}
          />
        </MultiLevelMenuItem>
      </div>
    </RootMenuContext.Provider>
  );
};

export const FloatingListMenu = (props: TListProps) => {
  const { items, onClick, callToClose, floatingOverrides, stylesOverrides, buttonComponentStyles, onRefsReady } = props;

  const contextValue = React.useMemo(
    () => ({
      floatingOverrides,
      callToClose,
      stylesOverrides,
      standaloneList: true,
    }),
    [floatingOverrides, callToClose, stylesOverrides]
  );

  const rootItem: IMenuItem = {
    label: '',
    itemStylesOverrides: {
      itemWrapperStyles: buttonComponentStyles,
    },
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem item={rootItem} onRefsReady={onRefsReady} renderInPortal>
        <RecursiveSubMenu items={items} onClick={onClick} floatingOverrides={floatingOverrides} renderInPortal />
      </MultiLevelMenuItem>
    </RootMenuContext.Provider>
  );
};

export const RecursiveSubMenu = (props: TRecursiveSubMenuProps) => {
  const { items, onClick, renderInPortal, floatingOverrides } = props;

  return (
    <>
      {items.map((item, index) => {
        const key = `${String((item as IMenuItemBase).label)}-${index}`;

        if ('separator' in item) {
          return (
            <MenuSeparator
              key={`separator-${index}`}
              itemStylesOverrides={item.itemStylesOverrides}
              separator={item.separator}
            />
          );
        }
        if (item.subList) {
          return (
            <MultiLevelMenuItem key={`submenu-${key}`} item={item} renderInPortal={renderInPortal}>
              <RecursiveSubMenu
                items={item.subList}
                onClick={onClick}
                renderInPortal={renderInPortal}
                floatingOverrides={floatingOverrides}
              />
            </MultiLevelMenuItem>
          );
        } else {
          return (
            <SingleLevelMenuItem
              key={`item-${index}`}
              item={item}
              onClick={onClick as any}
              renderInPortal={renderInPortal}
              floatingOverrides={floatingOverrides}
            />
          );
        }
      })}
    </>
  );
};
