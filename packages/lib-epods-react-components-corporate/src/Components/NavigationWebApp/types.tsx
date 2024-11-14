import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  theme?: 'primary' | 'secondary';
  overlay?: boolean;
  isExpanded?: boolean;
  contract: () => void;
  navigation?: NavigationItemType[];
  languages?: NavigationItemType[];
  setIsExpanded: (e) => void;
  utilitiesSection?: React.ReactNode;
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
