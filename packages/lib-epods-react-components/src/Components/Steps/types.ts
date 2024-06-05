import { MenuItem } from 'primereact/menuitem';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

interface VariantsProps {}

interface StepsSelectParams {
	originalEvent: React.SyntheticEvent;
	item: MenuItem;
	index: number;
}

export interface ISharedOwnProps {
	/**
	 * Unique identifier of the element.
	 */
	id?: string;
	/**
	 * An array of menuitems.
	 */
	// model: MenuItem[];
	/**
	 * Index of the active item.
	 */
	activeIndex?: number;
	/**
	 * State function as a prop.
	 */
	setActiveIndex?: ((e: StepsSelectParams) => void);
	/**
	 * Whether the items are clickable or not.
	 */
	readOnly?: boolean;
	/**
	 * Inline style of the component.
	 */
	style?: string;
	/**
	 * Style class of the component.
	 */
	className?: string;
	/**
	 * Callback to invoke when the new step is selected.
	 */
	onSelect?: (e: StepsSelectParams) => void;
	/**
	 * Unique identifier for test purposes.
	 */
	testId?: string;
	/**
	 * Defines the variant of the component
	 */
	variant?: 'circle-number' | 'square-number' | 'square-icon';

	ref?: React.MutableRefObject<HTMLButtonElement>;
	/**
	 * Defines the customizable icon
	 */
	defaultIcon?: string;
	defaultLabels?: string;
	/**
	 * Defines the icons and labels of the steps
	 */
	customLabels?: string;
	customIcons?: string;
	itemsIcons?: string[];
	itemsLabels?: string[];
}

export type ISharedProps = ISharedOwnProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps & BaseCustomProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
