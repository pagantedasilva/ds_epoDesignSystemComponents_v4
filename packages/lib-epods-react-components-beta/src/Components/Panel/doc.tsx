import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocTextArea: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocPanel extends Component<IPropTypes<any>, ISmartState> {
	static defaultProps = {
		autoFocus: false,
	};

	render() {
		return <></>;
	}
}

/* 
children: React.ReactNode;
disabled?: boolean;
key?: React.Key;
onChange?: (args: {expanded: boolean}) => any;
onClick?: (e: Event) => any;
onKeyDown?: (e: KeyboardEvent) => any;
overrides?: PanelOverrides<SharedProps>;
title?: React.ReactNode;
renderPanelContent?: boolean;
renderAll?: boolean;



initialState?: PanelState;
onChange?: (args: {expanded: boolean}) => any;
stateReducer?: StateReducer<PanelState>;


expanded?: boolean

 */

interface IPropTypes<T> {
	/**
	 * Sets the aria-label attribute.
	 */
	'aria-label'?: string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-describedby'?: string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby'?: string;
	/**
	 * Perissions
	 */
	allowed?: boolean;
	/**
	 * Perissions
	 */
	displayMode?: 0 | 1;
	/**
	 * Perissions
	 */
	denied?: any;
	/**
	 * Defines if the control is in error state.
	 */
	error?: boolean;
	/**
	 * Defines if the control is in positive state.
	 */
	positive?: boolean;
	/**
	 * Sets the placeholder.
	 */
	placeholder?: string;
	/**
	 * Defines the size (scale) of dropdown menu items. See the Menu component API.
	 */
	size?: 'default' | 'compact' | 'large' | null | undefined; // SIZE[keyof SIZE];
	/**
	 * Defines if select element is focused on the first mount.
	 */
	autoFocus?: boolean;
	/**
	 * If true, adds a clear value icon button to the end of the input container.
	 */
	clearable?: boolean;
	/**
	 * Renders component in disabled state.
	 */
	disabled?: boolean;
	/**
	 * Id attribute value to be added to the input element and as a label's for attribute value.
	 */
	id?: string;
	/**
	 * A regex that is used to validate the value of the input on form submission.
	 */
	pattern?: string;
	/**
	 * A ref to access an input element.
	 */
	inputRef?: React.Ref<T>;
	/**
	 * Name attribute.
	 */
	name?: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur?: React.FocusEventHandler<T>;
	/**
	 * Called when input value is changed.
	 */
	onChange?: React.FormEventHandler<T>;
	/**
	 * Called the onKeyDown event triggers.
	 */
	onKeyDown?: React.KeyboardEventHandler<T>;
	/**
	 * Called the onKeyPress event triggers.
	 */
	onKeyPress?: React.KeyboardEventHandler<T>;
	/**
	 * Called the onKeyUp event triggers.
	 */
	onKeyUp?: React.KeyboardEventHandler<T>;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus?: React.FocusEventHandler<T>;
	/**
	 * Renders component in required state.
	 */
	required?: boolean;
	/**
	 * Input value attribute.
	 */
	value?: string | number;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
	/**
	 * A11y properties :: ...
	 */
	// 'aria-errormessage'?: string;
	/**
	 *
	 */
	// type?: string;
	/**
	 * Defines styles for inputs that are grouped with other controls.
	 */
	// adjoined?: ADJOINED[keyof ADJOINED];
	/**
	 *
	 */
	// rows?: number;
	/**
	 *
	 */
	// min?: number;
	/**
	 *
	 */
	// max?: number;
	/**
	 *
	 */
	// inputMode?: string;
}

export default DocPanel;
