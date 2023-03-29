import { StatefulPanelProps } from 'baseui/accordion';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	/**
	 * Title for the header
	 */
	title?: ReactNode;
	/**
	 * Set the status of the panel.
	 */
	expanded?: boolean;
	/**
	 * Sets the tabindex attribute of the header element
	 */
	tabIndex?: any;
	/**
	 * Object for adding properties into the header element
	 */
	'header-props'?: object;
	/**
	 * Wraps the panel as a LI item
	 */
	accordionList?: boolean;
	/**
	 * Truncates the header text with ellipsis
	 */
	headerEllipsis?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	hideSeparator?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	hideShadow?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	hideBorder?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	hideBorderTop?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	hideBorderBottom?: boolean;
	/**
	 * Hide the vertical spacing between the header and the body
	 */
	hideVerticalSpacing?: boolean;
	/**
	 * Hide the horizontal spacing for the selected container
	 */
	hideHorizontalSpacing?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	rounded?:
		| 'rounded'
		| 'rounded-sm'
		| 'rounded-lg'
		| 'rounded-0'
		| 'rounded-first'
		| 'rounded-sm-first'
		| 'rounded-lg-first'
		| 'rounded-last'
		| 'rounded-sm-last'
		| 'rounded-lg-last';
	/**
	 * Hide the separator between the header and the body
	 */
	theme?: 'default' | 'neutral' | 'positive' | 'negative' | 'info' | 'warning' | 'phantom';
	/**
	 * Hide the separator between the header and the body
	 */
	chevronPlacement?: 'left' | 'right';
	/**
	 * Sets the size density for the panel
	 */
	size?: 'large' | 'default' | 'compact' | 'mini' | string | undefined;
	/**
	 * Set the header background color
	 */
	headerBackground?: string;
	/**
	 * Set the header background color
	 */
	contentBackground?: string;
	/**
	 * Set the header background color
	 */
	cardBackground?: string;
	/**
	 * Set a panel as the second level panel
	 */
	secondLevel?: boolean;
	/**
	 * Set a content background to transparent
	 */
	transparentContent?: boolean;
}

type ISharedExternalProps = StatefulPanelProps; //AccordionProps & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
// exported because of STORYBOOK
export interface ISmartOwnStateToDummyProps {
	status?: boolean;
}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

// exported because of STORYBOOK
export interface IDummyOwnProps {
	rootref?: any;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
