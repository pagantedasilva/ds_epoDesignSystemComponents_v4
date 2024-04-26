export interface SideNavItem {
	id: string | number;
	label: string;
	onClick: () => any;
	items?: SideNavItem[];
}

export type TActiveURL = 'components' | 'guidelines' | 'accessibility' | 'resources' | 'about' | 'analytics';
