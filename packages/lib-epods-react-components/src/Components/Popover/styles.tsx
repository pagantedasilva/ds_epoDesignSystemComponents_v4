import { StyleObject } from 'styletron-react';
import { borderRadius, paddingSize } from '../../Utilities/utils/Theming';

export const popoverBaseStyle = ($theme: any) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
		color: $theme.popover.popoverText,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'none',
		...paddingSize(
			$theme.popover.popoverPadding,
			$theme.popover.popoverPadding,
			$theme.popover.popoverPadding,
			$theme.popover.popoverPadding,
		),
		fontSize: $theme.popover.popoverFontSize,
		lineHeight: $theme.popover.popoverLineHeight,
		...borderRadius('4px !important'),
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const popoverBodyStyle = ($theme: any) => {
	return {
		...borderRadius('4px !important'),
		boxShadow: '0px 2px 6px rgba(28, 55, 89, 0.16), 0px 8px 24px rgba(28, 51, 79, 0.38)',
	}
};

export const popoverArrow = ($theme: any) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
	};
};
