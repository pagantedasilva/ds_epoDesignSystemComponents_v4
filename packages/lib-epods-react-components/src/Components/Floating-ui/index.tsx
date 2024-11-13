import React from 'react';
import { MultiLevelMenuItem } from './viewMultiLevelMenuItem';
import { SingleLevelMenuItem } from './viewSingleLevelMenuItem';
import { PopoverSeparator } from './Components/PopoverListItem';
import { contextMenuRootStyle } from './styles';
import { IMenuContext, IFloatingDropdownMenuOverrides, IFloatingListOverrides } from './types';

export const MenuContext = React.createContext<IMenuContext>({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => {},
  setHasFocusInside: () => {},
  isOpen: false,
  overrides: {},
});

export const FloatingDropdownMenu = (props: IFloatingDropdownMenuOverrides) => {
  const { items, buttonComponent, onClick, overrides } = props;
  const contextValue = {
    getItemProps: () => ({}),
    activeIndex: null,
    setActiveIndex: () => {},
    setHasFocusInside: () => {},
    isOpen: false,
    overrides,
  };

  return (
    <MenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem label={buttonComponent}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </MenuContext.Provider>
  );
};

export const FloatingContextMenu = (props: any) => {
  const { items, onClick, menuProps, closeContextMenu, overrides } = props;

  if (!menuProps.visible) return null;

  const contextValue = {
    getItemProps: () => ({}),
    activeIndex: null,
    setActiveIndex: () => {},
    setHasFocusInside: () => {},
    isOpen: false,
    overrides,
  };

  return (
    <MenuContext.Provider value={contextValue}>
      <div ref={menuProps.ref} style={contextMenuRootStyle(menuProps)}>
        <MultiLevelMenuItem label="" closeContextMenu={closeContextMenu}>
          <RecursiveSubMenu items={items} onClick={onClick} />
        </MultiLevelMenuItem>
      </div>
    </MenuContext.Provider>
  );
};

export const FloatingListMenu = (props: IFloatingListOverrides) => {
  const { items, onClick, overrides } = props;
  const contextValue = {
    getItemProps: () => ({}),
    activeIndex: null,
    setActiveIndex: () => {},
    setHasFocusInside: () => {},
    isOpen: false,
    standaloneList: true,
    overrides,
  };

  return (
    <MenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem label="">
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </MenuContext.Provider>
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
          return (
            <SingleLevelMenuItem
              key={`item-${index}`}
              label={item.label}
              icon={item.icon}
              onClick={onClick}
              item={item}
            />
          );
        }
      })}
    </>
  );
};
