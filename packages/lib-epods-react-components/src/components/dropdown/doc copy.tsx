import React, { Component } from 'react';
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
export class DocDropdown extends Component<PropsType, ISmartState> {
	static propTypes = {
		/**
		 * A11y properties
		 * Sets the aria-label attribute.
		 */
		'aria-label': PropTypes.string,
		/**
		 * A11y properties :: ...
		 */
		'aria-errormessage': PropTypes.string,
		/**
		 * A11y properties
		 * Sets the aria-describedby attribute.
		 */
		'aria-describedby': PropTypes.string,
		/**
		 * A11y properties
		 * Sets the aria-describedby attribute.
		 */
		'aria-labelledby': PropTypes.string,
		/**
		 * Perissions
		 * ...
		 */
		allowed: PropTypes.bool,
		/**
		 * Perissions
		 * ...
		 */
		displayMode: PropTypes.oneOf([0, 1]),
		/**
		 * Perissions
		 * ...
		 */
		denied: PropTypes.any,
		/**
		 * Visual aspect properties
		 * Defines if the control is in error state.
		 */
		error: PropTypes.bool,
		/**
		 * Visual aspect properties
		 * Defines if the control is in positive state.
		 */
		positive: PropTypes.bool,
		/**
		 * Visual aspect properties
		 * Sets the placeholder.
		 * Type: React.ReactNode
		 */
		placeholder: PropTypes.node || PropTypes.string,
		/**
		 * Visual aspect properties
		 * Defines the size (scale) of dropdown menu items. See the Menu component API.
		 */
		size: PropTypes.oneOf(['default', 'compact', 'large', null, undefined]),
		/**
		 * Defines if select element is focused on the first mount.
		 */
		autoFocus: PropTypes.bool,
		/**
		 * Defines if options can be removed by pressing backspace.
		 */
		backspaceRemoves: PropTypes.bool,
		/**
		 * Defines if the select value can be cleared. If true a clear icon is rendered when a value is set.
		 */
		clearable: PropTypes.bool,
		/**
		 * Defines if the menu closes after a selection if made.
		 */
		closeOnSelect: PropTypes.bool,
		/**
		 * Defines if new options can be created along with choosing existing options.
		 */
		creatable: PropTypes.bool,
		/**
		 * Defines if options can be removed by pressing backspace.
		 */
		deleteRemoves: PropTypes.bool,
		/**
		 * Defines if the control is disabled.
		 */
		disabled: PropTypes.bool,
		/**
		 * Defines if the value is cleared when escape is pressed and the dropdown is closed.
		 */
		escapeClearsValue: PropTypes.bool,
		/**
		 * A custom method to filter options to be displayed in the dropdown.
		 * Type: (_options: []) => _options,
		 */
		filterOptions: PropTypes.func,
		/**
		 * Defines if currently selected options are filtered out in the dropdown options. Only for `multi` select.
		 */
		filterOutSelected: PropTypes.bool,
		/**
		 * A custom method to get a display value for a dropdown option.
		 */
		getOptionLabel: ({ option }: any) => option.label,
		/**
		 * A custom method to get a display value for a selected option.
		 */
		getValueLabel: ({ option }: any) => option.label,
		/**
		 * Sets the id attribute of the internal input element. Allows for usage with labels.
		 */
		id: PropTypes.string,
		/**
		 * Defines if the select is in a loading (async) state.
		 */
		isLoading: PropTypes.bool,
		/**
		 * Defines an option key name for a default label value.
		 */
		labelKey: PropTypes.string,
		/**
		 * If true, opens the dropdown when the select mounts.
		 */
		startOpen: PropTypes.bool,
		/**
		 * Sets max height of the dropdown list.
		 */
		maxDropdownHeight: PropTypes.string,
		/**
		 * Where to mount the popover.
		 * Type: ref
		 */
		mountNode: PropTypes.any,
		/**
		 * Defines if multiple options can be selected.
		 */
		multi: PropTypes.bool,
		/**
		 * Message to be displayed if no options is found for a search query.
		 * Type: ReactNode
		 */
		noResultsMsg: PropTypes.node,
		/**
		 * Status events
		 * Called the onBlur event triggers.
		 * Type: (_e: Event) => PropTypes.any
		 */
		onBlur: PropTypes.func,
		/**
		 * Defines if the input value is reset to an empty string when a blur event happens on the select.
		 */
		onBlurResetsInput: PropTypes.bool,
		/**
		 * Change handler of the select to be called when a value is changed.
		 * Type: (_params) => PropTypes.any,
		 */
		onChange: PropTypes.func,
		/**
		 * Called the onFocus event triggers.
		 * Type: (_e: Event) => React.FocusEventHandler<HTMLElement>
		 */
		onFocus: PropTypes.func,
		/**
		 * Change handler of the search input.
		 * Type: (_e: Event) => React.FormEventHandler<HTMLInputElement>,
		 */
		onInputChange: PropTypes.func,
		/**
		 * Defines if the input value is reset to an empty string when dropdown is closed.
		 */
		onCloseResetsInput: PropTypes.bool,
		/**
		 * Defines if the input value is reset to an empty string when a selection is made.
		 */
		onSelectResetsInput: PropTypes.bool,
		/**
		 * A function that is called when the dropdown opens.
		 * Type: () => PropTypes.any,
		 */
		onOpen: PropTypes.func,
		/**
		 * A function that is called when the dropdown closes.
		 * Type: () => PropTypes.any,
		 */
		onClose: PropTypes.func,
		/**
		 * Defines if the dropdown opens on a click event on the select.
		 */
		openOnClick: PropTypes.bool,
		/**
		 * Options to be displayed in the dropdown. If an option has a disabled prop value set to true it will be rendered as a disabled option in the dropdown.
		 */
		options: PropTypes.array,
		/**
		 * Defines if the select field is required to have a selection.
		 */
		required: PropTypes.bool,
		/**
		 * Defines if the search functionality is enabled.
		 */
		searchable: PropTypes.bool,
		/**
		 * Defines type of the component to be in a select or search mode. When set to TYPE.search the search icon is rendered on the left and the select arrow icon is not rendered.
		 */
		type: PropTypes.oneOf(['select', 'search']),
		/**
		 * A current selected value(s). If a selected value has a clearableValue prop set to true it will be rendered as a disabled selected option that can't be cleared.
		 */
		value: PropTypes.array,
		/**
		 * Defines a key name for an option's unique identifier value. The value of the 'valueKey' prop is used to identify what options are selected or removed from the selection, it also used for default filtering out the selected options from the dropdown list.
		 */
		valueKey: PropTypes.string,
	};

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

export default DocDropdown;
