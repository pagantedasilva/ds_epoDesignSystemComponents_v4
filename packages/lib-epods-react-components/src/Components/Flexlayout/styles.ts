import { styled, StyletronComponent } from 'styletron-react';

export const Container: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '100vw',
	height: '100vh',
	overflow: 'auto',
});

export const Outer: StyletronComponent<any, any> = styled('div', {
	height: '100%',
	position: 'relative',
});

export const Inner: StyletronComponent<any, any> = styled('div', {
	left: '10px',
	top: '30px',
	right: '0px',
	bottom: '10px',
	position: 'absolute',
	fontSize: '12px',
	fontFamily: 'Arial, sans-serif',
});
