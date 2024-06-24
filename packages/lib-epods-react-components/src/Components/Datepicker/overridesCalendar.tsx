import {
	DatepickerMonthSelectorOption,
	DatepickerSpacingGlobal,
	DatepickerSpacingMonthSelector,
	DatepickerSpacingWeek,
	DayStyles,
	WeekdayHeaderStyles,
} from './styles';
import { DatepickerOverrides } from 'baseui/datepicker';
import { borderRadius } from '../../Utilities/utils/Theming';
import { datepickerLiterals } from './i18n';
import { StatefulPopover } from '../Popover';
import { Button } from '../Button';
import React from 'react';
import { useStyletron } from '../../Themes';
import { MIcon } from '../Icon';

const YearButton = (): React.JSX.Element => {
	const [css] = useStyletron();
	return (
		<MIcon
			icon="keyboard_arrow_down"
			color="var(--epods--color-text-primary)"
			size="small"
			className={css({ marginLeft: 'var(--epods--space-inset-xs)' })}
		/>
	);
};

const MonthButtons = ({ icon, tooltip, children, ...rest }) => {
	return (
		<StatefulPopover triggerType="hover" content={tooltip} placement="top">
			<Button theme="tertiary-phantom" size="compact" iconBefore={icon} {...rest} />
		</StatefulPopover>
	);
};

export const calendarOverrides = (): DatepickerOverrides => {
	return {
		CalendarHeader: {
			style: ({ $theme }) => DatepickerSpacingMonthSelector($theme),
		},
		CalendarContainer: {
			style: ({ $theme }) => DatepickerSpacingGlobal($theme),
		},
		MonthYearSelectButton: {
			style: () => {
				return {
					height: '26px',
					...borderRadius('var(--epods--border-radius)'),
					':focus': {
						outline: '0',
						boxShadow: '0 0 0 2px var(--epods--color-border-focus)',
					},
				};
			},
		},
		MonthYearSelectIconContainer: {
			component: () => <YearButton />,
		},
		MonthYearSelectStatefulMenu: {
			props: {
				overrides: {
					List: {
						style: () => ({
							...borderRadius('var(--epods--border-radius)'),
							backgroundColor: 'var(--epods--color-bg-third-elevation)',
						}),
					},
					Option: {
						style: (data) => {
							return DatepickerMonthSelectorOption(data);
						},
					},
				},
			},
		},
		NextButton: {
			component: ({ ...args }) => {
				return <MonthButtons icon="navigate_next" tooltip={datepickerLiterals.nextMonth} {...args} />;
			},
		},
		PrevButton: {
			component: ({ ...args }) => {
				return <MonthButtons icon="navigate_before" tooltip={datepickerLiterals.prevMonth} {...args} />;
			},
		},
		WeekdayHeader: {
			style: ({ $theme }) => WeekdayHeaderStyles($theme),
		},
		Week: {
			style: () => DatepickerSpacingWeek(),
		},
		Day: {
			style: (props) => DayStyles(props),
		},
	};
};
