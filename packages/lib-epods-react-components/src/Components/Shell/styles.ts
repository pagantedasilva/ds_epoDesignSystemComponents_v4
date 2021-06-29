import { styled, StyletronComponent } from 'styletron-react';

export const Wrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '95vw',
	height: '95vh',
});

export const FlexLayoutContainer: StyletronComponent<any> = styled('div', {
	display: 'flex',
	overflow: 'hidden',
	width: '100%',
	height: '100%',
	backgroundColor: 'var(--epods--color-grey-50)',
	//position: 'absolute',
});

export const FlexLayoutWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'flex-start',
	width: '100%',
	height: '100%',

	padding: 0,
});

export const ToolbarWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	alignItems: 'center',
	padding: '0.8rem 1.6rem',
	borderBottom: '1px solid var(--epods--color-grey-300)',
});

export const LayoutWrapper: StyletronComponent<any> = styled('div', {
	left: '0px',
	top: '0px',
	right: '0px',
	bottom: '0px',
	position: 'relative',
	width: '100%',
	height: '100%',
});

export const LayoutContainer: StyletronComponent<any> = styled('div', {
	padding: '0.8rem 1.6rem',
});

export const BoldText: StyletronComponent<any> = styled('span', {
	fontWeight: 500,
	outline: 'none',
});

export const ItalicText: StyletronComponent<any> = styled('span', {
	fontStyle: 'italic',
	outline: 'none',
});

export const Container = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '100vw',
	height: '100vh',
	overflow: 'hidden',
});
