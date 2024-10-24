import React from 'react';
import { MultiLevelMenuItem } from './viewMultiLevelMenuItem';
import { MenuItem } from './Components/viewSingleMenuItem';
import { PopoverSeparator } from './Components/PopoverListItem';
import { contextMenuRootStyle } from './styles';

export const MenuContext = React.createContext<{
  getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
  activeIndex: number | null;
  setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
  setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
}>({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => { },
  setHasFocusInside: () => { },
  isOpen: false,
});

export const FloatingDropdownMenu = (props: any) => {
  const { items, buttonComponent, onClick } = props;

  return (
    <MultiLevelMenuItem label={buttonComponent}>
      <RecursiveSubMenu items={items} onClick={onClick} />
    </MultiLevelMenuItem>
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
          return <MenuItem key={`item-${index}`} label={item.label} icon={item.icon} onClick={onClick} item={item} />;
        }
      })}
    </>
  );
};
