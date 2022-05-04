import { styled } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderStyle, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps, TSize } from './types';
import { focusRing, focusRingNoGap } from '../../Themes/base/focusRing';

export const CheckboxDescription = styled<any, 'div', any>('div', ({ $disabled, $theme, labelplacement }) => {
	return {
		marginLeft: labelplacement === 'left' ? $theme.checkbox.labelHPadding : $theme.checkbox.descriptionMargin,
		marginBottom: $theme.checkbox.labelPadding,
		marginRight: labelplacement === 'left' ? '42px' : $theme.checkbox.labelHPadding,
		textAlign: labelplacement === 'left' ? 'right' : 'left',

		lineHeight: $theme.checkbox.descriptionHeight,
		fontFamily: 'var(--epods--font-base)',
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
		fontSize: '16px',
		width: '16px',
		height: '16px',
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
			width: '16px',
			height: '16px',
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			color: disabled ? $theme.colors.tickFillDisabled : colorStatus,
			fontSize: '22px',
			lineHeight: 'var(--epods--line-height-h3)',
			verticalAlign: '0',
			cursor: disabled ? 'not-allowed' : 'pointer',
			textShadow: isfocused
				? '0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus)'
				: 'none',
		};
	},
);

export const CheckboxRoot = ($theme: any, props: any) => {
	const aligment = props.labelPlacement === 'left' ? { justifyContent: 'end' } : {};
	return {
		alignItems: 'center',
		...marginSize('0', $theme.checkbox.labelHPadding, '0', '2px'),
		...paddingSize('0', '0', '0', '0'),
		...aligment,
		position: 'relative' as any
	};
};

export const CheckBoxFontSize: any = {
	mini: 'var(--epods--checkbox-label-mini-font-size)',
	compact: 'var(--epods--checkbox-label-compact-font-size)',
	default: 'var(--epods--checkbox-label-default-font-size)',
	large: 'var(--epods--checkbox-label-large-font-size)'
}

export const CheckBoxLineHeight: any = {
	mini: 'var(--epods--checkbox-label-mini-line-height)',
	compact: 'var(--epods--checkbox-label-compact-line-height)',
	default: 'var(--epods--checkbox-label-default-line-height)',
	large: 'var(--epods--checkbox-label-large-line-height)'
}

export const CheckboxLabel = ($theme: typeof Theme, $disabled: boolean, props: IDummyProps) => {
	return {
		paddingLeft: props.children ? $theme.checkbox.labelPadding : '0',
		alignItems: 'center',
		overflow: 'hidden',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'ellipsis',

		fontFamily: 'var(--epods--font-base)',

		color: $disabled ? $theme.checkbox.labelColorDisabled : $theme.checkbox.labelColor,
		fontSize: CheckBoxFontSize[props.size || 'default'],
		lineHeight: CheckBoxLineHeight[props.size || 'default'],
	};
};

export const CheckboxInput = ($theme: any, $disabled: boolean) => {
	return {
		cursor: $disabled ? 'not-allowed' : 'pointer',
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		zIndex: 2
	};
};

export enum State {
	CHECKED = 'CHECKED',
	UNCHECKED = 'UNCHECKED',
}
export enum FormState {
	DEFAULT = 'DEFAULT',
	ERROR = 'ERROR',
}
export enum PseudoState {
	DEFAULT = 'DEFAULT',
	HOVER = 'HOVER',
	DISABLED = 'DISABLED',
}

export const ALL_STYLES: any = {
	//Record<State, Record<FormState, Record<PseudoState, StyleObject>>> = { // TODO: check
	[State.CHECKED]: {
		[FormState.DEFAULT]: {
			[PseudoState.DEFAULT]: {
				backgroundColor: 'var(--epods--checkbox-tickFillSelected)',
				...borderColor('var(--epods--checkbox-tickFillSelected)'),
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			},
			[PseudoState.HOVER]: {
				// Not on DS (copy of default)
				backgroundColor: 'var(--epods--checkbox-tickFillSelected)',
				...borderColor('var(--epods--checkbox-tickFillSelected)'),
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			},
			[PseudoState.DISABLED]: {
				backgroundColor: 'var(--epods--color-bg-primary-disabled)',
				...borderColor('var(--epods--color-border-light)'),
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			},
		},
		[FormState.ERROR]: {
			[PseudoState.DEFAULT]: {
				// not in DS
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			},
			[PseudoState.HOVER]: {
				// not in DS
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			},
			[PseudoState.DISABLED]: {
				// not in DS
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			},
		},
	},
	[State.UNCHECKED]: {
		[FormState.DEFAULT]: {
			[PseudoState.DEFAULT]: {
				backgroundColor: 'var(--epods--color-bluegrey-200)',
				...borderColor('var(--epods--color-bluegrey-500)'),
				boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2.01px inset',
			},
			[PseudoState.HOVER]: {
				backgroundColor: 'var(--epods--color-bluegrey-100)',
				...borderColor('var(--epods--color-bluegrey-500)'),
				boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2.01px inset',
			},
			[PseudoState.DISABLED]: {
				backgroundColor: 'var(--epods--color-bg-inactive-boxes-disabled)',
				...borderColor('var(--epods--color-border-light)'),
				boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2.01px inset',
			},
		},
		[FormState.ERROR]: {
			[PseudoState.DEFAULT]: {
				backgroundColor: 'var(--epods--color-bluegrey-200)',
				...borderColor('var(--epods--color-bg-toggle-error)'),
				boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2.01px inset',
			},
			[PseudoState.HOVER]: {
				backgroundColor: 'var(--epods--color-bluegrey-100)',
				...borderColor('var(--epods--color-bg-toggle-error)'),
				boxShadow: 'var(--epods--color-bg) 0px 0px 0px 2.01px inset',
			},
			[PseudoState.DISABLED]: {
				// Not on DS
			},
		},
	},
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
	const state = $checked || $isIndeterminate ? State.CHECKED : State.UNCHECKED;
	const formState = props.error ? FormState.ERROR : FormState.DEFAULT;
	const pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;
	const styles = ALL_STYLES[state][formState][pseudoState];

	return {
		// override for base web defaults
		...marginSize('0', '0', '0', '0'),
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		...borderStyle('solid'),
		...borderWidth('1px'),
		...borderColor('transparent'),
		...styles,
		// if it has an error, override focus ring color
		...(props.error
			? {
				'--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
			}
			: {}),
		...($isFocused
			? $checked || $isIndeterminate
				? // if checked, add the focusring with gap, otherwise, merge inner box
				// shadow on the focusRingNGap
				focusRing
				: {
					...focusRingNoGap,
					boxShadow: `${styles.boxShadow}, ${focusRingNoGap.boxShadow}`,
				}
			: {}),
	};
};
