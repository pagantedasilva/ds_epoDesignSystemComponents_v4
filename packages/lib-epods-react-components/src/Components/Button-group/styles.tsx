export const groupStyles = (props: any) => {
	return {
		columnGap: props.columnGap || '0rem',
		height: props.labeled ? '8.5rem' : 'auto',
	};
};

export const firstButtonStyles = {};

export const lastButtonStyles = {
	marginLeft: '-0.1rem !important',
};

export const buttonBaseStyles = {
	marginLeft: '-0.1rem !important',
};
