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
} from './types';

export const RootMenuContext = React.createContext<IRootMenuContext>({
  floatingOverrides: {},
  stylesOverrides: {},
});

export const FloatingDropdownMenu = (props: TDropdownMenuProps) => {
  const { items, buttonComponent, onClick, callToClose, floatingOverrides, stylesOverrides } = props;
  const contextValue = {
    floatingOverrides,
    callToClose,
    stylesOverrides,
  };

  const rootItem: IMenuItem = { label: buttonComponent };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem item={rootItem}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </RootMenuContext.Provider>
  );
};

export const FloatingContextMenu = (props: TContextMenuProps) => {
  const { items, onClick, menuProps, closeContextMenu, callToClose, floatingOverrides, stylesOverrides } = props;
  const [css] = useStyletron();

  if (!menuProps.visible) return null;

  const contextValue = {
    floatingOverrides,
    callToClose,
    stylesOverrides,
  };

  const rootItem: IMenuItem = { label: '' };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <div ref={menuProps.ref} className={css(contextMenuRootStyle(menuProps))}>
        <MultiLevelMenuItem item={rootItem} closeContextMenu={closeContextMenu}>
          <RecursiveSubMenu items={items} onClick={onClick} />
        </MultiLevelMenuItem>
      </div>
    </RootMenuContext.Provider>
  );
};

export const FloatingListMenu = (props: TListProps) => {
  const { items, onClick, callToClose, floatingOverrides, stylesOverrides } = props;

  const contextValue = {
    floatingOverrides,
    callToClose,
    stylesOverrides,
    standaloneList: true,
  };

  const rootItem: IMenuItem = { label: '' };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem item={rootItem}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </RootMenuContext.Provider>
  );
};

const RecursiveSubMenu = (props: TRecursiveSubMenuProps) => {
  const { items, onClick } = props;

  return (
    <>
      {items.map((item, index) => {
        if (item.separator) {
          return <MenuSeparator key={`separator-${index}`} />;
        }
        if (item.subList) {
          return (
            <MultiLevelMenuItem key={`submenu-${index}`} item={item}>
              <RecursiveSubMenu items={item.subList} onClick={onClick} />
            </MultiLevelMenuItem>
          );
        } else {
          return <SingleLevelMenuItem key={`item-${index}`} item={item} onClick={onClick as any} />;
        }
      })}
    </>
  );
};
