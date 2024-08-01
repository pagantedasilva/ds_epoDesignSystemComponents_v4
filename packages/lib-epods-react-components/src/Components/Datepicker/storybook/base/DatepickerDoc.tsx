import React, { FC, ReactNode } from 'react';
import { Datepicker as BaseDatepicker } from '../../index';
import { ISmartCustomProps } from '../../types';

export interface IPropTypes extends ISmartCustomProps {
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
   * If true, adds a clear input icon button
   */
  clearable?: boolean;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Renders component in error state
   */
  error?: boolean;
  /**
   * A list of dates to disable
   */
  excludeDates?: Date[];
  /**
   * A filter function (Date => boolean) that is called to check the disabled state of a day. If false is returned, the day is considered to be disabled.
   */
  filterDate?: (day?: Date) => boolean;
  /**
   * String format passed to date-fns
   */
  formatString?: string;
  /**
   * Indicates a highlighted date on hover and keyboard navigation
   */
  highlightDate?: Date;
  /**
   * A list Array of selectable dates
   */
  includesDates?: [];
  /**
   * A locale object. See date-fns for more details.
   */
  locale?: object;
  /**
   * Mask used for the text input. Passed to react-input-mask
   */
  mask?: string;
  /**
   * A max date that is selectable
   */
  maxDate?: Date;
  /**
   * A min date that is selectable
   */
  minDate?: Date;
  /**
   * Number of months rendered in the calendar
   */
  monthsShown?: number;
  /**
   * Calls an onChange event
   */
  onChange?: (args: { date: Date | Date[] }) => any;
  /**
   * Calls an onDayClick event
   */
  onDayClick?: (args: { date: Date; event: Event }) => any;
  /**
   * Calls an onDayMouseLeave event
   */
  onDayMouseLeave?: (args: { date: Date; event: Event }) => any;
  /**
   * Calls an onDayMouseOver event
   */
  onDayMouseOver?: (args: { date: Date; event: Event }) => any;
  /**
   * Calls an onMonthChange event
   */
  onMonthChange?: (args: { date: Date }) => any;
  /**
   * Calls an onYearChange event
   */
  onYearChange?: (args: { date: Date }) => any;
  /**
   * Sets the orientation of the calendar when multiple months are displayed
   */
  orientation?: 'vertical' | 'horizontal';
  /**
   * Defines if dates outside of the range of the current month are displayed
   */
  peekNextMonth?: boolean;
  /**
   * Renders component in positive state
   */
  positive?: boolean;

  /**
   * Displays a select for quickly choosing date ranges. Range property must be true as well.
   */
  quickSelect?: boolean;

  /**
   * Array of custom options (Array<{ id: string; beginDate: Date; endDate?: Date }>) displayed in the quick select. Overrides default options if provided.
   */
  quickSelectOptions?: [];

  /**
   * Defines if a user can select a range of dates
   */
  range?: boolean;

  /**
   * Defines the size of the component
   */
  size?: 'large' | 'default' | 'compact';

  /**
   * Determines if TimePicker component will be enabled for end time
   */
  timeSelectEnd?: boolean;

  /**
   * Determines if TimePicker component will be enabled for start time
   */
  timeSelectStart?: boolean;

  /**
   * Defines if tabbing inside the calendar is circled within it
   */
  trapTabbing?: boolean;

  /**
   * Selected date
   */
  value?: Date | Date[] | null;

  /**
   * Placeholder for the datepicker
   */
  placeholder?: string;

  /**
   * Renders component in required state
   */
  required?: boolean;

  /**
   *
   */
  displayValueAtRangeIndex?: number;

  /**
   *
   */
  formatDisplayValue?: (date: Date | Date[], formatString: string) => string;

  /**
   * Sets an HTML element in which to mount the calendar
   */
  mountNode?: HTMLElement;

  /**
   * Calls an onClose event
   */
  onClose?: () => any;
}

export const Datepicker: FC<IPropTypes> = (props) => {
  return <BaseDatepicker {...props} />;
};

export default React.memo(Datepicker);
