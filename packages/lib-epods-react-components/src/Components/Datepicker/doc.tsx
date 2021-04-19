import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocDatepicker: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * A simple and reusable component to work with or select a date or a range of dates.
 *
 * Accessibility
 *     Supports keyboard hotkeys: tab - to switch between inputs, arrows, monthyear select and day grid. escape to close datepicker dropdown.
 *     When month and year selects focused, up and down causes dropdown to open and move to value, enter and space to choose selected year or month.
 *     When day grid is focused, left, down right and up to move through the grid days. Enter to pick date.
 *     When left or right arrow is focused, enter causes the same as click on this arrow.
 *     Accessibility best practices for this component (aria-valuenow, aria-valuetext, aria-valuemin, aria-valuemax, role=datepicker).
 */
export class DocDatepicker extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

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
	 * Sets the aria-describedby attribute.
	 */
	'aria-describedby': string;
	/**
	 * Sets the aria-describedby attribute.
	 */
	'aria-labelledby': string;
	/**
	 * Makes the datepicker clearable via a visual icon in the Input component.
	 */
	clearable: boolean;

	/**
	 * Renders component in disabled state.
	 */
	disabled: boolean;

	/**
	 * Renders component in error state.
	 */
	error: boolean;

	/**
	 * A list of dates to disable. Array<Date>
	 */
	excludeDates: Date[];

	/**
	 * A filter function (Date => boolean) that is called to check the disabled state of a day. If false is returned the day is considered to be disabled.
	 */
	filterDate: Function; // TODO: check arguments and define method type

	/**
	 * String format passed to date-fns.
	 */
	formatString: string;

	/**
	 * Indicates a highlighted date on hover and keyboard navigation
	 */
	highlightDate: Date;

	/**
	 * A list Array<Date> of selectable dates.
	 */
	includesDates: [];

	/**
	 * A locale object. See date-fns for more details https://github.com/date-fns/date-fns/tree/master/src/locale.
	 */
	locale: object;

	/**
	 * Mask used for the text input. Passed to react-input-mask.
	 */
	mask: string;

	/**
	 * A max date that is selectable.
	 */
	maxDate: Date;

	/**
	 * A min date that is selectable.
	 */
	minDate: Date;

	/**
	 * A number of months rendered in the calendar.
	 */
	monthsShown: number;

	/**
	 * Event handler that is called when a new date is selected.
	 */
	onChange: Function; // TODO: check arguments and define method type

	/**
	 * Day's click event handler.
	 */
	onDayClick: Function; // TODO: check arguments and define method type

	/**
	 * Day's mouseleave event handler.
	 */
	onDayMouseLeave: Function; // TODO: check arguments and define method type

	/**
	 * Day's mouseover event handler.
	 */
	onDayMouseOver: Function; // TODO: check arguments and define method type

	/**
	 * Event handler that is called when the current rendered month is changed.
	 */
	onMonthChange: Function; // TODO: check arguments and define method type

	/**
	 * Event handler that is called when the current rendered month's year is changed.
	 */
	onYearChange: Function; // TODO: check arguments and define method type

	/**
	 * Sets the orientation of the calendar when multiple months are displayed
	 */
	orientation: 'vertical' | 'horizontal';

	/**
	 * Defines if dates outside of the range of the current month are displayed.
	 */
	peekNextMonth: boolean;

	/**
	 * Renders component in positive state.
	 */
	positive: boolean;

	/**
	 * Display select for quickly choosing date ranges. range must be true as well.
	 */
	quickSelect: boolean;

	/**
	 * Array of custom options (Array<{ id: string; beginDate: Date; endDate?: Date }>) displayed in the quick select. Overrides default options if provided.
	 */
	quickSelectOptions: [];

	/**
	 * Defines if a range of dates can be selected.
	 */
	range: boolean;

	/**
	 * Renders component in provided size.
	 */
	size: 'large' | 'default' | 'compact';

	/**
	 * Determines if TimePicker component will be enabled for end time
	 */
	timeSelectEnd: boolean;

	/**
	 * Determines if TimePicker component will be enabled for start time
	 */
	timeSelectStart: boolean;

	/**
	 * Defines if tabbing inside the calendar is circled within it.
	 */
	trapTabbing: boolean;

	/**
	 * Currently selected date (Date object).
	 */
	value: [];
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

export default DocDatepicker;
