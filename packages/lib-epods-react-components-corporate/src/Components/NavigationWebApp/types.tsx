import React from 'react';
import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  isMenuOpen: boolean;
  toggleMenu: (e) => void;
  // isExpanded?: boolean;
  // isUtilitiesPanelOpen?: boolean;
  // setIsUtilitiesPanelOpen: (e) => void;
  // contract: () => void;
  navigation?: NavigationItemType[];
  languages?: NavigationItemType[];
  navigationUtilitiesList?: UtilitiesListItem[];
  navigationUtilitiesContent?: UtilitiesContent[];
  // selectedUtility?: string;
  // resetSelectedUtility?: () => void;
} & React.ComponentPropsWithRef<'div'>;

type UtilitiesListItem = {
  icon: string;
  label: string;
  name: string;
};
type UtilitiesContent = {
  utilityName: string;
  utilityContent: () => React.JSX.Element;
};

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
