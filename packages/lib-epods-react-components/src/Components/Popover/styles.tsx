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

export const popoverArrow = ($theme: any) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
	};
};
