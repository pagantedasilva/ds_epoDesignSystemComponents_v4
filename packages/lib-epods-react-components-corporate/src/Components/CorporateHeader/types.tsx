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
} & React.ComponentProps<'div'>;

export type CorporateHeaderNavigationItemProps = CorporateHeaderStandardProps & NavigationItemProps;

export type CorporateHeaderNavigationItemViewProps = {
	value?: string;
	hasChildren: boolean;
	isSelected: boolean;
	onClick: () => void;
} & React.ComponentProps<'div'>;

export type CorporateHeaderNavigationItemTabProps = {
	originalProps?: CorporateHeaderNavigationItemProps;
} & React.ComponentProps<'div'>;
