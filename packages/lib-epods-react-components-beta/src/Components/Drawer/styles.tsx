import { marginSize } from '../../Utilities/utils/Theming';

export const drawerCloseStyle = (props: any, $theme: any) => {
	return {
		cursor: 'pointer',
		position: 'absolute' as const,
		right: 'var(--epods--drawer-close-spacing-right)',
		top: 'var(--epods--drawer-close-spacing-top)',
		marginTop: props.offset || '0px',
	};
};

export const drawerBodyStyle = (props: any, $theme: any) => {
	return {
		color: 'var(--epods--drawer-text-color)',
		fontFamily: 'var(--epods--font-secondary)',
		paddingTop: 'var(--epods--drawer-base-spacing-top)',
		...marginSize(
			props.offset || '0px',
			'var(--epods--drawer-base-spacing-right)',
			'var(--epods--drawer-base-spacing-bottom)',
			'var(--epods--drawer-base-spacing-left)',
		),
	};
};

export const drawerTitlesText = (heading: string) => {
	return {
		fontSize: 'var(--epods--drawer-' + heading + '-size)',
		fontFamily: heading == 'h1' ? 'var(--epods--font-secondary-bold)' : 'var(--epods--font-secondary-semibold)',
		lineHeight: 'var(--epods--drawer-' + heading + '-height)',
		fontStyle: 'normal',
		letterSpacing: '0px',
		textAlign: 'left',
		marginBottom: '0px',
		marginTop: '0px',
	};
};
