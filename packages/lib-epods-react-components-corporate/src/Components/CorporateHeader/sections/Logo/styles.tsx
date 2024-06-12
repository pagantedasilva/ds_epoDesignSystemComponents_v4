import { StyleObject } from 'src/Themes';

export const rootStyles: StyleObject = {
	flexGrow: '1',
	flexBasis: '0',
	display: 'flex',
	gap: 'var(--epods--space-inset-m)',
	alignItems: 'center',
};

export const titleStyles: StyleObject = {
	fontSize: 'var(--epods--corporateheader-title-font-size)',
	lineHeight: 'var(--epods--corporateheader-title-line-height)',
	color: 'var(--epods--corporateheader-title-color)',
	textTransform: 'uppercase',
	textWrap: 'nowrap',
};
