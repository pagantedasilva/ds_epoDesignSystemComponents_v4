import { styled } from 'baseui';

export const CheckboxDescription = styled<any, 'div', any>('div', ({ $disabled, $theme, labelPlacement }) => {
	return {
		marginLeft: labelPlacement == "left" ? $theme.checkbox.labelHPadding : $theme.checkbox.descriptionMargin,
		marginBottom: $theme.checkbox.labelPadding, // TODO: create new variable
		marginRight: labelPlacement == "left" ? "42px" : $theme.checkbox.labelHPadding,
		//alignItems: 'center',
		textAlign: labelPlacement == "left" ? "right" : "left",

		lineHeight: $theme.checkbox.descriptionHeight, // TODO: Need to review the CSS framework, it shod be 24px when fontsize is 16px
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.checkbox.descriptionSize,

		color: $disabled ? $theme.colors.labelColorDisabled : $theme.checkbox.descriptionColor,
	};
});

interface ICheckboxIcon {
	children: any;
	className: string;
}

export const CheckboxIcon = styled<ICheckboxIcon, 'i', any>('i', ({ $theme }) => {
	return {
		color: $theme.colors.tickMarkFill,
		fontSize: $theme.checkbox.tickSize,
		verticalAlign: '0',
		marginTop: '-1px',
		marginLeft: '-1px',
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

export const CheckboxCustomIcon = styled<ICheckboxCustomIcon, 'i', any>(
	'i',
	({ checked, checkmarkIconActive, isFocused, disabled, $theme }) => {
		const colorStatus = checked ? checkmarkIconActive || $theme.colors.tickFillSelected : $theme.colors.tickFill;
		return {
			color: disabled ? $theme.colors.tickFillDisabled : colorStatus,
			fontSize: '22px',
			lineHeight: 'var(--epods--line-height-h3)',
			verticalAlign: '0',
			cursor: 'pointer',
			textShadow: isFocused
				? '0 0 2px var(--epods--color-focus), 0 0 2px var(--epods--color-focus), 0 0 2px var(--epods--color-focus), 0 0 2px var(--epods--color-focus), 0 0 3px var(--epods--color-focus), 0 0 3px var(--epods--color-focus)'
				: 'none',
		};
	},
);

export const CheckboxRoot = ($theme: any, props: any) => {
	const aligment = props.labelPlacement == "left" ? {justifyContent: "end"} : {}
	return {
		alignItems: 'center',
		marginTop: 0,
		marginBottom: 0,
		marginLeft: '2px',
		padding: '0',
		marginRight: $theme.checkbox.labelHPadding,

		...aligment,
	};
};
export const CheckboxLabel = ($theme: any, $disabled: any) => {

	return {
		paddingLeft: $theme.checkbox.labelPadding,
		alignItems: 'center',
		overflow: 'hidden',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'ellipsis',

		lineHeight: $theme.radio.labelHeight, // TODO: Need to review the CSS framework, it shod be 24px when fontsize is 16px
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.labelSize,

		color: $disabled ? $theme.colors.labelColorDisabled : $theme.colors.labelColor,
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
	$theme: any,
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
			
	let disabledBG = { backgroundColor: "var(--epods--checkbox-tickFillDisabled)" }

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
			? { ...borderWidth('1px'), ...borderColor($theme.colors.tickFillErrorSelected), ...borderStyle('solid') }
			: { ...borderWidth('1px'), ...borderColor($theme.colors.tickFillErrorSelected), ...borderStyle('solid') };

	const positiveBorder =
		$checked || $isIndeterminate || props.disabled
			? {}
			: $isHovered
			? { ...borderWidth('1px'), ...borderColor($theme.colors.tickFillPositiveSelected), ...borderStyle('solid') }
			: { ...borderWidth('1px'), ...borderColor($theme.colors.tickFillPositiveSelected), ...borderStyle('solid') };

	const errorControl = props.error ? {
		...errorBG,
		...errorBorder,
	} : {};

	const positiveControl = props.positive ? {
		...positiveBG,
		...positiveBorder,
		color: $disabled ? $theme.colors.tickMarkFillDisabled : $theme.colors.tickMarkFill,
	} : {};

	const disabledControl = props.disabled ? { ...disabledBG } : {};

	return {
		...borderWidth('1px'),
		...borderColor('transparent'),
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		backgroundImage: 'none',
		outline: 'none !important',
		boxShadow: $isFocused ? '0 0 0 2px var(--epods--color-focus)' : 'none',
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

const borderWidth = (value: string) => {
	return {
		borderTopWidth: value,
		borderBottomWidth: value,
		borderRightWidth: value,
		borderLeftWidth: value,
	}
}
const borderColor = (value: string) => {
	return {
		borderTopColor: value,
		borderBottomColor: value,
		borderRightColor: value,
		borderLeftColor: value,
	}
}
const borderStyle = (value: string) => {
	return {
		borderTopStyle: value,
		borderBottomStyle: value,
		borderRightStyle: value,
		borderLeftStyle: value,
	}
}