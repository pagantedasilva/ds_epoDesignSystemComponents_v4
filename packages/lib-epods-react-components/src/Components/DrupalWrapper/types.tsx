import { ReactNode } from 'react';

export interface SideNavItem {
  id: string | number;
  children: ReactNode;
  onClick: () => void;
  items?: Omit<SideNavItem, 'items'>[]; // For now we want to limit to two levels [0, 1]
}

export interface DrupalWrapperProps {
  active: TActiveURL;
  sideNavigation?: TSideNavigation;
  children?: ReactNode;
  analyticsURL?: string;
}
export type TSideNavigation = { navigationItems: SideNavItem[]; activeItemId: string | number };
export type TActiveURL = 'components' | 'guidelines' | 'accessibility' | 'resources' | 'about' | 'analytics';
