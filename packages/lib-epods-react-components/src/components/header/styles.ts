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

export const StyledTitleSection = () => {
	return {
		marginRight: 'var(--epods--space-inset-strech-mt)',
		display: 'var(--epods--property-flex)',
		alignItems: 'var(--epods--property-center)',
	};
};

export const StyledTitleContainer = () => {
	return {
		marginLeft: 'var(--epods--space-inset-base-m)',
		marginRight: 'var(--epods--space-inset-base-m)',
		display: 'var(--epods--property-flex)',
		alignItems: 'var(--epods--property-center)',
	};
};

export const StyledLeftSections: StyletronComponent<any> = styled('div', {
	display: 'var(--epods--property-flex)',
	whiteSpace: 'nowrap',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
});

export const StyledTitle: StyletronComponent<any> = styled('h4', {
	margin: '0',
});

export const StyledActionsSection: StyletronComponent<any> = styled('div', {
	display: 'flex',
	whiteSpace: 'nowrap',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
});

export const StyledCenterSection: StyletronComponent<any> = styled('div', {
	flex: '1 1 auto',
	whiteSpace: 'nowrap',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
});
export const StyledCenterInternalSection: StyletronComponent<any> = styled('div', {
	display: 'flex',
	flexFlow: 'row nowrap',
	justifyContent: 'center',
	alignContent: 'center',
	textAlign: 'center',
	alignItems: 'center',
});

export const StyledLeftSection: StyletronComponent<any> = styled('div', {});

export const StyledLeft2Section: StyletronComponent<any> = styled('div', {});

export const StyledLeft3Section: StyletronComponent<any> = styled('div', {});

export const Separator: StyletronComponent<any> = styled('hr', {
	border: 'solid 1px #c0c5c7',
});
