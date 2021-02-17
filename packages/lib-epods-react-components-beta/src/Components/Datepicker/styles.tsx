import { styled, StyletronComponent } from 'styletron-react';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

export const MonthYearSelectIconContainer: StyletronComponent<any> = styled('div', {
	height: '20px'
});

export const WeekdayHeaderStyles = {
	color: '#404955',
	fontSize: 'var(--epods--font-size-p)',
	fontFamily: 'var(--epods--font-secondary)',
};

export const DayStyles = ($isHighlighted: boolean, $selected: boolean, $isHovered: boolean) => {
	const dayBG = ($selected && $isHighlighted) ? {backgroundColor: '#E1EDF5'} : {}
	return {
		color: $selected ? '#1674F0' : '#404955',
		fontFamily: $selected ? 'var(--epods--font-secondary-semibold)' : 'var(--epods--font-secondary)',
		':after': {
			...borderRadius('4px'),
			...borderColor($selected ? 'var(--epods--color-focus)' : 'var(--epods--color-grey-200)'),
			fontSize: 'var(--epods--font-size-p)',
			...dayBG
		},
		':before': {
			...borderRadius('0px'),
			...borderColor('var(--epods--color-grey-200)'),
			fontSize: 'var(--epods--font-size-p)',
			...dayBG
		},
		':last-child:before': {
			borderBottomRightRadius: '4px !important',
			borderTopRightRadius: '4px !important',
		},
		':first-child:before': {
			borderBottomLeftRadius: '4px !important',
			borderTopLeftRadius: '4px !important',
		}
	};
};


export const DatepickerSpacingGlobal = {
	paddingLeft: "28px",
	paddingRight: "28px"
}

export const DatepickerSpacingWeek = {
	paddingBottom: '0',
	marginTop: '0',
	marginBottom: '0',
	paddingTop: '0'
}

export const DatepickerMothSelectorOption = {
	...borderWidth('1px'),
	...borderColor('transparent'),
	...borderStyle('solid'),
	...borderRadius('4px'),
	marginLeft: "4px",
	marginRight: "4px",
	color: '#404955',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: '16px',
	lineHeight: '24px',
	paddingTop: '5px',
	paddingBottom: '5px',
	fontWeiht: '100',
	":hover": {
		border: `1px solid #404955`,
		backgroundColor: "white",
		color: '#404955',
	}
}