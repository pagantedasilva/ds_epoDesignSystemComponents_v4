export const tooltipBaseStyle = ($theme: any) => {
	return {
		backgroundColor: $theme.tooltip.tooltipBackground,
		fontFamily: 'var(--epods--font-secondary)',
		border: 'var(--epods--property-none)',
		padding: $theme.tooltip.tooltipPadding,
		fontSize: $theme.tooltip.tooltipFontSize,
		lineHeight: $theme.tooltip.tooltipLineHeight,
		':hover': {
			cursor: 'var(--epods--property-pointer)',
		},
	};
};

export const tooltipArrow = ($theme: any) => {
	return {
		backgroundColor: $theme.tooltip.tooltipBackground,
	};
};
