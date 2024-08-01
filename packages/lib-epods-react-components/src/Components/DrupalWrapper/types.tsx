import { ReactNode } from 'react';

export interface SideNavItem {
  id: string | number;
  children: ReactNode;
  onClick: () => void;
  items?: SideNavItem[];
}

export interface DrupalWrapperProps {
  active: TActiveURL;
  sideNavigation?: TSideNavigation;
  children?: ReactNode;
}
export type TSideNavigation = { navigationItems: SideNavItem[]; activeItemId: string | number };
export type TActiveURL = 'components' | 'guidelines' | 'accessibility' | 'resources' | 'about' | 'analytics';
