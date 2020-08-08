export const baseAccordeonStyle = {};

export const panelContentStyles = (_status: any) => {
	return {
		style: {
			paddingTop: '0',
			paddingright: '0',
			paddingBottom: '0',
			paddingLeft: '0',
			transitionDuration: '0s',
			backgroundColor: '#f6f6f6',
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: 'var(--epods--font-size-p)',
		},
	};
};
export const panelContentInsetStyles = {
	paddingTop: 'var(--epods--space-inset-m)',
	paddingright: 'var(--epods--space-inset-m)',
	paddingBottom: 'var(--epods--space-inset-m)',
	paddingLeft: 'var(--epods--space-inset-m)',
};

export const panelPanelConatinerStyles = {
	style: {
		marginLeft: '0',
		borderStyle: 'solid',
		borderWidth: '1px',
		borderColor: '#c0c5c7',
	},
};

// export const panelHeaderStyles = {
// 	style: {
// 		boxShadow: '0px 4px 6px -6px black',
// 		justifyContent: 'start',
// 		paddingLeft: '40px',
// 		position: 'relative',
// 		fontSize: 'var(--epods--font-size-h5',
// 	},
// };

export const decoupledPanelPanelContainerStyles = () => {
	return {
		marginLeft: '0',
		borderStyle: 'solid',
		borderWidth: '1px',
		borderColor: '#c0c5c7',
	};
};
export const decoupledPanelPanelContainerCoverStyles = () => {
	return {
		position: 'absolute',
		zIndex: 2,
		marginLeft: '0',
		borderStyle: 'solid',
		borderWidth: '1px',
		borderColor: '#c0c5c7',
	};
};

export const decoupledPanelContentStyles = (props: any) => {
	return {
		style: {
			backgroundColor: '#f6f6f6',
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: 'var(--epods--font-size-p)',
			paddingTop: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			paddingright: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			paddingBottom: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			paddingLeft: props.expanded ? 'var(--epods--space-inset-m)' : '0',
			transitionDuration: '0s',
		},
	};
};
