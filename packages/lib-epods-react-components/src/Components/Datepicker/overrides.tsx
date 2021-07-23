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
import { Popover } from '../Popover';
import { borderRadius } from '../../Utilities/utils/Theming';
import { mergeOverrides } from 'baseui';
import KeyboardArrowDownIcon from '@material-ui/icons/KeyboardArrowDown';
import CalendarTodayIcon from '@material-ui/icons/CalendarToday';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import * as meta from '../../meta-data.json';

const MonthButtons = ({ icon, tooltip, children, ...rest }: any) => {
	const [css, theme]: any = useStyletron();
	return (
		<StatefulPopover triggerType="hover" content={tooltip} placement="top">
			<Button theme="minimal" size="compact" style={{ backgroundColor: 'transparent' }} {...rest}>
				{icon === 'chevron_right' && (
					<ChevronRightIcon
						style={{
							fill: 'var(--epods--color-text-primary)',
							fontSize: '1.8rem',
							width: '2.0rem',
							height: '2.0rem',
						}}
					/>
				)}
				{icon === 'chevron_left' && (
					<ChevronLeftIcon
						style={{
							fill: 'var(--epods--color-text-primary)',
							fontSize: '1.8rem',
							width: '2.0rem',
							height: '2.0rem',
						}}
					/>
				)}
			</Button>
		</StatefulPopover>
	);
};

const YearButton = ({ icon, tooltip, children, ...rest }: any) => {
	const [css, theme]: any = useStyletron();
	return (
		<KeyboardArrowDownIcon
			style={{
				fill: 'var(--epods--color-text-primary)',
				fontSize: '1.8rem',
				marginLeft: 'var(--epods--space-inset-xs)',
				width: '2.0rem',
				height: '2.0rem',
			}}
		/>
	);
};

const InputIcon = () => {
	const [css, theme]: any = useStyletron();
	return (
		<CalendarTodayIcon
			style={{
				fontSize: '1.8rem',
				fill: 'var(--epods--color-text-primary)',
				marginRight: 'calc(0rem - var(--epods--padding-right-iconBefore-input))',
				width: '1.6rem',
				height: '1.6rem',
			}}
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

export const overrides = (props: ISmartProps, dataProps: any, dataAria: any, propsRest: any, IOverrides: any) => {
	const InputOver = IOverrides
		? mergeOverrides(
				overridesInput(props as any, dataProps, dataAria, propsRest) as any,
				IOverrides?.props?.overrides as any,
		  )
		: overridesInput(props as any, dataProps, dataAria, propsRest);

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
			},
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
				// tabIndex: props.tabIndex || 0, // TODO: review
				// TODO: get the props from the method
				overrides: { ...InputOver },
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
					height: '2.6rem',
					...borderRadius('var(--epods--border-radius)'),
					':focus': {
						outline: '0',
						boxShadow: '0 0 0 0.2rem var(--epods--color-focus)',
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
							backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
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
