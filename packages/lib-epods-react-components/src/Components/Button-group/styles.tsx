export const groupStyles = (props: any) => {
	return {
		columnGap: props.columnGap || '0rem',
		height: props.labeled ? '8.5rem' : 'auto',
	};
};

export const sizeMiniWidth = (props: any, itemProps: any) => {
	return props.size == 'mini' && !itemProps.children
		? {
				maxWidth: 'var(--epods--button-mini-height)',
				minWidth: 'var(--epods--button-mini-height)',
				width: 'var(--epods--button-mini-height)',
		  }
		: {};


export const firstButtonStyles = {};

/* export const lastButtonStyles = {
			marginLeft: '-0.1rem !important',
		}; */

export const buttonBaseStyles = {
			marginLeft: '-0.1rem !important',
		};
