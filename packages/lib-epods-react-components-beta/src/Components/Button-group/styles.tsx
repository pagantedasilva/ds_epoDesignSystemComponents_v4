<<<<<<< HEAD
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const groupStyles = (_toolbar: boolean, labeled: boolean, navigationStyles: boolean) => {
	return {
		borderRadius: _toolbar || navigationStyles ? '0' : 'var(--epods--border-radius)',
		border: 'none',
		overflow: 'hidden',
		height: labeled ? '85px' : 'auto',
	};
};
=======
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
>>>>>>> 6b9a4de9f53a80e965340914ee47d0df13fc327e
