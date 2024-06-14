import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint } from '../../styles';

export const rootStyles: StyleObject = {
	flexGrow: '1',
	flexBasis: '0',
	display: 'flex',
	justifyContent: 'flex-end',
	alignItems: 'center',
	gap: 'var(--epods--space-inset-s)',
};

export const hideButtonStyles: StyleObject = {
	display: 'none',
};

export const showButtonsStyles: StyleObject = {
	display: 'block',
};

export const hideInMenuStyles: StyleObject = {
	display: 'none',
	[CorporateHeaderXLBreakpoint]: {
		display: 'flex',
	},
};
