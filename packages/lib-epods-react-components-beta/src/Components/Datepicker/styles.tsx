import { themes } from '@storybook/theming';
import { styled, StyletronComponent } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

export const MonthYearSelectIconContainer: StyletronComponent<any> = styled('div', {
	height: '20px',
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
			...borderRadius('4px'),
			...borderWidth('0'),
			boxShadow: $isHighlighted ? '0 0 0 2px var(--epods--color-focus) inset' : 'transparent',
			fontSize: 'var(--epods--font-size-p)',
			...dayBG,
		},
		':before': {
			...borderRadius('0px'),
			...borderColor('var(--epods--color-bluegrey-50)'), // range bg
			fontSize: 'var(--epods--font-size-p)',
			//...dayBG,
		},
		':last-child:before': {
			borderBottomRightRadius: '4px !important',
			borderTopRightRadius: '4px !important',
		},
		':first-child:before': {
			borderBottomLeftRadius: '4px !important',
			borderTopLeftRadius: '4px !important',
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
	...borderWidth('1px'),
	...borderColor('transparent'),
	...borderStyle('solid'),
	...borderRadius('4px'),
	marginLeft: '4px',
	marginRight: '4px',
	color: '#404955',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: '16px',
	lineHeight: '24px',
	paddingTop: '5px',
	paddingBottom: '5px',
	fontWeiht: '100',
	':hover': {
		border: `1px solid #404955`,
		backgroundColor: 'white',
		color: '#404955',
	},
};
