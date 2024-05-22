import { ReactNode } from 'react';

export interface SideNavItem {
	id: string | number;
	children: ReactNode;
	onClick: () => void;
	isActive: boolean;
	items?: SideNavItem[];
}

export interface DrupalWrapperProps {
	active: TActiveURL;
	sideNavigation?: SideNavItem[];
	children?: ReactNode;
}

export type TActiveURL = 'components' | 'guidelines' | 'accessibility' | 'resources' | 'about' | 'analytics';
