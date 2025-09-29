import React, { MouseEventHandler } from 'react';
import { Menu, MenuItem } from './FloatingPopovers';
import { PopoverSeparator } from './PopoverListItem';
import { TRecursiveSubMenuProps } from '../types';

export const FloatingDropdownMenu = (props: any) => {
  const { items, buttonComponent, onClick } = props;

  return (
    <Menu label={buttonComponent}>
      <RecursiveSubMenu items={items} onClick={onClick} />
    </Menu>
  );
};

export const FloatingContextMenu = (props: any) => {
  const { items, onClick, menuProps, closeContextMenu } = props;

  if (!menuProps.visible) return null;

  return (
    <div
      ref={menuProps.ref}
      style={{
        position: 'absolute',
        top: menuProps.anchorPoint.y,
        left: menuProps.anchorPoint.x - 60, // TODO: Fix hardcoded coordinates
        height: '0px',
        width: '0px',
      }}
    >
      <Menu label="" closeContextMenu={closeContextMenu}>
        <RecursiveSubMenu items={items} onClick={onClick} />
      </Menu>
    </div>
  );
};

const RecursiveSubMenu = (props: TRecursiveSubMenuProps) => {
  const { items, onClick } = props;

  return (
    <>
      {items?.map((item, index) => {
        if ('separator' in item) {
          return <PopoverSeparator key={`separator-${index}`} />;
        }

        if (item.subList) {
          return (
            <Menu key={`submenu-${index}`} label={item.label as string} icon={item.icon}>
              <RecursiveSubMenu items={item.subList} onClick={onClick} />
            </Menu>
          );
        }

        return (
          <MenuItem
            key={`item-${index}`}
            label={item.label as string}
            icon={typeof item.icon === 'string' ? item.icon : undefined}
            onClick={onClick as (() => void) & MouseEventHandler<HTMLButtonElement>}
            item={item}
          />
        );
      })}
    </>
  );
};
