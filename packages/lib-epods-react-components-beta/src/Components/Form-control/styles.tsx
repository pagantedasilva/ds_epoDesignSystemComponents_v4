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

export const LabelBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean) => {
	return {
		fontFamily: $theme.typography.fontBaseP.fontFamily,
		fontSize: $theme.typography.fontBaseP.font200,
		fontWeight: 600, // TODO: Review fonts
		lineHeight: $theme.typography.fontBaseP.lineHeight,
		color: $disabled ? $theme.colors.grey500 : $theme.colors.grey950,
	};
};

export const CaptionBase = ($theme: any, $disabled: boolean, $error: boolean, $positive: boolean) => {
	return {
		fontFamily: $theme.typography.fontBaseP.fontFamily,
		fontSize: '14px',
		// TODO :: lineHeight: $theme.typography.fontBaseP.lineHeight,
		color: $disabled ? $theme.colors.grey500 : $theme.colors.grey950,
	};
};
