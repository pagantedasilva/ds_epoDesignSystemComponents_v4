export interface MenuItemProps {
	children?: JSX.Element;
	attributes?: React.HTMLAttributes<HTMLDivElement>;
	data?: Object;
	disabled?: boolean;
	divider?: boolean;
	preventClose?: boolean;
	onClick?: (props: any) => void | Function;
}

// Dummy and Smart shared props
export interface ISharedOwnProps {}

type ISharedProps = ISharedOwnProps; //& ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export interface ISmartState {}
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
}
