import { ReactElement } from 'react';

export type CorporateHeaderStandardProps = {
	children?: React.ReactNode;
	overrides?: {
		style?: object;
	};
} & React.ComponentPropsWithRef<any>;

export type MenuItemProps = {
	hideInMenu?: boolean;
} & React.ComponentProps<'div'>;

export type NavigationItemProps = {
	value?: string;
	notification?: number;
} & React.ComponentProps<'div'>;

export type LogoSectionProps = CorporateHeaderStandardProps & {
	value?: string;
} & React.ComponentProps<'div'>;

export type CorporateHeaderNavigationItemProps = CorporateHeaderStandardProps & NavigationItemProps;

export type CorporateHeaderNavigationItemViewProps = {
	value?: string;
	hasChildren?: boolean;
	isSelected?: boolean;
	isPrevious?: boolean;
	notification?: number;
	onClick?: () => void;
} & React.ComponentProps<'div'>;

export type CorporateHeaderNavigationItemTabProps = {
	originalProps?: CorporateHeaderNavigationItemProps;
} & React.ComponentProps<'div'>;

export type CorporateHeaderSearchProps = {
	placeholder?: string;
	onInputChange?: (query) => void;
	onSearchEnter?: (query) => void;
} & React.ComponentPropsWithRef<any>;

export type CorporateHeaderSearchDropdownProps = {
	children:
		| ReactElement<CorporateHeaderSearchDropdownOptionProps>
		| ReactElement<CorporateHeaderSearchDropdownOptionProps>[];
	onSelect?: (value) => void;
} & React.ComponentProps<'div'>;

export type CorporateHeaderSearchDropdownOptionProps = {
	children: React.ReactNode;
	value?: string;
	key?: string;
} & React.ComponentProps<'option'>;
