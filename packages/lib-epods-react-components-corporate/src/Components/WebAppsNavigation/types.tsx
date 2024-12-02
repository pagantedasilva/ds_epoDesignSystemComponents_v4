import React from 'react';
import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  isInitiallyCollapsed?: boolean;
  selectedLanguageLabel: string;
  isMenuOpenOrExpanded: boolean;
  toggleMenu: (e) => void;
  navigation?: NavigationItemType[];
  languages?: NavigationItemType[];
  navigationUtilitiesList?: UtilitiesListItem[];
  navigationUtilitiesContent?: UtilitiesContent[];
} & React.ComponentPropsWithRef<'div'>;

export type UtilitiesListItem = {
  icon: string;
  label: string;
  name: string;
  selectedLanguageShortLabel?: string;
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
