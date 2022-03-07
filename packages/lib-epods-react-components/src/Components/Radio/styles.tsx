import { styled } from 'baseui';
import { borderColor, borderWidth, marginSize, paddingSize, borderStyle } from '../../Utilities/utils/Theming';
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
		...marginSize('0', '2px', '0', '2px'),
		...paddingSize('0', '0', '0', '0'),
		position: 'relative' as any
	};
};

export const RadioLabel = ($theme: any, $disabled: boolean, props: ISmartProps) => {
	return {
		paddingLeft: $theme.radio.labelPadding,
		alignItems: 'center',
		overflow: 'hidden',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'ellipsis',

		lineHeight:
			props.size === 'large'
				? 'var(--epods--checkbox-label-large-line-height)'
				: props.size === 'compact'
					? 'var(--epods--checkbox-label-compact-line-height)'
					: props.size === 'mini'
						? 'var(--epods--checkbox-label-mini-line-height)'
						: 'var(--epods--checkbox-label-default-line-height)',
		fontFamily: 'var(--epods--font-base)',
		fontSize:
			props.size === 'large'
				? 'var(--epods--checkbox-label-large-font-size)'
				: props.size === 'compact'
					? 'var(--epods--checkbox-label-compact-font-size)'
					: props.size === 'mini'
						? 'var(--epods--checkbox-label-mini-font-size)'
						: 'var(--epods--checkbox-label-default-font-size)',
		marginRight: $theme.radio.labelHPadding,

		color: $disabled ? 'var(--epods--color-text-disabled)' : $theme.radio.labelColor,
	};
};

export const RadioDescription = ($theme: any) => {
	return {
		maxWidth: 'none',
		marginLeft: $theme.radio.descriptionMargin,
		marginBottom: $theme.radio.labelPadding,
		alignItems: 'center',
		lineHeight: $theme.radio.descriptionHeight,
		fontFamily: 'var(--epods--font-base)',
		fontSize: $theme.radio.descriptionSize,
		color: $theme.radio.descriptionColor,
	};
};

export const RadioInput = ($theme: any, props: ISmartProps) => {
	const marginBottom = props.description
		? {}
		: {
			marginTop: '0',
			marginRight: '0',
			marginBottom: $theme.radio.labelPadding,
			marginLeft: '0',
		}; // TODO: create new variable
	return {
		cursor: !props.disabled ? 'pointer' : 'not-allowed',
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		...marginBottom,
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
		...borderStyle('solid'),
		...borderWidth('1px'),
		...borderColor('transparent'),
		...styles,
		...(props.error
			? {
				'--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
			}
			: {}),
		...($isFocused ? focusRing : {}),
	};
};

export const RadioCheckmarkInner = ($theme: any, $disabled: boolean, $checked: boolean) => {
	return $disabled
		? $checked
			? { backgroundColor: 'var(--epods--color-text-inverted)' }
			: { backgroundColor: 'var(--epods--color-bg-inactive-boxes-disabled)' }
		: {};
};
