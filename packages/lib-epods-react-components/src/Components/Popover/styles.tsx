import { Theme } from 'src/Themes/themeProvider/ThemeProvider';
import { PopoverProps, StatefulPopoverProps } from '.';
import { borderRadius, paddingSize } from '../../Utilities/utils/Theming';

export const popoverBaseStyle = ($theme: typeof Theme, props: StatefulPopoverProps & PopoverProps) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
		color: $theme.popover.popoverText,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'none',
		...paddingSize(
			props.accessibilityType === 'tooltip'
				? $theme.tooltip.tooltipPaddingTopBottom
				: $theme.popover.popoverPadding,
			props.accessibilityType === 'tooltip'
				? $theme.tooltip.tooltipPaddingLeftRight
				: $theme.popover.popoverPadding,
			props.accessibilityType === 'tooltip'
				? $theme.tooltip.tooltipPaddingTopBottom
				: $theme.popover.popoverPadding,
			props.accessibilityType === 'tooltip'
				? $theme.tooltip.tooltipPaddingLeftRight
				: $theme.popover.popoverPadding,
		),
		fontSize: $theme.popover.popoverFontSize,
		lineHeight: $theme.popover.popoverLineHeight,
		//TODO: remove !important
		...borderRadius(
			props.accessibilityType === 'tooltip' ? '0rem !important' : 'var(--epods--border-radius) !important',
		),
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const popoverBodyStyle = ($theme: typeof Theme) => {
	//TODO: Change hex/rgba colors for color palette variables
	return {
		...borderRadius('var(--epods--border-radius) !important'),
		boxShadow: '0 0.2rem 0.6rem rgba(28, 55, 89, 0.16), 0 0.8rem 2.4rem rgba(28, 51, 79, 0.38)',
	};
};

export const popoverArrow = ($theme: typeof Theme, props: StatefulPopoverProps & PopoverProps) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
	};
};
