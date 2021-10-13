import { StyleObject } from 'styletron-react';

export const groupStyles = (props: any): StyleObject => {
	return {
		columnGap: '0rem',
		height: props.labeled ? '8.5rem' : 'auto',
	};
};

//TODO: check to remove !important
export const firstButtonStyles = {
			//borderTopLeftRadius: '0.4rem !important',
			//borderBottomLeftRadius: '0.4rem !important',
		};

export const lastButtonStyles = {
			//borderTopRightRadius: '0.4rem !important',
			//borderBottomRightRadius: '0.4rem !important',
			marginLeft: '-0.1rem !important',
		};

export const buttonBaseStyles = {
	marginLeft: '-0.1rem !important',
};
