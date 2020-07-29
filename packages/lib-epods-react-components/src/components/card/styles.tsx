export const EpoCardGeneralStyles = {
	cardRootStyle: (props: any) => {
		return {
			padding: 'var(--epods--space-inset-m)',
			boxShadow: '0 1px 3px 0px rgba(63, 63, 68, 0.15), 0 0 0 0px rgba(63, 63, 68, 0.05)',
			backgroundColor: 'var(--color_white)',
			margin: props.noMargin ? '0' : 'var(--epods--space-inset-m) 0',
			height: props.fullHeight ? '100%' : 'auto',
		};
	},

	cardHeaderStyle: {
		padding: 'var(--epods--space-inset-m) 0',
	},

	cardHeaderTitleStyle: (icon: any) => {
		const base = { display: 'inline-block', verticalAlign: 'middle', marginBottom: '0' };
		return icon ? { ...base, ...{ paddingLeft: 'var(--epods--space-inset-m)' } } : { ...base };
	},

	cardBodyImage: {
		width: 'var(--epods--card-img-size)',
		height: 'var(--epods--card-img-size)',
		backgroundPosition: 'center',
		backgroundSize: 'cover',
		display: 'inline-block',
		verticalAlign: 'top',
	},

	cardBodyStyle: {
		padding: 'var(--epods--space-inset-l) 0 var(--epods--space-inset-m)',
		fontWeight: '400',
		fontFamily: 'var(--epods--font-secondary)',
	},

	cardFooterStyle: {
		padding: 'var(--epods--space-inset-m) 0',
	},

	cardImageStyle: {
		width: 'var(--epods--card-img-size)',
		height: 'var(--epods--card-img-size)',
	},
};
