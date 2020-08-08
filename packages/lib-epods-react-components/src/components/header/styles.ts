import { styled, StyletronComponent } from 'styletron-react';

export const StyledHeader: StyletronComponent<any> = styled('header', {
	//display: 'var(--epods--property-flex)',
	padding: 'var(--epods--space-inset-s) var(--epods--space-inset-m)',
	// justifyContent: 'var(--epods--property-justify-content-space-between)',
	// alignItems: 'var(--epods--property-center)',
	boxSizing: 'border-box',
	backgroundColor: 'var(--epods--color-white)',
	width: '100%',
	// border: 'solid 0.25px #c0c5c7',
	border: 'solid 1px #d2d2d2',

	display: 'flex',
	flexFlow: 'row nowrap',
	justifyContent: 'flex-start',
	alignContent: 'center',
	alignItems: 'center',
});

export const StyledTitleSection: StyletronComponent<any> = styled('div', {
	display: 'var(--epods--property-flex)',
	alignItems: 'var(--epods--property-center)',
	// background: 'grey',
});

export const StyledTitle: StyletronComponent<any> = styled('h4', {
	margin: '0',
});

export const StyledActionsSection: StyletronComponent<any> = styled('div', {
	display: 'flex',
});

export const StyledCenterSection: StyletronComponent<any> = styled('div', {
	// background: 'blue',
	flex: '1 1 auto',
});
export const StyledCenterInternalSection: StyletronComponent<any> = styled('div', {
	display: 'flex',
	flexFlow: 'row nowrap',
	justifyContent: 'center',
	alignContent: 'center',
	textAlign: 'center',
	alignItems: 'center',
});

export const StyledLeftSection: StyletronComponent<any> = styled('div', {
	// background: 'blue',
});

export const StyledLeft2Section: StyletronComponent<any> = styled('div', {
	// background: 'blue',
});

export const StyledLeft3Section: StyletronComponent<any> = styled('div', {
	// background: 'blue',
});

export const Separator: StyletronComponent<any> = styled('hr', {
	border: 'solid 1px #c0c5c7',
});
