import { styled, StyletronComponent } from 'styletron-react';

export const Container: StyletronComponent<any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '100vw',
	height: '100vh',
	overflow: 'hidden',
});

export const Outer: StyletronComponent<any> = styled('div', {
	height: '100%',
	position: 'relative',
});

export const Inner: StyletronComponent<any> = styled('div', {
	left: '10px',
	top: '30px',
	right: '0px',
	bottom: '0px',
	position: 'absolute',
	/* min-height: 500px;*/
	border: '3px solid red',
	fontSize: '12px',
	fontFamily: 'Arial, sans-serif',
});
