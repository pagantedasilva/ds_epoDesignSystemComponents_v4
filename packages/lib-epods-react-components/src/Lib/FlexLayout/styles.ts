import { styled, StyletronComponent } from 'styletron-react';

export const Wrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '90vw',
	height: '95vh',
});

export const FlexLayoutContainer: StyletronComponent<any> = styled('div', {
	display: 'flex',
	overflow: 'hidden',
	width: '100%',
	height: '100%',
	backgroundColor: 'var(--epods--color-grey-50)',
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

export const WidgetContainer: StyletronComponent<any> = styled('div', {
	// display: 'flex',
	// flexDirection: 'column',
	// justifyContent: 'flex-start',
	// width: '100%',
	// height: '100%',
	// padding: '1.8rem',
	// backgroundColor: 'var(--epods--color-white)',
	// fontFamily: 'var(--epods--font-secondary)',
	// fontSize: 'var(--epods--font-size-base-p)',
	// color: 'var(--epods--color-bluegrey-500)',

	height: '100%',
	position: 'relative',
});

export const WidgetHeader: StyletronComponent<any> = styled('div', {
	position: 'absolute',
	textAlign: 'center',
	top: '0.9rem',
	left: '1.8rem',
	right: '1.8rem',
	minHeight: '36px',
	padding: '0.4rem',
	backgroundColor: 'var(--epods--color-grey-100)',
});

export const StyledSelect: StyletronComponent<any> = styled('select', {
	position: 'absolute',
	top: '10px',
});

export const WidgetBody: StyletronComponent<any> = styled('div', {
	// width: '100%',
	// padding: '0.4rem',
	// backgroundColor: 'var(--epods--color-grey-100)',
	// marginTop: '36px',
	// marginBottom: '26px',
	// height: '-webkit-fill-available',
	// display: 'flex',
	// alignItems: 'center',
	// justifyContent: 'center',

	left: '1rem',
	top: '4rem',
	right: '0',
	bottom: '0',
	position: 'absolute',
	// border: '0.3rem solid red',
});

export const WidgetFooter: StyletronComponent<any> = styled('div', {
	position: 'absolute',
	textAlign: 'center',
	bottom: '0.9rem',
	left: '1.8rem',
	right: '1.8rem',
	padding: '0.4rem',
	backgroundColor: 'var(--epods--color-grey-100)',
});
