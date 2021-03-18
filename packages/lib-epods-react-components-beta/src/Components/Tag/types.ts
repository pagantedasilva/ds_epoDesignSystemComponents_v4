import { TagProps, VARIANT } from 'baseui/tag';
import { SpacingProp } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	variant?: Exclude<keyof VARIANT, 'light'>;
	textColor?: string;
	actionHoverColor?: string;
	iconActionColor?: string;
	className?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<TagProps, 'kind'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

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
