import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { PopoverProps, StatefulPopoverProps } from '.';
import { borderRadius, paddingSize } from '../../Utilities/utils/Theming';

export const popoverBaseStyle = ($theme: typeof Theme, props: StatefulPopoverProps & PopoverProps) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
		color: $theme.popover.popoverText,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'none',
		...paddingSize(
			$theme.tooltip.tooltipPaddingLeftRight,
			$theme.tooltip.tooltipPaddingLeftRight,
			$theme.tooltip.tooltipPaddingLeftRight,
			$theme.tooltip.tooltipPaddingLeftRight,
		),
		fontSize: $theme.popover.popoverFontSize,
		lineHeight: $theme.popover.popoverLineHeight,
		//TODO: remove !important
		...borderRadius('0rem !important'),
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const popoverArrow = ($theme: typeof Theme, props: StatefulPopoverProps & PopoverProps) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
	};
};
