import React, { ForwardedRef } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { rootStyles, calendarDayStyles, calendarMonthStyles } from './styles';
import { CalendarBadgeStandardProps } from './types';

const createCalendarBadgeSubcomponent = (styles: object) => {
  return React.forwardRef((props: CalendarBadgeStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className, overrides, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div className={`${className || ''} ${css({ ...styles, ...overrides?.style })}`} {...rest} ref={ref}>
        {children}
      </div>
    );
  });
};

export const CalendarBadge = createCalendarBadgeSubcomponent(rootStyles);
export const CalendarBadgeMonth = createCalendarBadgeSubcomponent(calendarMonthStyles);
export const CalendarBadgeDay = createCalendarBadgeSubcomponent(calendarDayStyles);
