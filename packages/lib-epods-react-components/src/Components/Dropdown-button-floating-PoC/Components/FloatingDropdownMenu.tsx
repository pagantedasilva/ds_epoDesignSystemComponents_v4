import React from 'react';
import { Menu, MenuItem } from './FloatingPopovers';
import { PopoverSeparator } from './PopoverListItem';

export const FloatingDropdownMenu = (props: any) => {
  const { items, buttonComponent, onClick } = props;

  return (
    <Menu label={buttonComponent}>
      <RecursiveSubMenu items={items} onClick={onClick} />
    </Menu>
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
            <Menu key={`submenu-${index}`} label={item.label} icon={item.icon}>
              <RecursiveSubMenu items={item.subList} onClick={onClick} />
            </Menu>
          );
        } else {
          return <MenuItem key={`item-${index}`} label={item.label} icon={item.icon} onClick={onClick} item={item} />;
        }
      })}
    </>
  );
};
