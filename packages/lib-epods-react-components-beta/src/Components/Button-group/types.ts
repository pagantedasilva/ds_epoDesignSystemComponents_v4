import { ButtonGroupProps } from 'baseui/button-group';
import { SpacingProp } from '../../Utilities/types/SharedProps';

export interface ISmartState {}

export interface CustomKind {
	primary: 'primary';
	secondary: 'secondary';
	tertiary: 'tertiary';
	toggle: 'toggle';
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	children?: any;
	endEnhancer?: (e?: any) => void;
	ariaLabel?: string;
	className?: string;
	name?: string;
	labeled?: boolean;
	theme?: Exclude<keyof CustomKind, 'minimal'>;
	onClick?: (e?: any, index?: any) => void;
}

type ISharedExternalProps = Omit<ButtonGroupProps, 'kind'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
