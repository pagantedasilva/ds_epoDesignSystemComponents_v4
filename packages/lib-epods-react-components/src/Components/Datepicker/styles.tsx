import { styled, StyletronComponent } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { focusRing, focusRingNoGap } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

export const MonthYearSelectIconContainer: StyletronComponent<any> = styled('div', {
	height: '2rem',
});

export const WeekdayHeaderStyles = ($theme: typeof Theme) => {
	return {
		//TODO: Change hex/rgba colors for color palette variables
		color: 'var(--epods--color-text-primary)',
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-base)',
		width: $theme.calendar.dayWidth,
		height: 'var(--epods--font-height-p)',
		marginBottom: $theme.calendar.weekPaddingBottom,
		paddingTop: '0',
		paddingBottom: '0',
		lineHeight: 'var(--epods--font-height-p)',
	};
}; // TODO: review v3.0

/* export const DayStyles = ($theme: typeof Theme, $isHighlighted: boolean, $selected: boolean, $isHovered: boolean) => {
	const dayBG = $selected ? {} : { backgroundColor: 'transparent' }; */ export const DayStyles = ({
	$theme,
	$isHighlighted,
	$selected,
	$isHovered,
	$disabled,
	$outsideMonth,
	$date,
}: any) => {
	const today = new Date(new Date().setHours(0, 0, 0, 0)).toISOString();
	const isToday = $date.toISOString() === today;
	console.log({ $date: $date.toISOString(), today: today, isToday });
	// Note: highlighted === isHovered
	const bgColor = $selected
		? {
				backgroundColor: $theme.calendar.calendarDayBackgroundSelected,
		  }
		: {};
	// // : $isHovered ||
	// // ? { backgroundColor: $theme.calendar.calendarHeaderBackground }
	// // : { backgroundColor: 'transparent' }
	// const border =
	// 	$isHighlighted || $isHovered
	// 		? {
	// 				...borderRadius('var(--epods--border-radius)'),
	// 				...borderWidth('0.1rem'),
	// 				...borderColor('white'),
	// 		  }
	// 		: {};
	return {
		width: $theme.calendar.dayWidth,
		height: $theme.calendar.dayHeight,
		lineHeight: $theme.calendar.dayHeight,
		fontSize: 'var(--epods--font-size-p)',
		paddingBottom: '0',
		paddingTop: '0',
		marginTop: $theme.calendar.marginTop,
		marginBottom: $theme.calendar.marginBottom,
		fontFamily: 'var(--epods--font-base)',
		':after': {
			// background: 'transparent',
			// ...borderWidth('0'),
			...borderRadius('var(--epods--border-radius)'),
			boxShadow: 'none',
			...(isToday
				? borderColor('var(--epods--dropdown-popover-option-border-color-hover) !important')
				: ($selected && !($isHovered || $isHighlighted)) || $outsideMonth
				? borderColor('transparent')
				: borderColor('var(--epods--color-bg-primary)')),
			// outline: 'none',
			// ...($isHighlighted || $isHovered
			// 	? {
			// 			// '--epods--color-bg-primary': 'black',
			// 			...focusRingNoGap,
			// 	  }
			// 	: {}),
			// ...bgColor,
			// ...border,
			// 	...borderRadius('var(--epods--border-radius)'),
			// 	...borderWidth('0'),
			// 	...($isHighlighted ? focusRing : {}),
			// 	fontSize: 'var(--epods--font-size-p)',
			// 	...bgColor,
		},
		// ':before': {
		// 	...borderRadius('0rem'),
		// 	...borderColor('var(--epods--color-bluegrey-50)'), // range bg
		// 	fontSize: 'var(--epods--font-size-p)',
		// },
		':last-child:before': {
			borderBottomRightRadius: 'var(--epods--border-radius) !important',
			borderTopRightRadius: 'var(--epods--border-radius) !important',
		},
		':first-child:before': {
			borderBottomLeftRadius: 'var(--epods--border-radius) !important',
			borderTopLeftRadius: 'var(--epods--border-radius) !important',
		},
	};
};

export const DatepickerSpacingGlobal = (theme: typeof Theme) => {
	return {
		paddingLeft: theme.calendar.containerPaddingHorizontal,
		paddingRight: theme.calendar.containerPaddingHorizontal,
		paddingTop: theme.calendar.containerPaddingTop,
		paddingBottom: theme.calendar.containerPaddingBottom,
	};
};

export const DatepickerSpacingMonthSelector = (theme: typeof Theme) => {
	return {
		paddingLeft: 'var(--epods--space-inset-m)',
		paddingRight: 'var(--epods--space-inset-m)',
		paddingTop: theme.calendar.containerPaddingTop,
		paddingBottom: theme.calendar.containerPaddingBottom,
		backgroundColor: theme.calendar.calendarHeaderBackground,
	};
};

export const DatepickerSpacingWeek = (theme: typeof Theme) => {
	return {
		paddingBottom: '0',
		marginTop: '0',
		marginBottom: '0',
		paddingTop: '0',
	};
};

export const DatepickerMothSelectorOption = {
	...borderWidth('0.1rem'),
	...borderColor('transparent'),
	...borderStyle('solid'),
	...borderRadius('var(--epods--border-radius)'),
	marginLeft: '0.4rem',
	marginRight: '0.4rem',
	color: 'var(--epods--color-text-primary)',
	fontFamily: 'var(--epods--font-base)',
	fontSize: '1.6rem',
	lineHeight: '2.4rem',
	paddingTop: '0.5rem',
	paddingBottom: '0.5rem',
	backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
	fontWeiht: '100',
	':hover': {
		border: `0.1rem solid var(--epods--color-text-primary)`,
		backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
		color: 'var(--epods--color-text-primary)',
	},
};
