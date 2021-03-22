import { TagProps, VARIANT } from 'baseui/tag';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

// export const Palette = Object.freeze(ColorPalette);

// export type ColorPaletteT = $Values<typeof Palette>;

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	variant?: Exclude<keyof VARIANT, 'light'>;
	customColor?: string;
	textColor?: string;
	actionHoverColor?: string;
	actionIconColor?: string;
	actionActiveColor?: string;
	className?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<TagProps, 'kind' & 'color'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps; //ISharedExternalProps - & React.ComponentPropsWithRef<'span'>

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
