import { styled } from 'baseui';

export const LabelRequiredDotError = styled('span', ({ $theme }) => {
	return {
		width: '1em',
		textAlign: 'center',
		color: 'var(--epods--color-text-primary)',
		display: 'inline-block',
	};
});

export const LabelRequiredDot = styled('span', ({ $theme }) => {
	return {
		width: '1em',
		textAlign: 'center',
		color: 'var(--epods--color-text-primary)',
		display: 'inline-block',
	};
});

export const LabelBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean) => {
	return {
		...$theme.typography.font200,
		color: $disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
	};
};

//TODO: Change hex colors for color palette variables
export const CaptionBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean) => {
	const statusColor = $error ? '#BF360C' : $positive ? '#33691E' : 'var(--epods--color-text-primary)';
	return {
		fontFamily: $theme.typography.fontBaseP.fontFamily,
		fontSize: '1.4rem',
		// TODO: lineHeight: $theme.typography.fontBaseP.lineHeight,
		color: $disabled ? 'var(--epods--color-text-disabled)' : statusColor,
	};
};
