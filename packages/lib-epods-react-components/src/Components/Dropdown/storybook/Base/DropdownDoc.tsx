import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps, OnChangeParams, Value } from '../../types';
import { Dropdown as BaseDropdown } from '../../index';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Configuration for the dropdown
   */
  preset?: 'select' | 'combo' | 'multi-tags' | 'multi' | 'creatable';
  /**
   * Renders component in error state
   */
  error?: boolean;
  /**
   * Renders component in positive state
   */
  positive?: boolean;
  /**
   * Placeholder for the dropdown
   */
  placeholder?: React.ReactNode | string;
  /**
   * Defines the size of the component
   */
  size?: 'default' | 'compact' | 'large' | 'mini' | undefined;
  /**
   * Sets the focus in the element when the page loads
   */
  autoFocus?: boolean;
  /**
   * Defines if options can be removed by pressing backspace
   */
  backspaceRemoves?: boolean;
  /**
   * Defines if the select value can be cleared. If true a clear icon is rendered when a value is set.
   */
  clearable?: boolean;
  /**
   * Defines if the menu closes after a selection is made
   */
  closeOnSelect?: boolean;
  /**
   * Defines if new options can be created along with choosing existing options
   */
  creatable?: boolean;
  /**
   * Defines if options can be removed by pressing DEL
   */
  deleteRemoves?: boolean;
  /**
   * Defines if the control is disabled.
   */
  disabled?: boolean;
  /**
   * Defines if the value is cleared when escape is pressed and the dropdown is closed
   */
  escapeClearsValue?: boolean;
  /**
   * A custom method to filter options to be displayed in the dropdown
   */
  filterOptions?: (
    options: Value,
    filterValue: string,
    excludeOptions?: Value,
    newProps?: { valueKey: string; labelKey: string }
  ) => Value;
  /**
   * Defines if currently selected options are filtered out in the dropdown options. Only for multi select.
   */
  filterOutSelected?: boolean;
  /**
   * A custom method to get a display value for a dropdown option
   */
  getOptionLabel?: ({ option: any }: any) => any;
  /**
   * A custom method to get a display value for a selected option
   */
  getValueLabel?: ({ option: any }: any) => any;
  /**
   * Sets the id attribute of the internal input element. Allows for usage with labels.
   */
  id?: string;
  /**
   * Defines if the select is in a loading (async) state.
   */
  isLoading?: boolean;
  /**
   * Defines an option key name for a default label value
   */
  labelKey?: string;
  /**
   * Opens the dropdown when the page loads
   */
  startOpen?: boolean;
  /**
   * Sets max height of the dropdown list.
   */
  maxDropdownHeight?: string;
  /**
   * where to mount the dropdown
   */
  mountNode?: any;
  /**
   * Defines if multiple options can be selected
   */
  multi?: boolean;
  /**
   * Message to be displayed if no options are found for a search query
   */
  noResultsMsg?: React.ReactNode;
  /**
   * Calls an onBlur event
   */
  onBlur?: (e: Event) => any;
  /**
   * Defines if the input value is reset to an empty string when a blur event happens on the select
   */
  onBlurResetsInput?: boolean;
  /**
   * Calls an onChange eventy,
   */
  onChange?: (params: OnChangeParams & any) => any;
  /**
   * Calls an onFocus event
   */
  onFocus?: React.FocusEventHandler<HTMLElement>;
  /**
   * Calls an onInputChange event
   */
  onInputChange?: React.FormEventHandler<HTMLInputElement>;
  /**
   * Defines if the input value is reset to an empty string when dropdown is closed
   */
  onCloseResetsInput?: boolean;
  /**
   * Defines if the input value is reset to an empty string when a selection is made
   */
  onSelectResetsInput?: boolean;
  /**
   * Calls an open event
   */
  onOpen?: () => any;
  /**
   * Calls a close event
   */
  onClose?: () => any;
  /**
   * Defines if the dropdown opens on a click event on the select
   */
  openOnClick?: boolean;
  /**
   * Options to be displayed in the dropdown. If an option has a disabled prop value set to true it will be rendered as a disabled option in the dropdown.
   */
  options?: any[];
  /**
   * Renders component in required state
   */
  required?: boolean;
  /**
   * Defines if the search functionality is enabled
   */
  searchable?: boolean;
  /**
   * Defines the type of the component to be in a select or search mode. When set to TYPE.search the search icon is rendered on the left and the select arrow icon is not rendered.
   */
  type?: 'select' | 'search';
  /**
   * Current selected value(s). If a selected value has a clearableValue prop set to true it will be rendered as a disabled selected option that can't be cleared.
   */
  value?: Value;
  /**
   * Defines a key name for an option's unique identifier value. The value of the 'valueKey' prop is used to identify what options are selected or removed from the selection, it is also used for default filtering out the selected options from the dropdown list.
   */
  valueKey?: string;
  /* name?: string;
	badge?: boolean;
	itemBefore?: {
		default: ReactNode;
		selected: ReactNode;
	};
	itemAfter?: any;
	textMultiSummary?: ReactNode;
	icon?: string;
	readOnly?: boolean;
	className?: any; */
}

export const Dropdown: FC<IPropTypes> = (props) => {
  return <BaseDropdown {...props} />;
};

export default React.memo(Dropdown);
