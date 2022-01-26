export const baseAccordeonStyle = {};

export const panelContentStyles = (status: any) => {
	return {
		style: {
			paddingTop: status ? 'var(--epods--space-inset-m)' : '0',
			paddingright: status ? 'var(--epods--space-inset-m)' : '0',
			paddingBottom: status ? 'var(--epods--space-inset-m)' : '0',
			paddingLeft: status ? 'var(--epods--space-inset-m)' : '0',
			transitionDuration: '0s',
			backgroundColor: 'var(--epods--color-bg-transparent)',
			color: 'var(--epods--color-text-primary)',
			fontFamily: 'var(--epods--font-base)',
			fontSize: 'var(--epods--font-size-p)',
		},
	};
};

export const panelPanelConatinerStyles = {
	style: {
		marginLeft: '0',
		border: 'none',
	},
};

export const decoupledPanelPanelContainerStyles = () => {
	return {
		marginLeft: '0',
		border: 'none',
	};
};
export const decoupledPanelPanelContainerCoverStyles = () => {
	return {
		position: 'absolute',
		zIndex: 2,
		marginLeft: '0',
		border: 'none',
	};
};

export const decoupledPanelContentStyles = (props: any) => {
	return {
		style: {
			backgroundColor: 'var(--epods--color-bg-transparent)',
			color: 'var(--epods--color-text-primary)',
			fontFamily: 'var(--epods--font-base)',
			fontSize: 'var(--epods--font-size-p)',
			paddingTop: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			paddingright: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			paddingBottom: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			paddingLeft: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			transitionDuration: '0s',
			display: props.expanded ? 'block' : 'none',
			borderTopWidth: '1px',
			borderRightWidth: '1px',
			borderBottomWidth: '1px',
			borderLeftWidth: '1px',
			borderStyle: 'solid',
			borderTopColor: 'var(--epods--color-border)',
			borderRightColor: 'var(--epods--color-border)',
			borderBottomColor: 'var(--epods--color-border)',
			borderLeftColor: 'var(--epods--color-border)',
			boxShadow: 'var(--epods--box-shadow-third-bottom)',
			borderRadius: 'var(--epods--border-radius)',
		},
	};
};
