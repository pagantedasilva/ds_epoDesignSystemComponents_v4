import { styled, StyletronComponent } from 'styletron-react';

export const Grid: StyletronComponent<any> = styled('div', {
	display: 'grid',
	width: '100%',
	height: '100%',
	gridTemplateColumns: 'auto 1fr',
	gridTemplateAreas: `'header header'
	  'sidebar main'`,
});
export const HeaderSection: StyletronComponent<any> = styled('div', {
	gridArea: 'header',
});

export const MenuSection: StyletronComponent<any> = styled('div', {
	gridArea: 'sidebar',
	borderRight: 'solid 0.1rem #c0c5c7',
});

export const MainSection: StyletronComponent<any> = styled('div', {
	gridArea: 'main',
});
