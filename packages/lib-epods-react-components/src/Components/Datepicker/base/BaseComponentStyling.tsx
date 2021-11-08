import {
	DatepickerMothSelectorOption,
	DatepickerSpacingGlobal,
	DatepickerSpacingMonthSelector,
	DatepickerSpacingWeek,
	DayStyles,
	WeekdayHeaderStyles,
} from '../styles';
import * as meta from '../../../meta-data.json';
import React from 'react';
import { borderRadius } from '../../../Utilities/utils/Theming';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { CloseIcon } from '../../../Utilities/utils/Theming';

const monthButtonsStyling = {
	backgroundColor: 'transparent',
	fill: 'var(--epods--color-text-primary)',
	fontSize: '1.8rem',
	width: '2.0rem',
	height: '2.0rem',
	':focus': {
		outline: 'none !important',
		border: 'none !important',
		boxShadow: '0 0 0 0.2rem var(--epods--color-focus)',
	},
};

export const BaseComponentStyling = (props: any) => ({
	Root: {
		props: {
			...{
				className: props.className,
				'data-epo': `epo-datepicker-${meta.version}`,
				part: `epo-datepicker-${meta.version}`,
				...getBaseCustomProps(props),
			},
		},
	},
	CalendarContainer: {
		style: ({ $theme }: any) => DatepickerSpacingGlobal($theme),
	},
	CalendarHeader: {
		style: ({ $theme }: any) => DatepickerSpacingMonthSelector($theme),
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
	WeekdayHeader: {
		style: ({ $theme }: any) => WeekdayHeaderStyles($theme),
	},
	Week: {
		style: ({ $theme }: any) => DatepickerSpacingWeek($theme),
	},
	Day: {
		style: ({ $isHighlighted, $selected, $isHovered, $theme }: any) => {
			return DayStyles({ $theme, $isHighlighted, $selected, $isHovered });
		},
	},
	NextButton: {
		style: () => monthButtonsStyling,
	},
	PrevButton: {
		style: () => monthButtonsStyling,
	},
	Input: {
		props: {
			overrides: {
				ClearIcon: {
					component: ({
						$isFocused,
						$isFocusVisible,
						$disabled,
						$size,
						$error,
						$positive,
						$required,
						$adjoined,
						...args
					}: any) => <CloseIcon {...args} />,
				},
			},
		},
	},
});
