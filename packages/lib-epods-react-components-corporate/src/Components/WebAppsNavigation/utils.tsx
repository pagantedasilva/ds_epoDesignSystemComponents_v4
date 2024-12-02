import { NavigationItemType } from '../NavigationItem/types';
import { LinkedListItemType } from './types';

export const convertToLinkedList = (arr: NavigationItemType[], parentId: string = ''): LinkedListItemType[] => {
  const result: LinkedListItemType[] = [];
  let idCounter = 1;

  function recurse(items: NavigationItemType[], parentId: string): string[] {
    const childrenIds: string[] = [];

    items.forEach((item) => {
      const id = parentId ? `${parentId}.${idCounter}` : `${idCounter}`;
      idCounter++;

      const newItem: LinkedListItemType = {
        id: id,
        icon: item.icon || '',
        label: item.label,
        click: item.click || (() => {}),
        parent: parentId,
        children: item.submenu ? [] : '',
        badge: item.badge ?? '',
      };

      childrenIds.push(id);

      if (item.submenu) {
        const children = recurse(item.submenu, id);
        newItem.children = children;
      }

      result.push(newItem);
    });

    return childrenIds;
  }

  recurse(arr, parentId);
  return result;
};

export const getParent = (id) => {
  const parts = id.split('.');

  if (parts.length < 2) {
    return null;
  }

  const parent = parts.slice(0, -1).join('.');

  return parent;
};
