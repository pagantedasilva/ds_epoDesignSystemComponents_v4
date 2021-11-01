import { styled } from 'baseui';

export const LabelRequiredDotError = styled('span', ({ $theme }) => {
	return {
		width: '1em',
		textAlign: 'center',
		color: $theme.colors.negative,
		display: 'inline-block',
	};
});

export const LabelRequiredDot = styled('span', ({ $theme }) => {
	return {
		width: '1em',
		textAlign: 'center',
		color: $theme.colors.primary,
		display: 'inline-block',
	};
});

export const LabelBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean, size: string) => {
	const _size = size || 'default';
	const fontDef = {
		fontSize: 'var(--epods--fcontrol-' + _size + '-label-font-size)',
		lineHeight: 'var(--epods--fcontrol-' + _size + '-label-line-height-size)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
	};
	return {
		//...$theme.typography.font200,
		...fontDef,
		color: $disabled ? $theme.colors.grey500 : $theme.colors.grey950,
	};
};

//TODO: Change hex colors for color palette variables
export const CaptionBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean, size: string) => {
	const statusColor = $error ? '#BF360C' : $positive ? '#33691E' : $theme.colors.grey950;
	const _size = size || 'default';
	const fontDef = {
		fontSize: 'var(--epods--fcontrol-' + _size + '-caption-font-size)',
		lineHeight: 'var(--epods--fcontrol-' + _size + '-caption-line-height-size)',
		fontFamily: 'var(--epods--font-secondary)',
	};
	return {
		//fontFamily: $theme.typography.fontBaseP.fontFamily,
		...fontDef,
		// TODO: lineHeight: $theme.typography.fontBaseP.lineHeight,
		color: $disabled ? $theme.colors.grey500 : statusColor,
	};
};
