import { paddingSize } from '../../Utilities/utils/Theming';

export const tooltipBaseStyle = ($theme: any) => {
	return {
		backgroundColor: $theme.tooltip.tooltipBackground,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'none',
		...paddingSize(
			$theme.tooltip.tooltipPadding,
			$theme.tooltip.tooltipPadding,
			$theme.tooltip.tooltipPadding,
			$theme.tooltip.tooltipPadding,
		),
		fontSize: $theme.tooltip.tooltipFontSize,
		lineHeight: $theme.tooltip.tooltipLineHeight,
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const tooltipArrow = ($theme: any) => {
	return {
		backgroundColor: $theme.tooltip.tooltipBackground,
	};
};
