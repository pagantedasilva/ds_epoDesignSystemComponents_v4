import { styled } from 'baseui';

interface ICheckboxIcon {
	children: any,
	className: string
}

export const CheckboxIcon = styled<ICheckboxIcon, 'i', any>('i', ({ $theme }) => {
	return {
		color: $theme.colors.tickMarkFill,
		fontSize: $theme.components.checkbox.tickSize,
		verticalAlign: '0'
	};
});

interface ICheckboxCustomIcon {
	isFocused: boolean,
	disabled: boolean,
	children: any,
	className: string,
	checkmarkIconActive?: any,
	checked?: boolean
}

export const CheckboxCustomIcon = styled<ICheckboxCustomIcon, 'i', any>('i', ({ checked, checkmarkIconActive, isFocused, disabled, $theme }) => {
	let colorStatus = checked ? checkmarkIconActive || $theme.colors.tickFillSelected : $theme.colors.tickFill
	return {
		color: disabled ? $theme.colors.tickFillDisabled : colorStatus,
		fontSize: '22px',
		lineHeight: 'var(--epods--line-height-h3)',
		verticalAlign: '0',
		cursor: 'pointer',
		textShadow: isFocused ? '0 0 2px var(--epods--color-focus), 0 0 2px var(--epods--color-focus), 0 0 2px var(--epods--color-focus), 0 0 2px var(--epods--color-focus), 0 0 3px var(--epods--color-focus), 0 0 3px var(--epods--color-focus)' : 'none'
	};
});

export const CheckboxRoot = ($theme) => {
	return {
		alignItems: 'center',
		margin: '0',
		padding: '0'
	}
}

export const CheckboxLabel = ($theme, $disabled, $error, props) => {
	return {
		alignItems: 'center',
		overflow: 'var(--epods--property-hidden)',
		whiteSpace: 'nowrap' as 'nowrap',
		textOverflow: 'var(--epods--property-ellipsis)',

		lineHeight: 'var(--epods--line-height-h3)',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',

		color: $disabled
			? $theme.colors.labelColorDisabled
			: props.positive
				? $theme.colors.labelColorPositive
				: $error || props.error
					? $theme.colors.labelColorError
					: $theme.colors.labelColor,
	}
}

export const CheckboxInput = ($theme) => {
	return {
		cursor: 'pointer',
		height: $theme.components.checkbox.tickSize,
		width: $theme.components.checkbox.tickSize,
	};
}

export const CheckboxCheckmark = ($theme, $isFocused, $isHovered, $isActive, $disabled, $checked, $isIndeterminate, props) => {
	let BG = ($checked || $isIndeterminate) 
		? { backgroundColor: $theme.colors.tickFillPositiveSelected } 
		: { backgroundColor: $theme.colors.tickFillPositive}
	BG = $isActive 
		? { backgroundColor: $theme.colors.tickFillPositiveActive } 
		: BG
	BG = $isHovered ? ($checked || $isIndeterminate)
		? { backgroundColor: $theme.colors.tickFillPositiveSelectedHover }
		: { backgroundColor: $theme.colors.tickFillPositiveHover }
		: BG
	const positiveControl = props.positive ? {
		...BG,
		color: $disabled
			? $theme.colors.tickMarkFillDisabled
			: $theme.colors.tickMarkFill,

	} : {}
	return {
		...{
			borderWidth: 0,
			height: $theme.components.checkbox.tickSize,
			width: $theme.components.checkbox.tickSize,
			backgroundImage: 'none',
			outline: 'none !important',
			boxShadow: $isFocused ? '0 0 0 2px var(--epods--color-focus)' : 'none'
		},
		...positiveControl
	}
}