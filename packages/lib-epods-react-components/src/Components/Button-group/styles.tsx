import { StyleObject } from 'styletron-react';

export const groupStyles = (props: any): StyleObject => {
	return {
		columnGap: props.theme === 'tertiary' || props.theme === 'toggle' ? '0rem' : '0.2rem',
		height: props.labeled ? '8.5rem' : 'auto',
	};
};

//TODO: check to remove !important
export const firstButtonStyles = {
	borderTopLeftRadius: 'var(--epods--border-radius) !important',
	borderBottomLeftRadius: 'var(--epods--border-radius) !important',
};

export const lastButtonStyles = {
	borderTopRightRadius: 'var(--epods--border-radius) !important',
	borderBottomRightRadius: 'var(--epods--border-radius) !important',
	marginLeft: '-0.1rem!important',
};

export const buttonBaseStyles = {
	marginLeft: '-0.1rem!important',
};
