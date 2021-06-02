import { styled, StyletronComponent } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

export const MonthYearSelectIconContainer: StyletronComponent<any> = styled('div', {
	height: '2rem',
});

export const WeekdayHeaderStyles = ($theme: typeof Theme) => {
	return {
		color: '#404955',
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

export const DayStyles = ($theme: typeof Theme, $isHighlighted: boolean, $selected: boolean, $isHovered: boolean) => {
	const dayBG = $selected ? {} : { backgroundColor: 'var(--epods--color-bluegrey-100)' };
	return {
		//color: $selected ? '#1674F0' : '#404955',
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
			...borderRadius('0.4rem'),
			...borderWidth('0'),
			boxShadow: $isHighlighted ? '0 0 0 0.2rem var(--epods--color-focus) inset' : 'transparent',
			fontSize: 'var(--epods--font-size-p)',
			...dayBG,
		},
		':before': {
			...borderRadius('0rem'),
			...borderColor('var(--epods--color-bluegrey-50)'), // range bg
			fontSize: 'var(--epods--font-size-p)',
			//...dayBG,
		},
		':last-child:before': {
			borderBottomRightRadius: '0.4rem !important',
			borderTopRightRadius: '0.4rem !important',
		},
		':first-child:before': {
			borderBottomLeftRadius: '0.4rem !important',
			borderTopLeftRadius: '0.4rem !important',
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
	...borderRadius('0.4rem'),
	marginLeft: '0.4rem',
	marginRight: '0.4rem',
	color: '#404955',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: '1.6rem',
	lineHeight: '2.4rem',
	paddingTop: '0.5rem',
	paddingBottom: '0.5remrem',
	fontWeiht: '100',
	':hover': {
		border: `0.1rem solid #404955`,
		backgroundColor: 'white',
		color: '#404955',
	},
};
