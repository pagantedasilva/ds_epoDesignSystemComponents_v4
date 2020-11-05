import { styled, StyletronComponent } from 'styletron-react';

export const StyledHeader: StyletronComponent<any> = styled('header', {
	padding: 'var(--epods--space-inset-s) var(--epods--padding-header)',
	boxSizing: 'border-box',
	backgroundColor: 'var(--epods--color-white)',
	width: '100%',
	border: 'solid 1px #d2d2d2',
	display: 'var(--epods--property-flex)',
	flexFlow: 'row nowrap',
	justifyContent: 'flex-start',
	alignContent: 'center',
	alignItems: 'center',
	height: 'var(--epods-header-height)',
});

export const StyledTitleSection = () => {
	return {
		marginRight: 'var(--epods--space-inset-base-m)',
		display: 'var(--epods--property-flex)',
		alignItems: 'var(--epods--property-center)',
	};
};

export const StyledTitleContainer = () => {
	return {
		display: 'var(--epods--property-flex)',
		alignItems: 'var(--epods--property-center)',
	};
};

export const StyledTitle: StyletronComponent<any> = styled('h4', {
	margin: '0',
	fontFamily: 'var(--epods--font-secondary-semibold)',
});

export const StyledRightSection: StyletronComponent<any> = styled('div', {
	display: 'var(--epods--property-flex)',
});

export const StyledCenterInternalSection = (justifyCenterSection: boolean | undefined) => {
	return {
		display: 'var(--epods--property-flex)',
		justifyContent: justifyCenterSection ? 'center' : 'flex-start',
	};
};

export const StyledCenterSection: StyletronComponent<any> = styled('div', {
	flex: '1 1 auto',
	whiteSpace: 'nowrap',
	overflow: 'hidden',
});

export const StyledCenterInternalRightSection: StyletronComponent<any> = styled('div', {
	display: 'var(--epods--property-flex)',
});

export const Separator: StyletronComponent<any> = styled('hr', {
	border: 'solid 1px #c0c5c7',
});
