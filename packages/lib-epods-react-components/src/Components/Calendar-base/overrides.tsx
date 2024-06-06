import React from 'react';
import { MIcon } from '../Icon';
import { StatefulPopover } from '../Popover';
import {
	WeekdayHeaderStyles,
	DayStyles,
	DatepickerSpacingGlobal,
	DatepickerSpacingWeek,
	DatepickerMonthSelectorOption,
	DatepickerSpacingMonthSelector,
	MonthContainerStyles,
} from './styles';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { borderRadius } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { DatepickerOverrides } from 'baseui/datepicker';

const datepickerLiterals = {
	prevMonth: 'Previous month',
	nextMonth: 'Next month',
};

const MonthButtons = ({ icon, tooltip, children, ...rest }) => {
	return (
		<StatefulPopover triggerType="hover" content={tooltip} placement="top">
			<Button theme="tertiary-phantom" size="compact" iconBefore={icon} {...rest} />
		</StatefulPopover>
	);
};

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

export const overridesShared = (): DatepickerOverrides => {
	return {
		CalendarHeader: {
			style: ({ $theme }) => DatepickerSpacingMonthSelector($theme),
		},
		CalendarContainer: {
			style: ({ $theme }) => DatepickerSpacingGlobal($theme),
		},
		MonthContainer: {
			style: (props) => MonthContainerStyles(props),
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

export const overrides = (props, dataProps, dataAria): DatepickerOverrides => {
	return {
		Root: {
			props: {
				...{
					className: props.className,
					'data-epo': `epo-datepicker-${meta.version}`,
					part: `epo-datepicker-${meta.version}`,
					...getBaseCustomProps(props),
					...dataProps,
					...dataAria,
				},
				style: {
					borderRadius: '4px',
					borderTopWidth: '1px',
					borderRightWidth: '1px',
					borderBottomWidth: '1px',
					borderLeftWidth: '1px',
					borderTopStyle: 'solid',
					borderRightStyle: 'solid',
					borderBottomStyle: 'solid',
					borderLeftStyle: 'solid',
					borderTopColor: 'var(--epods--color-border)',
					borderRightColor: 'var(--epods--color-border)',
					borderBottomColor: 'var(--epods--color-border)',
					borderLeftColor: 'var(--epods--color-border)',
				},
			},
		},
		...overridesShared,
	};
};
