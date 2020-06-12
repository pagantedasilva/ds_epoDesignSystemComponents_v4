import { styled, StyletronComponent } from 'styletron-react';

export const StyledHeader: StyletronComponent<any> = styled('header', {
	display: 'var(--epods--property-flex)',
	padding: 'var(--epods--space-inset-m)',
	justifyContent: 'var(--epods--property-justify-content-space-between)',
	alignItems: 'var(--epods--property-center)',
	minHeight: '60px',
	boxSizing: 'border-box',
	backgroundColor: 'var(--epods--color-white)',
	width: '100%',
	height: '60px',
	// border: 'solid 0.25px #c0c5c7',
	border: 'solid 1px #c0c5c7',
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
});

export const Separator: StyletronComponent<any> = styled('hr', {
	border: 'solid 1px #c0c5c7',
});
