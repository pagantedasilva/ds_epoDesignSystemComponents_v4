import { styled, StyletronComponent } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

export const MonthYearSelectIconContainer: StyletronComponent<any> = styled('div', {
	height: '2rem',
});

export const WeekdayHeaderStyles = ($theme: typeof Theme) => {
	return {
		//TODO: Change hex/rgba colors for color palette variables
		color: 'var(--epods--color-text-primary)',
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-secondary)',
		width: $theme.calendar.dayWidth,
		height: 'var(--epods--font-height-p)',
		marginBottom: $theme.calendar.weekPaddingBottom,
		paddingTop: '0',
		paddingBottom: '0',
		lineHeight: 'var(--epods--font-height-p)',
	};
};

/* export const DayStyles = ($theme: typeof Theme, $isHighlighted: boolean, $selected: boolean, $isHovered: boolean) => {
	const dayBG = $selected ? {} : { backgroundColor: 'transparent' }; */ // TODO: review v3.0
export const DayStyles = ({ $theme, $isHighlighted, $selected, $isHovered }: any) => {
	const bkColor = $selected
		? {}
		: $isHovered
		? { backgroundColor: $theme.calendar.calendarHeaderBackground }
		: { backgroundColor: 'transparent' };

	return {
		width: $theme.calendar.dayWidth,
		height: $theme.calendar.dayHeight,
		lineHeight: $theme.calendar.dayHeight,
		fontSize: 'var(--epods--font-size-p)',
		paddingBottom: '0',
		paddingTop: '0',
		marginTop: $theme.calendar.marginTop,
		marginBottom: $theme.calendar.marginBottom,
		fontFamily: 'var(--epods--font-secondary)',
		':after': {
			...borderRadius('var(--epods--border-radius)'),
			...borderWidth('0'),
			boxShadow: $isHighlighted ? '0 0 0 0.2rem var(--epods--color-border-focus) inset' : 'transparent',
			fontSize: 'var(--epods--font-size-p)',
			...bkColor,
		},
		':before': {
			...borderRadius('0rem'),
			...borderColor('var(--epods--color-bluegrey-50)'), // range bg
			fontSize: 'var(--epods--font-size-p)',
		},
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
	fontFamily: 'var(--epods--font-secondary)',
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
