import React, { useState, useEffect, Component, FC } from 'react';
import PropTypes from 'prop-types';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocDropdown: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocDropdown extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		autoFocus: false,
		backspaceRemoves: false,
		clearable: false,
		closeOnSelect: true,
		creatable: false,
		deleteRemoves: true,
		disabled: false,
		error: false,
		positive: false,
		escapeClearsValue: true,
		isLoading: false,
		startOpen: false,
		multi: false,
		placeholder: '',
		required: false,
		searchable: false,
		size: 'default',
		type: 'select',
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
	 * Sets the aria-label attribute.
	 */
	'aria-label': string;
	/**
	 * A11y properties :: ...
	 */
	'aria-errormessage': string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-describedby': string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby': string;
	/**
	 * Configurations for the dropdown
	 */
	preset?: 'select' | 'combo' | 'multi-tags' | 'multi' | 'creatable';
	/**
	 * Define whether there are permissions to see a view
	 */
	allowed: boolean;
	/**
	 * How to the component is rendered if not allowed: 0 disabled, 1: hidden, 2: render the ReactNode defined in the property denied
	 */
	displayMode: 0 | 1 | 2;
	/**
	 * Alternative component to be displayed if displayMode = 2 and allowed = false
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
	 * Defines if select element is focused on the first mount.
	 */
	autoFocus: boolean;
	/**
	 * Defines if options can be removed by pressing backspace.
	 */
	backspaceRemoves: boolean;
	/**
	 * Defines if the select value can be cleared. If true a clear icon is rendered when a value is set.
	 */
	clearable: boolean;
	/**
	 * Defines if the menu closes after a selection if made.
	 */
	closeOnSelect: boolean;
	/**
	 * Defines if new options can be created along with choosing existing options.
	 */
	creatable: boolean;
	/**
	 * Defines if options can be removed by pressing backspace.
	 */
	deleteRemoves: boolean;
	/**
	 * Defines if the control is disabled.
	 */
	disabled: boolean;
	/**
	 * Defines if the value is cleared when escape is pressed and the dropdown is closed.
	 */
	escapeClearsValue: boolean;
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
	 * Where to mount the popover.
	 * Type: ref
	 */
	mountNode: any;
	/**
	 * Defines if multiple options can be selected.
	 */
	multi: boolean;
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
	 * Defines if the input value is reset to an empty string when dropdown is closed.
	 */
	onCloseResetsInput: boolean;
	/**
	 * Defines if the input value is reset to an empty string when a selection is made.
	 */
	onSelectResetsInput: boolean;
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
	 * Defines if the dropdown opens on a click event on the select.
	 */
	openOnClick: boolean;
	/**
	 * Options to be displayed in the dropdown. If an option has a disabled prop value set to true it will be rendered as a disabled option in the dropdown.
	 */
	options: any[];
	/**
	 * Defines if the select field is required to have a selection.
	 */
	required: boolean;
	/**
	 * Defines if the search functionality is enabled.
	 */
	searchable: boolean;
	/**
	 * Defines type of the component to be in a select or search mode. When set to TYPE.search the search icon is rendered on the left and the select arrow icon is not rendered.
	 */
	type: 'select' | 'search';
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
}

export default DocDropdown;
