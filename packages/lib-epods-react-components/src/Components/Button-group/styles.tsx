import { StyleObject } from 'styletron-react';

export const groupStyles = (props: any): StyleObject => {
	return {
		columnGap: props.theme === 'tertiary' || props.theme === 'toggle' ? '0px' : '2px',
		height: props.labeled ? '85px' : 'auto',
	};
};

//TODO: remove !important when refactor Button
export const firstButtonStyles = {
	borderTopLeftRadius: '4px!important',
	borderBottomLeftRadius: '4px!important',
};

export const lastButtonStyles = {
	borderTopRightRadius: '4px!important',
	borderBottomRightRadius: '4px!important',
	marginLeft: '-1px!important',
};

export const buttonBaseStyles = {
	marginLeft: '-1px!important',
};
