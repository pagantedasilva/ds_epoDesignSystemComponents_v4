import { styled } from 'baseui';
import { borderColor, borderStyle, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { ISmartProps } from './types';
import { ALL_STYLES, State, FormState, PseudoState } from '../Checkbox/styles';
import { focusRing } from '../../Themes/base/focusRing';

interface ICheckboxIcon {
	children: any;
	className: string;
}

export const RadioIcon = styled<ICheckboxIcon, 'i', any>('i', ({ $theme }) => {
	return {
		color: $theme.colors.tickMarkFill,
		fontSize: $theme.checkbox.tickSize,
		verticalAlign: '0',
	};
});

export const RadioRoot = ($theme: any) => {
	return {
		alignItems: 'center',
		...marginSize('0', '0.2rem', '0', '0.2rem'),
		...paddingSize('0', '0', '0', '0'),
	};
};

export const RadioLabel = ($theme: any, $disabled: boolean, props: ISmartProps) => {
	const mb = props.description ? {} : { marginBottom: $theme.radio.labelPadding }; // TODO: create new variable
	return {
		...mb,
		paddingLeft: $theme.radio.labelPadding,
		alignItems: 'center',
		overflow: 'hidden',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'ellipsis',

		lineHeight: $theme.radio.labelHeight, // TODO: Need to review the CSS framework, it shod be 2.4rem when fontsize is 1.6rem
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.labelSize,
		marginRight: $theme.radio.labelHPadding,

		color: $disabled ? 'var(--epods--color-text-disabled)' : $theme.radio.labelColor, // TODO: review disabled var is not working properly
	};
};

export const RadioDescription = ($theme: any) => {
	return {
		maxWidth: 'none',
		marginLeft: $theme.radio.descriptionMargin,
		marginBottom: $theme.radio.labelPadding, // TODO: create new variable
		alignItems: 'center',
		lineHeight: $theme.radio.descriptionHeight, // TODO: Need to review the CSS framework, it shod be 2.4rem when fontsize is 1.6rem
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.descriptionSize,
		color: $theme.radio.descriptionColor,
	};
};

export const RadioInput = ($theme: any, props: ISmartProps) => {
	const mb = props.description ? {} : { margin: '0 0 ' + $theme.radio.labelPadding }; // TODO: create new variable
	return {
		cursor: !props.disabled ? 'pointer' : 'not-allowed',
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		...mb,
	};
};

/**
 * Outter dot color control
 */
export const RadioCheckmark = (
	$theme: any,
	$isFocused: boolean,
	$isHovered: boolean,
	$isActive: boolean,
	$disabled: boolean,
	$checked: boolean,
	$isIndeterminate: boolean,
	props: ISmartProps,
) => {
	const state = $checked ? State.CHECKED : State.UNCHECKED;
	const formState = props.error ? FormState.ERROR : FormState.DEFAULT;
	const pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;

	const styles = ALL_STYLES[state][formState][pseudoState];

	return {
		...marginSize('0', '0', '0', '0'),
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		borderStyle: 'solid',
		...borderWidth('0.1rem'),
		...borderColor('transparent'),
		...styles,
		...($isFocused
			? styles.boxShadow
				? // merge box shadow with focus ring
				  {
						boxShadow: `${styles.boxShadow}, 0 0 0 0.2rem var(--epods--color-focus)`,
				  }
				: focusRing
			: {}),
	};
};

export const RadioCheckmarkInner = ($theme: any, $disabled: boolean, $checked: boolean) => {
	return $disabled
		? $checked
			? { backgroundColor: $theme.colors.white }
			: { backgroundColor: $theme.colors.tickFillDisabled }
		: {};
};
