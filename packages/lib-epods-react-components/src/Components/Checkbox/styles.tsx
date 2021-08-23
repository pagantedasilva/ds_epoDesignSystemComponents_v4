import { styled } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderStyle, borderWidth, marginSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const CheckboxDescription = styled<any, 'div', any>('div', ({ $disabled, $theme, labelplacement }) => {
	return {
		marginLeft: labelplacement === 'left' ? $theme.checkbox.labelHPadding : $theme.checkbox.descriptionMargin,
		marginBottom: $theme.checkbox.labelPadding, // TODO: create new variable
		marginRight: labelplacement === 'left' ? '4.2rem' : $theme.checkbox.labelHPadding,
		//alignItems: 'center',
		textAlign: labelplacement === 'left' ? 'right' : 'left',

		lineHeight: $theme.checkbox.descriptionHeight, // TODO: Need to review the CSS framework, it shod be 2.4rem when fontsize is 1.6rem
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.checkbox.descriptionSize,

		color: $disabled ? $theme.checkbox.labelColorDisabled : $theme.checkbox.descriptionColor,
	};
});

interface ICheckboxIcon {
	children: any;
	className: string;
}

export const CheckboxIcon = (theme: any) => {
	return {
		fill: theme.colors.tickMarkFill,
		color: theme.colors.tickMarkFill,
		fontSize: '1.6rem',
		width: '1.6rem',
		height: '1.6rem',
		/* 	verticalAlign: '0',
		marginLeft: '-0.1rem',
		height: '1.6rem',
		width: '1.6rem',
		textAlign: 'center',
		lineHeight: '1.6rem',
		display: 'block', */
	};
};

interface ICheckboxCustomIcon {
	isfocused: string;
	disabled: boolean;
	children: any;
	className: string;
	checkmarkiconactive?: any;
	checked?: boolean;
}

export const CheckboxCustomIcon = styled<ICheckboxCustomIcon, 'i', any>(
	'i',
	({ checked, checkmarkiconactive, isfocused, disabled, $theme }) => {
		const colorStatus = checked ? checkmarkiconactive || $theme.colors.tickFillSelected : $theme.colors.tickFill;
		return {
			color: disabled ? $theme.colors.tickFillDisabled : colorStatus,
			fontSize: '2.2rem',
			lineHeight: 'var(--epods--line-height-h3)',
			verticalAlign: '0',
			cursor: 'pointer',
			textShadow: isfocused
				? '0 0 0.2rem var(--epods--color-border-focus), 0 0 0.2rem var(--epods--color-border-focus), 0 0 0.2rem var(--epods--color-border-focus), 0 0 0.2rem var(--epods--color-border-focus), 0 0 0.3rem var(--epods--color-border-focus), 0 0 0.3rem var(--epods--color-border-focus)'
				: 'none',
		};
	},
);

export const CheckboxRoot = ($theme: any, props: any) => {
	const aligment = props.labelPlacement === 'left' ? { justifyContent: 'end' } : {};
	return {
		alignItems: 'center',
		...marginSize('0', $theme.checkbox.labelHPadding, '0', '0.2rem'),
		padding: '0',
		...aligment,
	};
};

export const CheckboxLabel = ($theme: typeof Theme, $disabled: boolean, props: IDummyProps) => {
	return {
		paddingLeft: props.children ? $theme.checkbox.labelPadding : '0',
		alignItems: 'center',
		overflow: 'hidden',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'ellipsis',

		lineHeight: $theme.radio.labelHeight, // TODO: Need to review the CSS framework, it shod be 2.4rem when fontsize is 1.6rem
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.labelSize,

		color: $disabled ? $theme.checkbox.labelColorDisabled : $theme.checkbox.labelColor,
	};
};

export const CheckboxInput = ($theme: any) => {
	return {
		cursor: 'pointer',
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
	};
};

export const CheckboxCheckmark = (
	$theme: typeof Theme,
	$isFocused: any,
	$isHovered: any,
	$isActive: any,
	$disabled: any,
	$checked: any,
	$isIndeterminate: any,
	props: any,
) => {
	const BG = $disabled
		? $checked || $isIndeterminate
			? { backgroundColor: $theme.toggle.tickFillDisabledSelected }
			: { backgroundColor: $theme.colors.tickFillDisabled }
		: {};

	let errorBG =
		$checked || $isIndeterminate
			? { backgroundColor: $theme.colors.tickFillErrorSelected }
			: { backgroundColor: $theme.colors.tickFillError };

	errorBG = $isActive ? { backgroundColor: $theme.colors.tickFillErrorActive } : errorBG;

	errorBG = $isHovered
		? $checked || $isIndeterminate
			? { backgroundColor: $theme.colors.tickFillErrorSelectedHover }
			: { backgroundColor: $theme.colors.tickFillErrorHover }
		: errorBG;

	let positiveBG =
		$checked || $isIndeterminate
			? { backgroundColor: $theme.colors.tickFillPositiveSelected }
			: { backgroundColor: $theme.colors.tickFillPositive };

	let disabledBG = { backgroundColor: 'var(--epods--checkbox-tickFillDisabled)' };

	positiveBG = $isActive ? { backgroundColor: $theme.colors.tickFillPositiveActive } : positiveBG;

	positiveBG = $isHovered
		? $checked || $isIndeterminate
			? { backgroundColor: $theme.colors.tickFillPositiveSelectedHover }
			: { backgroundColor: $theme.colors.tickFillPositiveHover }
		: positiveBG;

	const errorBorder =
		$checked || $isIndeterminate || props.disabled
			? {}
			: $isHovered
			? { ...borderWidth('0.1rem'), ...borderColor($theme.colors.tickFillErrorSelected), ...borderStyle('solid') }
			: {
					...borderWidth('0.1rem'),
					...borderColor($theme.colors.tickFillErrorSelected),
					...borderStyle('solid'),
			  };

	const positiveBorder =
		$checked || $isIndeterminate || props.disabled
			? {}
			: $isHovered
			? {
					...borderWidth('0.1rem'),
					...borderColor($theme.colors.tickFillPositiveSelected),
					...borderStyle('solid'),
			  }
			: {
					...borderWidth('0.1rem'),
					...borderColor($theme.colors.tickFillPositiveSelected),
					...borderStyle('solid'),
			  };

	const errorControl = props.error
		? {
				...errorBG,
				...errorBorder,
		  }
		: {};

	const positiveControl = props.positive
		? {
				...positiveBG,
				...positiveBorder,
				color: $disabled ? $theme.colors.tickMarkFillDisabled : $theme.colors.tickMarkFill,
		  }
		: {};

	const disabledControl = props.disabled ? { ...disabledBG } : {};

	return {
		...borderWidth('0.1rem'),
		...borderColor('transparent'),
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		backgroundImage: 'none',
		display: 'flex',
		outline: 'none !important', //TODO: check to remove the !important
		boxShadow: $isFocused ? '0 0 0 0.2rem var(--epods--color-border-focus)' : 'none',
		marginRight: 0,
		marginTop: 0,
		marginBottom: 0,
		marginLeft: 0,
		...BG,
		...positiveControl,
		...errorControl,
		...disabledControl,
	};
};
