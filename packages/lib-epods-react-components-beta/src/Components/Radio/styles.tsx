import { styled } from 'baseui';
import { IDummyProps, ISmartProps } from './types';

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

interface ICheckboxCustomIcon {
	isFocused: boolean;
	disabled: boolean;
	children: any;
	className: string;
	checkmarkIconActive?: any;
	checked?: boolean;
}

export const RadioRoot = ($theme: any) => {
	return {
		alignItems: 'center',
		marginRight: '2px',
		marginTop: 0,
		marginBottom: 0,
		marginLeft: '2px',
		padding: '0',
	};
};

export const RadioLabel = ($theme: any, $disabled: boolean, props: IDummyProps) => {
	const mb = props.description ? {} : { marginBottom: $theme.radio.labelPadding }; // TODO: create new variable
	return {
		...mb,
		paddingLeft: $theme.radio.labelPadding,
		alignItems: 'center',
		overflow: 'var(--epods--property-hidden)',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'var(--epods--property-ellipsis)',

		lineHeight: $theme.radio.labelHeight, // TODO: Need to review the CSS framework, it shod be 24px when fontsize is 16px
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.labelSize,
		marginRight: $theme.radio.labelHPadding,

		color: $disabled ? 'var(--epods--color-grey-500)' : $theme.radio.labelColor, // TODO: review disabled var is not working properly
	};
};

export const RadioDescription = ($theme: any) => {
	return {
		marginLeft: $theme.radio.descriptionMargin,
		marginBottom: $theme.radio.labelPadding, // TODO: create new variable
		alignItems: 'center',
		lineHeight: $theme.radio.descriptionHeight, // TODO: Need to review the CSS framework, it shod be 24px when fontsize is 16px
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.descriptionSize,
		color: $theme.radio.descriptionColor,
	};
};

export const RadioInput = ($theme: any, props: IDummyProps) => {
	const mb = props.description ? {} : { margin: '0 0 ' + $theme.radio.labelPadding }; // TODO: create new variable
	return {
		cursor: 'pointer',
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		...mb,
	};
};

/**
 * Outter dot color control
 *
 * @param $theme
 * @param $isFocused
 * @param $isHovered
 * @param $isActive
 * @param $disabled
 * @param $checked
 * @param $isIndeterminate
 * @param props
 */
export const RadioCheckmark = (
	$theme: any,
	$isFocused: boolean,
	$isHovered: boolean,
	$isActive: boolean,
	$disabled: boolean,
	$checked: boolean,
	$isIndeterminate: boolean,
	props: IDummyProps,
) => {
	// Default variant filling outter setup
	let defaultBG =
		$isHovered && !$checked
			? { backgroundColor: $theme.colors.tickFillHover }
			: { backgroundColor: $theme.colors.tickFill };

	defaultBG = $isActive && !$checked ? { backgroundColor: $theme.colors.tickFillActive } : defaultBG;

	defaultBG = $checked ? { backgroundColor: $theme.colors.tickFillSelected } : defaultBG;

	defaultBG = $checked && $isHovered ? { backgroundColor: $theme.colors.tickFillSelectedHover } : defaultBG;

	// Error variant filling outter setup
	let ErrorBG = $checked
		? { backgroundColor: $theme.colors.tickFillErrorSelected }
		: { backgroundColor: $theme.colors.tickFillError };

	ErrorBG = $isActive ? { backgroundColor: $theme.colors.tickFillErrorActive } : ErrorBG;

	ErrorBG = $isHovered
		? $checked
			? { backgroundColor: $theme.colors.tickFillErrorSelectedHover }
			: { backgroundColor: $theme.colors.tickFillErrorHover }
		: ErrorBG;

	// Error variant border outter setup
	const ErrorBorder = $checked
		? { borderWidth: '0' }
		: $isHovered
		? { borderWidth: '1px', borderColor: 'red', borderStyle: 'solid' }
		: { borderWidth: '1px', borderColor: 'red', borderStyle: 'solid' };

	// Margin control depending on the description prop
	const mb = props.description ? { marginBottom: 0 } : { marginBottom: $theme.radio.labelPadding }; // TODO: create new variable

	// Disabled variant
	const disabledBG = $disabled
		? $checked
			? { backgroundColor: $theme.radio.tickFillDisabled }
			: { backgroundColor: $theme.colors.tickFillHover }
		: {};

	// Grouping all error setups (background and border)
	const errorControl = props.error
		? {
				...ErrorBorder,
				...ErrorBG,
				color: $disabled ? $theme.colors.tickMarkFillDisabled : $theme.colors.tickMarkFill,
		  }
		: {};

	return {
		...{
			borderWidth: 0,
			height: $theme.checkbox.tickSize,
			width: $theme.checkbox.tickSize,
			backgroundImage: 'none',
			outline: 'none !important',
			boxShadow: $isFocused ? '0 0 0 2px var(--epods--color-focus)' : 'none',
			marginRight: 0,
			marginTop: 0,
			...mb,
			marginLeft: 0,
		},
		...defaultBG,
		...errorControl,
		...disabledBG,
	};
};

export const RadioCheckmarkInner = ($theme: any, $disabled: boolean, $checked: boolean) => {
	return $disabled
		? $checked
			? { backgroundColor: $theme.colors.white }
			: { backgroundColor: $theme.colors.tickFillHover }
		: {};
};
