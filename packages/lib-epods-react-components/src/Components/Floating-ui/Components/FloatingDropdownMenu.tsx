import React from 'react';
import { MultiLevelMenu, MenuItem } from './FloatingPopovers';
import { PopoverSeparator } from './PopoverListItem';
import { contextMenuRootStyle } from './styles';

export const FloatingDropdownMenu = (props: any) => {
  const { items, buttonComponent, onClick } = props;

  return (
    <MultiLevelMenu label={buttonComponent}>
      <RecursiveSubMenu items={items} onClick={onClick} />
    </MultiLevelMenu>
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
      <MultiLevelMenu label="" closeContextMenu={closeContextMenu}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </MultiLevelMenu>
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
            <MultiLevelMenu key={`submenu-${index}`} label={item.label} icon={item.icon}>
              <RecursiveSubMenu items={item.subList} onClick={onClick} />
            </MultiLevelMenu>
          );
        } else {
          return <MenuItem key={`item-${index}`} label={item.label} icon={item.icon} onClick={onClick} item={item} />;
        }
      })}
    </>
  );
};
