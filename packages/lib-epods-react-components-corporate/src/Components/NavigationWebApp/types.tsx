import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  isExpanded?: boolean;
  setIsExpanded: (e) => void;
  contract: () => void;
  navigation?: NavigationItemType[];
  languages?: NavigationItemType[];
} & React.ComponentPropsWithRef<'div'>;

export type LinkedListItemType = {
  id: string;
  icon: string;
  label: string;
  to: string;
  parent: string;
  children: string[] | '';
  badge?: string;
  isActive?: boolean;
};
