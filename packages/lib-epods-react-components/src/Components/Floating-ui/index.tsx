import React from 'react';
import { MultiLevelMenuItem } from './viewMultiLevelMenuItem';
import { SingleLevelMenuItem } from './viewSingleLevelMenuItem';
import { PopoverSeparator } from './Components/PopoverListItem';
import { contextMenuRootStyle } from './styles';
import { IMenuContext, IFloatingDropdownMenuOverrides } from './types';

export const MenuContext = React.createContext<IMenuContext>({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => { },
  setHasFocusInside: () => { },
  isOpen: false,
  overrides: {},
});

export const FloatingDropdownMenu = (props: IFloatingDropdownMenuOverrides) => {
  const { items, buttonComponent, onClick, overrides } = props;
  const contextValue = {
    getItemProps: () => ({}),
    activeIndex: null,
    setActiveIndex: () => { },
    setHasFocusInside: () => { },
    isOpen: false,
    overrides
  };

  return (
    <MenuContext.Provider
      value={contextValue}
    >
      <MultiLevelMenuItem label={buttonComponent}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </MenuContext.Provider>

  );
};

export const FloatingContextMenu = (props: any) => {
  const { items, onClick, menuProps, closeContextMenu } = props;

  if (!menuProps.visible) return null;

  return (
    <div
      ref={menuProps.ref}
      style={contextMenuRootStyle(menuProps)}
    >
      <MultiLevelMenuItem label="" closeContextMenu={closeContextMenu}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </div>
  );
};

const RecursiveSubMenu = (props: any) => {
  const { items, onClick } = props;

  return (
    <>
      {items.map((item, index) => {
        if (item.separator) {
          return <PopoverSeparator key={`separator-${index}`} />;
        }
        if (item.subList) {
          return (
            <MultiLevelMenuItem key={`submenu-${index}`} label={item.label} icon={item.icon}>
              <RecursiveSubMenu items={item.subList} onClick={onClick} />
            </MultiLevelMenuItem>
          );
        } else {
          return <SingleLevelMenuItem key={`item-${index}`} label={item.label} icon={item.icon} onClick={onClick} item={item} />;
        }
      })}
    </>
  );
};
