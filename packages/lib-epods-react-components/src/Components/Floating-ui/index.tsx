import React from 'react';
import { MultiLevelMenuItem } from './viewMultiLevelMenuItem';
import { SingleLevelMenuItem } from './viewSingleLevelMenuItem';
import { PopoverSeparator } from './Components/PopoverListItem';
import { contextMenuRootStyle } from './styles';
import { IRootMenuContext, IFloatingDropdownMenuOverrides, IFloatingListOverrides } from './types';

export const RootMenuContext = React.createContext<IRootMenuContext>({
  overrides: {},
});

export const FloatingDropdownMenu = (props: IFloatingDropdownMenuOverrides) => {
  const { items, buttonComponent, onClick, overrides } = props;
  const contextValue = {
    overrides,
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem label={buttonComponent}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </RootMenuContext.Provider>
  );
};

export const FloatingContextMenu = (props: any) => {
  const { items, onClick, menuProps, closeContextMenu, overrides } = props;

  if (!menuProps.visible) return null;

  const contextValue = {
    overrides,
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <div ref={menuProps.ref} style={contextMenuRootStyle(menuProps)}>
        <MultiLevelMenuItem label="" closeContextMenu={closeContextMenu}>
          <RecursiveSubMenu items={items} onClick={onClick} />
        </MultiLevelMenuItem>
      </div>
    </RootMenuContext.Provider>
  );
};

export const FloatingListMenu = (props: IFloatingListOverrides) => {
  const { items, onClick, overrides } = props;

  const contextValue = {
    standaloneList: true,
    overrides,
  };

  return (
    <RootMenuContext.Provider value={contextValue}>
      <MultiLevelMenuItem label="">
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenuItem>
    </RootMenuContext.Provider>
  );
};

const RecursiveSubMenu = (props: any) => {
  const { items, onClick } = props;

  return (
    <>
      {items?.map((item, index) => {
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
