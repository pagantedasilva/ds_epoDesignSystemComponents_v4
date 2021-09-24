import { StyleObject } from 'styletron-react';

export const groupStyles = (props: any): StyleObject => {
	return {
		columnGap: props.theme === 'tertiary' || props.theme === 'toggle' ? '0rem' : '0.1rem',
		height: props.labeled ? '8.5rem' : 'auto',
	};
};

//TODO: check to remove !important
export const firstButtonStyles = {};

export const lastButtonStyles = {
	marginLeft: '-0.1rem!important',
};

export const buttonBaseStyles = {
	//marginLeft: '-0.1rem!important',
};
