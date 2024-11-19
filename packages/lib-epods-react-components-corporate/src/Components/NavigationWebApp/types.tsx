import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  isOpenOrExpanded: boolean;
  setIsOpenOrExpanded: (e) => void;
  // isExpanded?: boolean;
  // isUtilitiesPanelOpen?: boolean;
  // setIsUtilitiesPanelOpen: (e) => void;
  // contract: () => void;
  navigation?: NavigationItemType[];
  languages?: NavigationItemType[];
  navigationUtilitiesMenu?: React.ReactNode;
  navigationUtilitiesContent?: React.ReactNode;
  selectedUtility?: string;
  resetSelectedUtility?: () => void;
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
