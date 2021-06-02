import React from 'react';
import { MIcon } from '../Icon';
import { StatefulPopover } from '../Popover';
import { datepickerLiterals } from './i18n';
import {
	WeekdayHeaderStyles,
	DayStyles,
	DatepickerSpacingGlobal,
	DatepickerSpacingWeek,
	DatepickerMothSelectorOption,
	MonthYearSelectIconContainer,
	DatepickerSpacingMonthSelector,
} from './styles';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { overridesInput } from './overridesInput';
import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { Popover } from '../Popover';
import { borderRadius } from '../../Utilities/utils/Theming';

const MonthButtons = ({ icon, tooltip, children, ...rest }: any) => {
	const [css, theme]: any = useStyletron();
	//className={css({ width: theme.calendar.dayWidth })}
	return (
		<StatefulPopover triggerType="hover" content={tooltip} placement="top">
			<Button theme="minimal" size="compact" iconBefore={icon} {...rest} />
		</StatefulPopover>
	);
};

const YearButton = ({ icon, tooltip, children, ...rest }: any) => {
	const [css, theme]: any = useStyletron();
	//className={css({ width: theme.calendar.dayWidth })}
	return (
		<MIcon
			icon="keyboard_arrow_down"
			color="#404955"
			size="18px"
			className={css({ marginLeft: 'var(--epods--space-inset-xs)' })}
		/>
	);
};

const InputIcon = () => {
	const [css, theme]: any = useStyletron();
	return (
		<MIcon
			icon="calendar_today"
			size="18px"
			color="var(--epods--color-grey-950)"
			className={css({
				marginRight: 'calc(0px - var(--epods--padding-right-iconBefore-input))',
				display: 'block',
				width: '1em',
				direction: 'rtl',
			})}
		/>
	);
};

const CustomPopover = (props: any) => (
	<Popover
		overrides={{ Inner: { style: { paddingTop: 0, paddingBottom: 0, paddingLeft: 0, paddingRight: 0 } } }}
		showArrow={false}
		{...props}
	/>
);

export const overrides = (props: ISmartProps, dataProps: any, dataAria: any, propsRest: any) => {
	const calIcon = () => {
		return <MIcon icon="warning"></MIcon>;
	};
	return {
		Root: {
			props: {
				...{
					className: props.className,
					'data-epo': 'epo-datepicker',
					...getBaseCustomProps(props),
					...dataProps,
				},
			},
		},
		InputWrapper: {
			//style: () => ({ backgroundColor: 'white' }),
		},
		Input: {
			props: {
				id: props.id,
				...dataAria,
				...getFormCustomProps(props),
				iconAfter: 'today',
				placeholder: props.range
					? props.timeSelectStart
						? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
						: 'dd.mm.yyyy - dd.mm.yyyy'
					: props.timeSelectStart
					? 'dd.mm.yyyy hh:mm'
					: 'dd.mm.yyyy',
				startEnhancer: <InputIcon />,
				clearOnEscape: true,
				// tabIndex: props.tabIndex || 0, // TODO : review
				// TODO: get the props from the method
				overrides: { ...(overridesInput(props as any, dataProps, dataAria, propsRest) as any) },
			},
		},
		Popover: {
			component: CustomPopover,
		},
		CalendarHeader: {
			style: ({ $theme }: any) => DatepickerSpacingMonthSelector($theme),
		},
		CalendarContainer: {
			style: ({ $theme }: any) => DatepickerSpacingGlobal($theme),
		},
		MonthYearSelectButton: {
			style: ({ $theme }: any) => {
				return {
					height: '26px',
					...borderRadius('4px'),
					':focus': {
						outline: '0',
						boxShadow: '0 0 0 2px var(--epods--color-focus)',
					},
				};
			},
		},
		MonthYearSelectIconContainer: {
			// TODO: improve with next Icon component approach
			component: () => <YearButton />,
		},
		MonthYearSelectStatefulMenu: {
			props: {
				overrides: {
					List: {
						style: () => ({
							...borderRadius('4px'),
						}),
					},
					Option: {
						style: () => DatepickerMothSelectorOption,
					},
				},
			},
		},
		NextButton: {
			component: ({ ...args }) => {
				return <MonthButtons icon="chevron_right" tooltip={datepickerLiterals.nextMonth} {...args} />;
			},
		},
		PrevButton: {
			component: ({ ...args }) => {
				return <MonthButtons icon="chevron_left" tooltip={datepickerLiterals.prevMonth} {...args} />;
			},
		},
		WeekdayHeader: {
			style: ({ $theme }: any) => WeekdayHeaderStyles($theme),
		},
		Week: {
			style: ({ $theme }: any) => DatepickerSpacingWeek($theme),
		},
		Day: {
			style: ({ $isHighlighted, $selected, $isHovered, $theme }: any) => {
				return DayStyles($theme, $isHighlighted, $selected, $isHovered);
			},
		},
	};
};
