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
	DatepickerSpacingMonthSelector,
} from './styles';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { overridesInput } from './overridesInput';
import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { borderRadius } from '../../Utilities/utils/Theming';
import { mergeOverrides } from 'baseui';
import * as meta from '../../meta-data.json';

const MonthButtons = ({ icon, tooltip, children, ...rest }: any) => {
	return (
		<StatefulPopover triggerType="hover" content={tooltip} placement="top">
			<Button theme="tertiary-phantom" size="compact" iconBefore={icon} {...rest} />
		</StatefulPopover>
	);
};

const YearButton = ({ icon, tooltip, children, ...rest }: any) => {
	const [css]: any = useStyletron();
	return (
		<MIcon
			icon="keyboard_arrow_down"
			color="var(--epods--color-text-primary)"
			size="small"
			className={css({ marginLeft: 'var(--epods--space-inset-xs)' })}
		/>
	);
};

const InputIcon = ({ size = 'small' }: { size?: string }) => {
	const [css]: any = useStyletron();

	const _iconSize =
		size == 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';
	return (
		<MIcon
			icon="calendar_today"
			size={_iconSize}
			color="var(--epods--color-text-primary)"
			className={css({
				marginRight: 'calc(00px - var(--epods--padding-right-iconBefore-input))',
				display: 'block',
				width: '1em',
				direction: 'rtl',
			})}
		/>
	);
};

export const overrides = (props: ISmartProps, dataProps: any, dataAria: any, propsRest: any, IOverrides: any) => {
	const InputOver = IOverrides
		? mergeOverrides(
			overridesInput(props as any, dataProps, dataAria, propsRest) as any,
			IOverrides?.props?.overrides as any,
		)
		: overridesInput(props as any, dataProps, dataAria, propsRest);

	console.log("InputOver :: ", InputOver, IOverrides)
	return {
		Root: {
			props: {
				...{
					className: props.className,
					'data-epo': `epo-datepicker-${meta.version}`,
					part: `epo-datepicker-${meta.version}`,
					...getBaseCustomProps(props),
					...dataProps,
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
		Input: {
			props: {
				id: props.id,
				...dataAria,
				...getFormCustomProps(props),
				placeholder: props.range
					? props.timeSelectStart
						? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
						: 'dd.mm.yyyy - dd.mm.yyyy'
					: props.timeSelectStart
						? 'dd.mm.yyyy hh:mm'
						: 'dd.mm.yyyy',
				startEnhancer: <InputIcon size={props.size} />,
				clearOnEscape: true,
				overrides: { ...InputOver },
				...IOverrides?.props
			},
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
					...borderRadius('var(--epods--border-radius)'),
					':focus': {
						outline: '0',
						boxShadow: '0 0 0 2px var(--epods--color-border-focus)',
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
							...borderRadius('var(--epods--border-radius)'),
							backgroundColor: 'var(--epods--color-bg-third-elevation)',
						}),
					},
					Option: {
						style: () => DatepickerMothSelectorOption,
					},
				},
			},
		},
		NextButton: {
			component: ({ ...args }: any) => {
				return <MonthButtons icon="navigate_next" tooltip={datepickerLiterals.nextMonth} {...args} />;
			},
		},
		PrevButton: {
			component: ({ ...args }: any) => {
				return <MonthButtons icon="navigate_before" tooltip={datepickerLiterals.prevMonth} {...args} />;
			},
		},
		WeekdayHeader: {
			style: ({ $theme }: any) => WeekdayHeaderStyles($theme),
		},
		Week: {
			style: ({ $theme }: any) => DatepickerSpacingWeek($theme),
		},
		Day: {
			style: (props: any) => {
				return DayStyles(props);
			},
		},
	};
};
