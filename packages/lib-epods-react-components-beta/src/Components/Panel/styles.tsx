import { borderColor, borderStyle, borderWidth, paddingSize } from "../../Utilities/utils/Theming";

/* eslint-disable @typescript-eslint/no-unused-vars */
export const baseAccordeonStyle = {};

export const panelContentStyles = (_status: any) => {
	return {
		style: {
			...paddingSize('0', '0', '0', '0'),
			transitionDuration: '0s',
			backgroundColor: '#f6f6f6',
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: 'var(--epods--font-size-p)',
		},
	};
};
export const panelContentInsetStyles = {

	...paddingSize('var(--epods--space-inset-m)',
		'var(--epods--space-inset-m)',
		'var(--epods--space-inset-m)',
		'var(--epods--space-inset-m)'),
};

export const panelPanelConatinerStyles = {
	style: {
		marginLeft: '0',
		...borderStyle('solid'),
		...borderWidth('1px'),
		...borderColor('#c0c5c7'),
	},
};

export const panelHeaderStyles = {
	style: {
		boxShadow: '0px 4px 6px -6px black',
		justifyContent: 'start',
		paddingLeft: '40px',
		position: 'relative',
		fontSize: 'var(--epods--font-size-h4)',
	},
};
