import { StyleObject } from 'styletron-react';
import { SidebarItemProps } from '.';
import { ColorPalette } from '../../Themes/base/colorPalette';
import { focusRingOutline } from '../../Themes/base/focusRing';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export function itemStyles({
	icon,
	isActive,
	$theme,
	iconOnly,
}: SidebarItemProps & { $theme: typeof Theme }): StyleObject {
	return {
		position: 'relative',
		// Override button default styles
		borderRadius: 0,
		borderLeft: 0,
		borderTop: 0,
		borderBottom: 0,
		textAlign: 'left',

		width: iconOnly ? undefined : '380px',
		minHeight: '5.4rem',

		paddingTop: $theme.sizing.scale600,
		paddingBottom: $theme.sizing.scale600,
		borderRightStyle: 'solid',
		borderRightWidth: 2,

		paddingRight: iconOnly ? $theme.sizing.scale1200 : $theme.sizing.scale700,
		paddingLeft: $theme.sizing.scale1200,

		cursor: 'pointer',
		display: 'flex',
		alignItems: 'center',
		backgroundColor: isActive ? ColorPalette.blue50 : 'transparent',
		borderRightColor: isActive ? ColorPalette.blueA100 : 'transparent',
		fontSize: 18,
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontWeight: 'normal',
		lineHeight: 24 / 18,

		':hover': {
			textDecoration: 'none',
			backgroundColor: isActive ? ColorPalette.blue50 : ColorPalette.blueGrey50,
		},
		':focus': {
			...focusRingOutline,
			outlineOffset: '-0.2rem',
		},
	};
}

export const STYLES: Record<string, StyleObject> = {
	CONTAINER: {
		display: 'inline-flex',
		borderLeft: `0.1rem solid ${ColorPalette.grey300}`,
		borderRight: `0.1rem solid ${ColorPalette.grey300}`,
		borderBottom: `0.1rem solid ${ColorPalette.grey300}`,
		borderTop: `0.1rem solid ${ColorPalette.grey300}`,
		height: '100vh',
		overflowY: 'hidden',
		flexDirection: 'column',
	},
	SCROLLABLE_CONTAINER: {
		background: 'red',
		display: 'flex',
		flexDirection: 'column',
		overflowY: 'auto',
	},
	GROUP_LIST: {
		// unstyled list
		margin: 0,
		padding: 0,
		listStyle: 'none',
	},
	GROUP: {
		background: ColorPalette.white,
		// trick to make "fake" borders collapse
		marginTop: '0.1rem',
		outline: `0.1rem solid ${ColorPalette.grey300}`,
	},
	LAST_GROUP: {
		marginTop: 'auto',
	},
	ICON: {
		width: Theme.sizing.scale650,
		height: Theme.sizing.scale650,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		color: ColorPalette.blueGrey500,
	},
	ICON_WITH_TEXT: {
		marginRight: Theme.sizing.scale300,
	},
	LABEL: {
		// text overflow ellipsis
		whiteSpace: 'nowrap',
		textOverflow: 'ellipsis',
		overflowX: 'hidden',
		fontFamily: 'inherit',
	},
	COLLAPSE_BUTTON_CONTAINER: {
		// trick to make "fake" borders collapse
		marginTop: '0.1rem',
		outline: `0.1rem solid ${ColorPalette.grey300}`,
	},
};
