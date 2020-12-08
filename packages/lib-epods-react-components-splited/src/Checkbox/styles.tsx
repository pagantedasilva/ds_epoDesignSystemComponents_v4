import { styled } from 'baseui';

interface ICheckboxIcon { 
	children: any, 
	className: string 
}

export const CheckboxIcon = styled<ICheckboxIcon, 'i', any>('i', ({ $theme }) => {
	return {
		color: $theme.colors.tickMarkFill,
		fontSize: $theme.colors.tickSize,
		verticalAlign: '0'
	};
});

interface ICheckboxCustomIcon { 
	isFocused: boolean, 
	disabled: boolean, 
	color: string, 
	children: any, 
	className: string
}

export const CheckboxCustomIcon = styled<ICheckboxCustomIcon, 'i', any>('i', ({ isFocused, disabled, color, $theme }) => {
	return {
		color: disabled ? $theme.colors.tickFillDisabled : color,
		fontSize: '22px',
		lineHeight: 'var(--epods--line-height-h3)',
		verticalAlign: '0',
		cursor: 'pointer',
		boxShadow: isFocused ? '0 0 1px 2px var(--epods--color-focus)' : 'none'
	};
});

export const CheckboxRoot = () => {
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
		height: $theme.colors.tickSize,
		width: $theme.colors.tickSize,
	};
}

export const ChackboxCheckmark = ($theme, $isFocused, $isHovered, $isActive, $disabled, props) => {
	const positiveControl = props.positive ? {
		backgroundColor: $isActive
			? $theme.colors.tickFillPositiveHoverActive
			: $isHovered
				? $theme.colors.tickFillPositiveHover
				: $theme.colors.tickFillPositive,
		':hover': {
			backgroundColor: $theme.colors.tickFillPositiveHover,
		},
		color: $disabled
			? $theme.colors.tickMarkFillDisabled
			: $theme.colors.tickMarkFill,

	} : {}
	return {
		...{
			borderWidth: 0,
			height: $theme.colors.tickSize,
			width: $theme.colors.tickSize,
			backgroundImage: 'none',
			outline: 'none !important',
			boxShadow: $isFocused ? '0 0 1px 2px var(--epods--color-focus)' : 'none'
		},
		...positiveControl
	}
}