import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  isExpanded?: boolean;
  setIsExpanded: (e) => void;
  contract: () => void;
  navigation?: NavigationItemType[];
  languages?: NavigationItemType[];
  navigationUtilitiesMenu?: React.ReactNode;
  navigationUtilitiesContent?: React.ReactNode;
  selectedUtility?: string;
  resetSelectedUtility? : () => void;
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

export type LanguageType = {
  shortLabel: string,
  id: string,
  label: string,
};

export type UserActionType = {
  icon?: string;
  label: string;
  to: string;
  badge?: string;
};
export type AppType = {
  icon?: string;
  label: string;
  to: string;
  badge?: string;
};