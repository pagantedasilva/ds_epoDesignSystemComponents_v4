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
};

export const firstButtonStyles = (theme: string = '') => ({
	marginRight: '0rem !important',
	marginLeft: '0rem !important',
});

export const buttonBaseStyles = (theme: string = '') => (
	theme === 'secondary' || theme === 'tertiary'  || theme === 'toggle' 
	? {
		marginLeft: '-0.1rem !important',
		marginRight: '0rem !important',	
	}
	: {
		marginLeft: '0.1rem !important',
		marginRight: '0rem !important',	
	}
);
