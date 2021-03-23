import React, { FC, ReactNode } from 'react';
import { Datepicker } from '../index';

export interface IPropTypes {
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
	excludeDates: [];

	/**
	 * A filter function (Date => boolean) that is called to check the disabled state of a day. If false is returned the day is considered to be disabled.
	 */
	filterDate: (day: Date) => boolean;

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
	onChange: (args: { date: Date | Date[] }) => any;

	/**
	 * Day's click event handler.
	 */
	onDayClick: (args: { date: Date; event: Event }) => any;

	/**
	 * Day's mouseleave event handler.
	 */
	onDayMouseLeave: (args: { date: Date; event: Event }) => any;

	/**
	 * Day's mouseover event handler.
	 */
	onDayMouseOver: (args: { date: Date; event: Event }) => any;

	/**
	 * Event handler that is called when the current rendered month is changed.
	 */
	onMonthChange: (args: { date: Date }) => any;

	/**
	 * Event handler that is called when the current rendered month's year is changed.
	 */
	onYearChange: (args: { date: Date }) => any;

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
	value: Date | Date[] | null;
	/**
	 * Add space to the component
	 */
	className?: string;

	placeholder?: string;

	// TODO: review these props
	/* required?: boolean;
	displayValueAtRangeIndex?: number;
	formatDisplayValue?: (date: Date | Date[], formatString: string) => string;
	mountNode?: HTMLElement;
	onClose?: () => any; */
}

export const DocDatepicker: FC<IPropTypes> = props => {
	return <Datepicker {...props} />;
};

export default React.memo(Datepicker);
