import { marginSize } from '../../Utilities/utils/Theming';
import { styled, StyleObject } from '../../Themes';
import { StyledClose as BaseStyledClose } from 'baseui/drawer';
import { focusRing } from '../../Themes/base/focusRing';

export const drawerCloseStyles = (props: any) => {
	/* TODO review the properties forwarding */
	const closeOffset = props.offset
		? 'calc(var(--epods--drawer-close-spacing-top) + ' + props.offset + ')'
		: 'var(--epods--drawer-close-spacing-top)';
	return {
		cursor: 'pointer',
		position: 'relative',
		right: 'var(--epods--drawer-close-spacing-right)',
		top: closeOffset,
		fill: 'var(--epods--color-grey-950) !important',
		':focus': focusRing,
	} as StyleObject;
};

export const drawerBodyStyle = (props: any, $theme: any) => {
	return {
		color: 'var(--epods--drawer-text-color)',
		fontFamily: 'var(--epods--font-secondary)',
		paddingTop: 'var(--epods--drawer-base-spacing-top)',
		...marginSize(
			props.offset || '0rem',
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
		letterSpacing: '0rem',
		textAlign: 'left',
		marginBottom: '0rem',
		marginTop: '0rem',
	};
};
