import React, { useState, useEffect, Component, FC } from 'react';
import PropTypes from 'prop-types';
import { ISmartProps, ISmartState } from '../types';
import { withPermissionsProps } from '../../../hoc';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocDossierInput: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option.
 */
export class DocDossierInput extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		closeOnSelect: true,
		disabled: false,
		error: false,
		positive: false,
		isLoading: false,
		placeholder: '',
		required: false,
		size: 'default',
		allowed: true,
		displayMode: 0,
		denied: null,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * A11y properties
	 * Sets the aria-label attribute.
	 */
	'aria-label': string;
	/**
	 * A11y properties :: ...
	 */
	'aria-errormessage': string;
	/**
	 * A11y properties
	 * Sets the aria-describedby attribute.
	 */
	'aria-describedby': string;
	/**
	 * A11y properties
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby': string;
	/**
	 * Perissions
	 * ...
	 */
	allowed: boolean;
	/**
	 * Perissions
	 * ...
	 */
	displayMode: 0 | 1;
	/**
	 * Perissions
	 * ...
	 */
	denied: any;
	/**
	 * Visual aspect properties
	 * Defines if the control is in error state.
	 */
	error: boolean;
	/**
	 * Visual aspect properties
	 * Defines if the control is in positive state.
	 */
	positive: boolean;
	/**
	 * Visual aspect properties
	 * Sets the placeholder.
	 */
	placeholder: React.ReactNode | string;
	/**
	 * Visual aspect properties
	 * Defines the size (scale) of dropdown menu items. See the Menu component API.
	 */
	size: 'default' | 'compact' | 'large' | null | undefined;
	/**
	 * Defines if the select value can be cleared. If true a clear icon is rendered when a value is set.
	 */
	clearable: boolean;
	/**
	 * Defines if the menu closes after a selection if made.
	 */
	closeOnSelect: boolean;
	/**
	 * Defines if the control is disabled.
	 */
	disabled: boolean;
	/**
	 * A custom method to filter options to be displayed in the dropdown.
	 * Type: (_options: []) => _options,
	 */
	filterOptions: (_options: []) => any;
	/**
	 * Defines if currently selected options are filtered out in the dropdown options. Only for `multi` select.
	 */
	filterOutSelected: boolean;
	/**
	 * A custom method to get a display value for a dropdown option.
	 * Type: ({option}) => option.label
	 */
	getOptionLabel: ({ option: any }: any) => any;
	/**
	 * A custom method to get a display value for a selected option.
	 * Type: ({option}) => option.label
	 */
	getValueLabel: ({ option: any }: any) => any;
	/**
	 * Sets the id attribute of the internal input element. Allows for usage with labels.
	 */
	id: string;
	/**
	 * Defines if the select is in a loading (async) state.
	 */
	isLoading: boolean;
	/**
	 * Defines an option key name for a default label value.
	 */
	labelKey: string;
	/**
	 * If true, opens the dropdown when the select mounts.
	 */
	startOpen: boolean;
	/**
	 * Sets max height of the dropdown list.
	 */
	maxDropdownHeight: string;
	/**
	 * Message to be displayed if no options is found for a search query.
	 * Type: ReactNode
	 */
	noResultsMsg: React.ReactNode;
	/**
	 * Status events
	 * Called the onBlur event triggers.
	 * Type: (_e: Event) => any
	 */
	onBlur: (_e: Event) => any;
	/**
	 * Defines if the input value is reset to an empty string when a blur event happens on the select.
	 */
	onBlurResetsInput: boolean;
	/**
	 * Change handler of the select to be called when a value is changed.
	 * Type: (_params: any) => any,
	 */
	onChange: (_params: any) => any;
	/**
	 * Called the onFocus event triggers.
	 * Type: (_e: Event) => React.FocusEventHandler<HTMLElement>
	 */
	onFocus: (_e: Event) => React.FocusEventHandler<HTMLElement>;
	/**
	 * Change handler of the search input.
	 * Type: (_e: Event) => React.FormEventHandler<HTMLInputElement>,
	 */
	onInputChange: (_e: Event) => React.FormEventHandler<HTMLInputElement>;
	/**
	 * A function that is called when the dropdown opens.
	 * Type: () => any,
	 */
	onOpen: () => any;
	/**
	 * A function that is called when the dropdown closes.
	 * Type: () => any,
	 */
	onClose: () => any;
	/**
	 * Options to be displayed in the dropdown. If an option has a disabled prop value set to true it will be rendered as a disabled option in the dropdown.
	 */
	options: any[];
	/**
	 * Defines if the select field is required to have a selection.
	 */
	required: boolean;
	/**
	 * A current selected value(s). If a selected value has a clearableValue prop set to true it will be rendered as a disabled selected option that can't be cleared.
	 */
	value: any[];
	/**
	 * Defines a key name for an option's unique identifier value. The value of the 'valueKey' prop is used to identify what options are selected or removed from the selection, it also used for default filtering out the selected options from the dropdown list.
	 */
	valueKey: string;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}

export default DocDossierInput;
