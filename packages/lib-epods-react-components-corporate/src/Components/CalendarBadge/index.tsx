import React, { ForwardedRef } from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { rootStyles, calendarDayStyles, calendarMonthStyles } from './styles';
import { CalendarBadgeDayProps, CalendarBadgeMonthProps, CalendarBadgeProps } from './types';

export const CalendarBadge = React.forwardRef((props: CalendarBadgeProps, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		<div
			{...rest}
			ref={ref}
			className={`${className || ''} ${css({
				...rootStyles,
				...overrides?.style,
			})}`}
		>
			{children}
		</div>
	);
});

export const CalendarBadgeDay = React.forwardRef((props: CalendarBadgeDayProps, ref: ForwardedRef<HTMLDivElement>) => {
	const { children, className, overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		<div className={`${className || ''} ${css({ ...calendarDayStyles, ...overrides?.style })}`} {...rest} ref={ref}>
			{children}
		</div>
	);
});

export const CalendarBadgeMonth = React.forwardRef(
	(props: CalendarBadgeMonthProps, ref: ForwardedRef<HTMLDivElement>) => {
		const { children, className, overrides, ...rest } = props;
		const [css] = useStyletron();

		return (
			<div
				className={`${className || ''} ${css({ ...calendarMonthStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				{children}
			</div>
		);
	},
);
