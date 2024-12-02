import React from 'react';
import { MultiLevelMenuItem } from './viewMultiLevelMenuItem';
import { SingleLevelMenuItem } from './viewSingleLevelMenuItem';
import { MenuSeparator } from './Components/viewMenuElements';
import { contextMenuRootStyle } from './styles';
import { useStyletron } from 'styletron-react';
import { IRootMenuContext, TDropdownMenuProps, TListProps, TContextMenuProps, TRecursiveSubMenuProps } from './types';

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

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem label={buttonComponent as string}>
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
    stylesOverrides,
    callToClose,
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <div ref={menuProps.ref} className={css(contextMenuRootStyle(menuProps))}>
        <MultiLevelMenuItem label="" closeContextMenu={closeContextMenu}>
          <RecursiveSubMenu items={items} onClick={onClick} />
        </MultiLevelMenuItem>
      </div>
    </RootMenuContext.Provider>
  );
};

export const FloatingListMenu = (props: TListProps) => {
  const { items, onClick, callToClose, floatingOverrides, stylesOverrides } = props;

  const contextValue = {
    standaloneList: true,
    floatingOverrides,
    stylesOverrides,
    callToClose,
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem label="">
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
            <MultiLevelMenuItem key={`submenu-${index}`} label={item.label as string} icon={item.icon}>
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
