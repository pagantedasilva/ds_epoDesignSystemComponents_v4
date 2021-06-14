import { StyleObject } from 'styletron-react';

export const groupStyles = (props: any): StyleObject => {
	return {
		columnGap: props.theme === 'tertiary' || props.theme === 'toggle' ? '0rem' : '0.2rem',
		height: props.labeled ? '8.5rem' : 'auto',
	};
};

//TODO: remove !important when refactor Button
export const firstButtonStyles = {
	borderTopLeftRadius: '0.4rem!important',
	borderBottomLeftRadius: '0.4rem!important',
};

export const lastButtonStyles = {
	borderTopRightRadius: '0.4rem!important',
	borderBottomRightRadius: '0.4rem!important',
	marginLeft: '-0.1rem!important',
};

export const buttonBaseStyles = {
	marginLeft: '-0.1rem!important',
};
