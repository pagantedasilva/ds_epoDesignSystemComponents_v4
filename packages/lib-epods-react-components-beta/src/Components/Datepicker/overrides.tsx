import React from 'react';
import { MIcon } from '../Icon';
import { StatefulTooltip } from '../Tooltip';
import { datepickerLiterals } from './i18n';
import {
	WeekdayHeaderStyles,
	DayStyles,
	DatepickerSpacingGlobal,
	DatepickerSpacingWeek,
	DatepickerMothSelectorOption,
	MonthYearSelectIconContainer,
} from './styles';
import { overrides as overridesInput } from '../Input/overrides';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';

export const overrides = (props: ISmartProps, dataProps: any, dataAria: any, propsRest: any, range: any) => {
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
			style: () => ({ backgroundColor: 'white' }),
		},
		Input: {
			props: {
				id: props.id,
				...dataAria,
				...getFormCustomProps(props),
				iconAfter: 'today',
				placeholder: range
					? props.timeSelectStart
						? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
						: 'dd.mm.yyyy - dd.mm.yyyy'
					: props.timeSelectStart
					? 'dd.mm.yyyy hh:mm'
					: 'dd.mm.yyyy',
				// tabIndex: props.tabIndex || 0, // TODO : review
				// TODO: get the props from the method
				overrides: { ...(overridesInput(props as any, dataProps, dataAria, propsRest) as any) },
			},
		},
		CalendarHeader: {
			style: () => DatepickerSpacingGlobal,
		},
		CalendarContainer: {
			style: () => DatepickerSpacingGlobal,
		},
		MonthYearSelectIconContainer: {
			// TODO: improve with next Icon component approach
			component: () => (
				<MonthYearSelectIconContainer>
					<MIcon icon="keyboard_arrow_down" color="#404955" size="22px" />
				</MonthYearSelectIconContainer>
			),
		},
		MonthYearSelectStatefulMenu: {
			props: {
				overrides: {
					List: {
						style: () => ({
							borderRadius: '4px',
						}),
					},
					Option: {
						style: () => DatepickerMothSelectorOption,
					},
				},
			},
		},
		NextButtonIcon: {
			component: () => (
				<StatefulTooltip content={datepickerLiterals.nextMonth} position="top">
					<div>
						<MIcon icon="chevron_right" size="22px" />
					</div>
				</StatefulTooltip>
			),
		},
		PrevButtonIcon: {
			component: () => (
				<StatefulTooltip content={datepickerLiterals.prevMonth} position="top">
					<div>
						<MIcon icon="chevron_left" size="22px" />
					</div>
				</StatefulTooltip>
			),
		},
		WeekdayHeader: {
			style: () => WeekdayHeaderStyles,
		},
		Week: {
			style: () => DatepickerSpacingWeek,
		},
		Day: {
			style: ({ $isHighlighted, $selected, $isHovered }: any) => {
				return DayStyles($isHighlighted, $selected, $isHovered);
			},
		},
	};
};
