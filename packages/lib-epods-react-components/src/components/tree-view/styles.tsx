export const labelStyle = {
	alignItems: 'center',
	display: 'flex',
	fontSize: 'var(--epods--font-size-p)',
	fontFamily: 'var(--epods--font-secondary)',
	color: 'var(--epods--color-brand-grey)',
	height: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
};

export const treeLabelStyles = (isSelected: any) => {
	return {
		outlineColor: 'var(--epods--color-focus)',
		backgroundColor: isSelected ? 'var(--epods--color-signal-info-background)' : 'transparent',
		':hover': { backgroundColor: 'var(--epods--color-signal-info-background)' },
	};
};
