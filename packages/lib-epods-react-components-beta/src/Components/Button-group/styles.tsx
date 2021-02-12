import { StyleObject } from 'styletron-react';

export const groupStyles = (
	kind: string,
	toolbar: boolean,
	labeled: boolean,
	navigationStyles: boolean,
): StyleObject => {
	return {
		columnGap: kind === 'tertiary' ? '0' : '2px',
		height: labeled ? '85px' : 'auto',
	};
};
