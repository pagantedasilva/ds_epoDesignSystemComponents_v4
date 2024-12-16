import React from 'react';
import { NavigationItemType } from '../NavigationItem/types';

export type NavigationPanelProps = {
  isInitiallyCollapsed?: boolean;
  isMenuOpenOrExpanded: boolean;
  toggleMenu: (menuOpenOrClose: boolean) => void;
  navigation?: NavigationItemType[];
  navigationUtilitiesList?: UtilitiesListItem[];
  navigationUtilitiesContent?: UtilitiesContent[];
  webAppsHeaderRef?: React.RefObject<HTMLDivElement>;
  backButtonText?: string;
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
  click: () => void;
  parent: string;
  children: string[] | '';
  badge?: string;
  isActive?: boolean;
};
