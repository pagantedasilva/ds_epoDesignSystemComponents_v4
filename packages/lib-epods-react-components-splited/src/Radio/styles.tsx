import { styled } from 'baseui';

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

export const RadioRoot = $theme => {
	return {
		alignItems: 'center',
		marginRight: '2px',
		marginTop: 0,
		marginBottom: 0,
		marginLeft: '2px',
		padding: '0',
	};
};

export const RadioLabel = ($theme, $disabled, $error, props) => {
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

		color: $disabled ? $theme.colors.labelColorDisabled : $theme.radio.labelColor,
	};
};

export const RadioDescription = ($theme, $disabled, $error, props) => {
	return {
		marginLeft: $theme.radio.decriptionMargin,
		marginBottom: $theme.radio.labelPadding, // TODO: create new variable
		alignItems: 'center',
		/* overflow: 'var(--epods--property-hidden)',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'var(--epods--property-ellipsis)', */

		lineHeight: $theme.radio.descriptionHeight, // TODO: Need to review the CSS framework, it shod be 24px when fontsize is 16px
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: $theme.radio.descriptionSize,

		color: $disabled ? $theme.colors.labelColorDisabled : $theme.radio.decriptionColor,
	};
};

export const RadioInput = ($theme, props) => {
	const mb = props.description ? {} : { margin: '0 0 ' + $theme.radio.labelPadding }; // TODO: create new variable
	return {
		cursor: 'pointer',
		height: $theme.checkbox.tickSize,
		width: $theme.checkbox.tickSize,
		...mb,
	};
};

export const RadioCheckmark = (
	$theme,
	$isFocused,
	$isHovered,
	$isActive,
	$disabled,
	$checked,
	$isIndeterminate,
	props,
) => {
	let defaultBG = $isHovered && !$checked ? { backgroundColor: $theme.colors.tickFillHover } : {};
	defaultBG = $isActive && !$checked ? { backgroundColor: $theme.colors.tickFillActive } : defaultBG;

	let ErrorBG = $checked
		? { backgroundColor: $theme.colors.tickFillErrorSelected }
		: { backgroundColor: $theme.colors.tickFillError };
	ErrorBG = $isActive ? { backgroundColor: $theme.colors.tickFillErrorActive } : ErrorBG;
	ErrorBG = $isHovered
		? $checked
			? { backgroundColor: $theme.colors.tickFillErrorSelectedHover }
			: { backgroundColor: $theme.colors.tickFillErrorHover }
		: ErrorBG;

	const ErrorBorder = $checked
		? { borderWidth: '0' }
		: $isHovered
		? { borderWidth: '1px', borderColor: 'red', borderStyle: 'solid' }
		: { borderWidth: '1px', borderColor: 'red', borderStyle: 'solid' };

	const mb = props.description ? { marginBottom: 0 } : { marginBottom: $theme.radio.labelPadding }; // TODO: create new variable

	const disabledBG = $disabled
		? $checked
			? { background: $theme.radio.tickFillDisabled }
			: { background: $theme.colors.tickFill }
		: {};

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

export const RadioCheckmarkInner = ($theme, $disabled, $checked) => {
	return $disabled
		? $checked
			? { background: $theme.colors.white }
			: { background: $theme.colors.tickFillDisabled }
		: {};
};
