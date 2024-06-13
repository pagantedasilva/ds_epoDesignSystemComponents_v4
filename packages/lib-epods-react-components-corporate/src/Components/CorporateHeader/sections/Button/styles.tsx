import { StyleObject } from 'src/Themes';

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
