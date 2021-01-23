export const pBarCustomBar = {
	height: 'var(--epods--icon-size-medium)',
};

export const pBarLabelStyle = {
	height: 'var(--epods--line-height-h4)',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	fontWeight: 'var(--epods--property-normal)',
	fontStretch: 'var(--epods--property-normal)',
	fontStyle: 'var(--epods--property-normal)',
	lineHeight: 'var(--epods--line-height-input)',
	letterSpacing: 'var(--epods--property-normal)',
	color: 'var(--epods--color-toggle-label)',
};

export const pBarLabelStyleCustom = {
	height: 'var(--epods--font-size-h3)',
	fontFamily: 'var(--epods--font-secondary-bold)',
	fontSize: 'var(--epods--font-size-h4)',
	fontWeight: 'var(--epods--property-bold)',
	fontStretch: 'var(--epods--property-normal)',
	fontStyle: 'var(--epods--property-normal)',
	lineHeight: 'var(--epods--property-normal)',
	letterSpacing: 'var(--epods--property-normal)',
	color: 'var(--epods--color-white, 0.94)',
};

export const barProgressStyle = (props: any) => {
	return {
		color: 'var(--epods--color-white)',
		position: 'var(--epods--property-position-relative)',
		':after': {
			position: 'var(--epods--property-position-absolute)',
			content: props > 5 ? `"${props}%"` : '',
			right: 'var(--epods--right-progress-bar-10)',
		},
	};
};
