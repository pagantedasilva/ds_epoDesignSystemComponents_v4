import { StyleObject } from 'styletron-react';
import { paddingSize } from '../../Utilities/utils/Theming';

export const tooltipBaseStyle = ($theme: any) => {
	return {
		backgroundColor: 'var(--epods--color-bg-overlays)',
		fontFamily: 'var(--epods--font-base)',
		color: 'var(--epods--color-text-inverted)',
		border: 'none',
		...paddingSize(
			'var(--epods--space-inset-xs)', //$theme.tooltip.tooltipPaddingTopBottom,
			'var(--epods--space-inset-s)', //$theme.tooltip.tooltipPaddingLeftRight,
			'var(--epods--space-inset-xs)', //$theme.tooltip.tooltipPaddingTopBottom,
			'var(--epods--space-inset-s)', //$theme.tooltip.tooltipPaddingLeftRight,
		),
		fontSize: 'var(--epods--font-size-p)', //$theme.tooltip.tooltipFontSize,
		lineHeight: 'var(--epods--line-height-p)', //$theme.tooltip.tooltipLineHeight,
		zIndex: 'var(--epods--zindex-tooltip)' as any,
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const tooltipArrow = ($theme: any) => {
	return {
		backgroundColor: 'var(--epods--color-bg-overlays)',
	};
};

export const tooltipBody = ($theme: any) => {
	return {
		boxShadow: '0 1px 2px rgba(94, 124, 143, 0.4)',
		'@media print': {
			visibility: 'hidden',
		},
	} as StyleObject;
};
