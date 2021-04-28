import { marginSize } from '../../Utilities/utils/Theming';
import { styled } from '../../Themes';
import { StyledClose as BaseStyledClose } from 'baseui/drawer';
import { focusRing } from '../../Themes/base/focusRing';

export const StyledClose = styled(BaseStyledClose, props => {
	/* TODO review the properties forwarding
	const closeOffset = props.offset
		? 'calc(var(--epods--drawer-close-spacing-top) + ' + props.offset + ')'
		: 'var(--epods--drawer-close-spacing-top)'; */
	return {
		right: 'var(--epods--drawer-close-spacing-right)',
		top: 'var(--epods--drawer-close-spacing-top)',
		fill: 'var(--epods--color-grey-950) !important',
		':focus': focusRing,
	};
});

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
