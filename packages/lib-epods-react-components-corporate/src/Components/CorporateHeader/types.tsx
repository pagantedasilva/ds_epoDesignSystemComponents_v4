export type CorporateHeaderStandardProps = {
	children?: React.ReactNode;
	overrides?: {
		style?: object;
	};
} & React.ComponentPropsWithRef<any>;

export type MenuItemProps = {
	hideInMenu?: boolean;
} & React.ComponentProps<'div'>;
