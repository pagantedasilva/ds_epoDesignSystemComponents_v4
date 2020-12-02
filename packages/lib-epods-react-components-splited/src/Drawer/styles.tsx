export const drawerCloseStyle = (props: any) => {
	const data = {
		width: 'var(--epods--font-size-base-h1)',
		height: 'var(--epods--size-drawer-42)',
		borderTopStyle: 'var(--epods--property-none)',
		borderBottomStyle: 'var(--epods--property-none)',
		borderRightStyle: 'var(--epods--property-none)',
		borderLeftStyle: 'var(--epods--property-none)',
		fill: 'var(--epods--color-progress-steps)',
		':hover': {
			fill: 'var(--epods--color-drawer)',
		},
		':focus': {
			color: 'var(--epods--color-drawer)',
		},
	};

	let anchorStyle =
		props.position == 'left' ? { left: 'auto', right: '16px', position: 'absolute' } : { marginRight: '4px' };
	anchorStyle = props.mainMenu ? { left: '16px', right: 'auto', position: 'absolute' } : anchorStyle;

	return { ...data, ...anchorStyle };
};
export const drawerBodyStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	marginTop: 'var(--epods--space-inset-m)',
	marginRight: '0',
	paddingRight: 'var(--epods--space-inset-m)',
	marginLeft: 'var(--epods--space-inset-m)',
};
