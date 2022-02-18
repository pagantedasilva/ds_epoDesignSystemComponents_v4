export const groupStyles = (props: any) => {
	return {
		columnGap: props.columnGap || '0px',
		height: props.labeled ? '85px' : 'auto',
		alignItems: 'center',
	};
};

export const sizeMiniWidth = (props: any, itemProps: any) => {
	return props.size === 'mini' && !itemProps.children
		? {
			maxWidth: 'var(--epods--button-mini-height)',
			minWidth: 'var(--epods--button-mini-height)',
			width: 'var(--epods--button-mini-height)',
		}
		: {};
};

export const firstButtonStyles = (theme: string = '') => ({
	marginRight: '0px !important',
	marginLeft: '0px !important',
});

export const buttonBaseStyles = (theme: string = '') => (
	theme === 'secondary' || theme === 'tertiary' || theme === 'toggle'
		? {
			marginLeft: '-1px !important',
			marginRight: '0px !important',
		}
		: {
			marginLeft: '1px !important',
			marginRight: '0px !important',
		}
);
