import { ButtonGroupProps, StatefulButtonGroupProps } from 'baseui/button-group';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface CustomKind {
	primary: 'primary';
	secondary: 'secondary';
	tertiary: 'tertiary';
	toggle: 'toggle';
	'tertiary-phantom': 'tertiary-phantom';
	'toggle-phantom': 'toggle-phantom';
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ---------------------------------
 */
export interface ISharedOwnProps {
	/**
	 * Buttons within the group
	 */
	children: any;
	/**
	 * Defines the variant of the component
	 */
	theme?: Exclude<keyof CustomKind, 'minimal'>;
	/**
	 * Defines a gap between buttons
	 */
	columnGap?: string;
	/**
	 * Defines a gap between buttons
	 */
	disableKeyboardSupport?: boolean;
	initialState?: { selected: number | number[] };
	orientation?: 'vertical' | 'horizontal';
	hideLabel?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<Omit<React.ComponentProps<'div'>, 'onClick'>, 'ref'> &
	Omit<Omit<ButtonGroupProps, 'kind'>, 'children'>;

type ISharedProps = ISharedOwnProps & BaseCustomProps;
//& Omit<Omit<Omit<React.ComponentProps<'div'>, 'onClick'>, 'size'>, 'ref'>; //ISharedExternalProps

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;

/* export interface InitialState {
	selected: number | number[];
  }
  
  export interface State {
	selected: number[];
  }
  
  export type StatefulButtonGroupProps = ISmartProps & {
	initialState?: InitialState;
	stateReducer?: (
	  stateType: {
		change: 'change';
	  },
	  nextState: State,
	  currentState: State,
	) => State;
  }
 */

export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {
	viewref?: any;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
