import { StyleObject } from 'styletron-react';

export const popoverContainer = {
	display: 'flex',
	flexDirection: 'column',
} as StyleObject;

export const popoverBaseStyle = ($theme: any) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
		color: $theme.popover.popoverText,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'none',
		padding: $theme.popover.popoverPadding,
		fontSize: $theme.popover.popoverFontSize,
		lineHeight: $theme.popover.popoverLineHeight,
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const popoverArrow = ($theme: any) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
	};
};

export const popoverDSComponent = ($theme: any) => {
	return {
		marginTop: $theme.popover.popoverDSComponentMarginTop,
	};
};
