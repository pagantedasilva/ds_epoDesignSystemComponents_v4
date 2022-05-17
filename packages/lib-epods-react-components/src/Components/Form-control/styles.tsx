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

export const LabelBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean, size: string) => {
	const _size = size || 'default';
	const fontDef = {
		fontSize: 'var(--epods--fcontrol-' + _size + '-label-font-size)',
		lineHeight: 'var(--epods--fcontrol-' + _size + '-label-line-height-size)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
	};
	return {
		...fontDef,
		color: $disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
	};
};

export const CaptionBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean, size: string, warning: boolean) => {
	const statusColor = $error
		? 'var(--epods--color-signal-error-text)'
		: $positive
			? 'var(--epods--color-signal-success-text)'
			: warning ? 'var(--epods--color-signal-warning-text)'
				: 'var(--epods--color-text-rprimary) ';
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
		color: $disabled ? 'var(--epods--color-text-disabled)' : statusColor,
	};
};
