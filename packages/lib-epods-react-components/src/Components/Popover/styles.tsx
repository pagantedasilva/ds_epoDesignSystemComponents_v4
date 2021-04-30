import { StyleObject } from 'styletron-react';
import { borderRadius, paddingSize } from '../../Utilities/utils/Theming';

export const popoverBaseStyle = ($theme: any, props: any) => {
	return {
		backgroundColor: props.backgroundWhite ? 'white' : $theme.popover.popoverBackground,
		color: props.backgroundWhite ? $theme.colors.grey950 : $theme.popover.popoverText,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'none',
		...paddingSize(
			props.accessibilityType === 'tooltip' ? $theme.tooltip.tooltipPaddingV : $theme.popover.popoverPadding,
			props.accessibilityType === 'tooltip' ? $theme.tooltip.tooltipPaddingH : $theme.popover.popoverPadding,
			props.accessibilityType === 'tooltip' ? $theme.tooltip.tooltipPaddingV : $theme.popover.popoverPadding,
			props.accessibilityType === 'tooltip' ? $theme.tooltip.tooltipPaddingH : $theme.popover.popoverPadding,
		),
		fontSize: $theme.popover.popoverFontSize,
		lineHeight: $theme.popover.popoverLineHeight,
		...borderRadius(props.accessibilityType === 'tooltip' ? '0px !important' : '4px !important'),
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
