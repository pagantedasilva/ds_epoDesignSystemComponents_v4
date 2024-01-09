import { styled, StyletronComponent } from 'styletron-react';

export const Container: StyletronComponent<'div', any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '100vw',
	height: '100vh',
	overflow: 'hidden',
});
