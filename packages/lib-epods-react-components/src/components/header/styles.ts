import { styled, StyletronComponent } from 'styletron-react';

export const StyledHeader: StyletronComponent<any> = styled('header', {
	padding: 'var(--epods--space-inset-s) var(--epods--space-inset-m)',
	boxSizing: 'border-box',
	backgroundColor: 'var(--epods--color-white)',
	width: '100%',
	border: 'solid 1px #d2d2d2',
	display: 'flex',
	flexFlow: 'row nowrap',
	justifyContent: 'flex-start',
	alignContent: 'center',
	alignItems: 'center',
	height: 'var(--epods-header-height)',
});

export const StyledTitleSection = (width: string | undefined) => {
	console.log(width);
	return {
		display: 'var(--epods--property-flex)',
		alignItems: 'var(--epods--property-center)',
		width: width ? width : 'auto',
	};
};

export const StyledTitle: StyletronComponent<any> = styled('h4', {
	margin: '0',
});

export const StyledActionsSection: StyletronComponent<any> = styled('div', {
	display: 'flex',
});

export const StyledCenterSection: StyletronComponent<any> = styled('div', {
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
	marginRight: 'var(--epods--space-inset-m)',
});

export const StyledLeft2Section: StyletronComponent<any> = styled('div', {
	marginRight: 'var(--epods--space-inset-m)',
});

export const StyledLeft3Section: StyletronComponent<any> = styled('div', {
	marginRight: 'var(--epods--space-inset-m)',
});

export const Separator: StyletronComponent<any> = styled('hr', {
	border: 'solid 1px #c0c5c7',
});
