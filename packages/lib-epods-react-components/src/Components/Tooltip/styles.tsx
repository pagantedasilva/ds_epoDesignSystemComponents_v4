import { relative } from 'path';
import { paddingSize } from '../../Utilities/utils/Theming';

export const tooltipBaseStyle = ($theme: any) => {
	return {
		backgroundColor: $theme.tooltip.tooltipBackground,
		fontFamily: 'var(--epods--font-secondary)',
		color: 'var(--epods--color-text-inverted)',
		border: 'none',
		...paddingSize(
			$theme.tooltip.tooltipPaddingLeftRight,
			$theme.tooltip.tooltipPaddingTopBottom,
			$theme.tooltip.tooltipPaddingLeftRight,
			$theme.tooltip.tooltipPaddingTopBottom,
		),
		fontSize: $theme.tooltip.tooltipFontSize,
		lineHeight: $theme.tooltip.tooltipLineHeight,
		zIndex: 'var(--epods--zindex-tooltip)' as any,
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
