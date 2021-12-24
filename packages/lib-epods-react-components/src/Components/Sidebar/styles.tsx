import { StyleObject } from 'styletron-react';
import { SidebarItemProps } from '.';
import { ColorPalette } from '../../Themes/base/colorPalette';
import { focusRingOutline } from '../../Themes/base/focusRing';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export function itemStyles({ isactive, $theme, icononly }: SidebarItemProps & { $theme: typeof Theme }): StyleObject {
	return {
		position: 'relative',
		// Override button default styles
		borderRadius: 0,
		borderLeft: 0,
		borderTop: 0,
		borderBottom: 0,
		textAlign: 'left',

		width: '100%', //TODO: review if it is really needed :: icononly === 'true' ? undefined : '100%',
		minHeight: '54px',

		paddingTop: $theme.sizing.scale600,
		paddingBottom: $theme.sizing.scale600,
		borderRightStyle: 'solid',
		borderRightWidth: '5px',

		paddingRight: icononly === 'true' ? 'var(--epods--space-inset-l)' : $theme.sizing.scale700,
		paddingLeft: 'var(--epods--space-inset-l)',

		cursor: 'pointer',
		display: 'flex',
		alignItems: 'center',
		backgroundColor: isactive === 'true' ? 'var(--epods--item-selected)' : 'var(--epods--item-bg)',
		borderRightColor: isactive === 'true' ? 'var(--epods--item-selected-mark)' : 'var(--epods--item-bg)',
		color: isactive === 'true' ? 'var(--epods--item-selected-text)' : 'var(--epods--item-text)',
		fontSize: 18,
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontWeight: 'normal',
		lineHeight: 24 / 18,
		textDecoration: 'none',
		//color: 'var(--epods--color-grey-950)', // TODO: review 3.0

		':hover': {
			textDecoration: 'none',
			color: isactive === 'true' ? 'var(--epods--item-selected-text)' : 'var(--epods--item-hover-text)',
			backgroundColor: isactive === 'true' ? 'var(--epods--item-selected)' : 'var(--epods--item-hover)',
		},
		':focus': {
			...focusRingOutline,
			outlineOffset: '-2px',
		},
	};
}

export const STYLES: Record<string, StyleObject> = {
	CONTAINER: {
		// display: 'inline-flex',
		display: 'flex',
		height: '100%',
		// overflowY: 'hidden',
		flexDirection: 'column',
		// maxWidth: '100%',
		background: 'var(--epods--color-bg)',
	},
	SCROLLABLE_CONTAINER: {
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
		background: 'var(--epods--color-bg)',
		// trick to make "fake" borders collapse
		marginTop: '1px',
		outline: `1px solid var(--epods--border-color-separator)`,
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
		color: 'var(--epods--color-text-brand)',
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
		color: 'var(--epods--item-selected-text)',
	},
	COLLAPSE_BUTTON_CONTAINER: {
		// trick to make "fake" borders collapse
		marginTop: '1px',
		outline: `1px solid var(--epods--border-color-separator)`,
	},
};
