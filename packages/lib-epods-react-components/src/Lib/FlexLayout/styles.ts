import { styled, StyletronComponent } from 'styletron-react';

export const Wrapper: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	width: '90vw',
	height: '95vh',
});

export const FlexLayoutContainer: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	overflow: 'hidden',
	width: '100%',
	height: '100%',
	backgroundColor: 'var(--epods--color-grey-50)',
});

export const FlexLayoutWrapper: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'flex-start',
	width: '100%',
	height: '100%',

	padding: 0,
});

export const ToolbarWrapper: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	alignItems: 'center',
	padding: '8px 16px',
	borderBottom: '1px solid var(--epods--color-grey-300)',
});

export const LayoutWrapper: StyletronComponent<any, any> = styled('div', {
	left: '0px',
	top: '0px',
	right: '0px',
	bottom: '0px',
	position: 'relative',
	width: '100%',
	height: '100%',
});

export const LayoutContainer: StyletronComponent<any, any> = styled('div', {
	padding: '8px 16px',
});

export const BoldText: StyletronComponent<any, any> = styled('span', {
	fontWeight: 500,
	outline: 'none',
});

export const ItalicText: StyletronComponent<any, any> = styled('span', {
	fontStyle: 'italic',
	outline: 'none',
});

export const WidgetContainer: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'flex-start',
	width: '100%',
	height: '100%',
	padding: '18px',
	backgroundColor: 'var(--epods--color-bg)',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-base-p)',
	color: 'var(--epods--color-bluegrey-500)',
});

export const WidgetHeader: StyletronComponent<any, any> = styled('div', {
	position: 'absolute',
	textAlign: 'center',
	top: '9px',
	left: '18px',
	right: '18px',
	minHeight: '36px',
	padding: '4px',
	backgroundColor: 'var(--epods--color-grey-100)',
});

export const WidgetBody: StyletronComponent<any, any> = styled('div', {
	width: '100%',
	padding: '4px',
	backgroundColor: 'var(--epods--color-grey-100)',
	marginTop: '36px',
	marginBottom: '26px',
	height: '-webkit-fill-available',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
});

export const WidgetFooter: StyletronComponent<any, any> = styled('div', {
	position: 'absolute',
	textAlign: 'center',
	bottom: '9px',
	left: '18px',
	right: '18px',
	padding: '4px',
	backgroundColor: 'var(--epods--color-grey-100)',
});
