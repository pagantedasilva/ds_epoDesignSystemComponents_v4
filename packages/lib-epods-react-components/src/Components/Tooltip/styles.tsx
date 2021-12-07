import { StyleObject } from 'styletron-react';
import { paddingSize } from '../../Utilities/utils/Theming';

export const tooltipBaseStyle = ($theme: any) => {
	return {
		backgroundColor: $theme.tooltip.tooltipBackground,
		fontFamily: 'var(--epods--font-secondary)',
		color: 'var(--epods--color-text-inverted)',
		border: 'none',
		...paddingSize(
			$theme.tooltip.tooltipPaddingTopBottom,
			$theme.tooltip.tooltipPaddingLeftRight,
			$theme.tooltip.tooltipPaddingTopBottom,
			$theme.tooltip.tooltipPaddingLeftRight,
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

export const tooltipBody = ($theme: any) => {
	return {
		boxShadow: '0 0.1rem 0.2rem rgba(94, 124, 143, 0.4)',
		'@media print': {
			visibility: 'hidden',
		},
	} as StyleObject;
};
