import { styled, StyletronComponent } from 'styletron-react';

export const headerRootStyles = (props: any) => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		borderBottomWidth: '1px',
		borderBottomStyle: 'solid',
		borderBottomColor: 'var(--epods--color-border)',
		height: 'var(--epods--header-container-height)',
		alignItems: 'center',
		position: 'relative',
		backgroundColor: props.backgroundColor,
		color: 'var(--epods--color-text-primary)',
		zIndex: props.zIndex,
	};
};

export const HeaderTitle: StyletronComponent<any> = styled('h4', {
	marginBottom: '0',
	marginTop: '0',
	fontWeight: 100,
	fontFamily: 'var(--epods--font-base-semibold)',
	marginLeft: 'var(--epods--header-menu-margin-right)',
	paddingRight: '0',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap',
});
