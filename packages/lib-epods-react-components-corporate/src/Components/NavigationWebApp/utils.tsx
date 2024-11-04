import { NavigationItemType } from '../NavigationItem/types';

export const convertToLinkedList = (arr: NavigationItemType[], parentId: string = ''): NavigationItemType[] => {
  const result: NavigationItemType[] = [];
  let idCounter = 1;

  function recurse(items: NavigationItemType[], parentId: string): NavigationItemType[] {
    const childrenIds: string[] = [];

    items.forEach((item) => {
      const id = parentId ? `${parentId}.${idCounter}` : `${idCounter}`;
      idCounter++;

      const newItem: NavigationItemType = {
        id: id,
        icon: item.icon,
        label: item.label,
        to: item.to || '',
        parent: parentId,
        children: item.submenu ? [] : '',
      };

      childrenIds.push(id);

      if (item.submenu) {
        const children = recurse(item.submenu, id);
        newItem.children = children.map((child) => child.id);
      }

      result.push(newItem);
    });

    return result.filter((item) => childrenIds.includes(item.id));
  }

  recurse(arr, parentId);
  return result;
};
