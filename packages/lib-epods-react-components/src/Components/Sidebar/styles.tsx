import { StyleObject } from 'styletron-react';
import { SidebarItemProps } from '.';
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
		//minHeight: '54px',

		paddingTop: 'var(--epods--space-inset-s)',
		paddingBottom: 'var(--epods--space-inset-s)',
		//borderRightStyle: 'solid',
		borderRightWidth: '0px', //'5px',

		paddingRight: 'var(--epods--space-inset-m)', //icononly === 'true' ? 'var(--epods--space-inset-l)' : $theme.sizing.scale700,
		paddingLeft: 'var(--epods--space-inset-m)',

		cursor: 'pointer',
		display: 'flex',
		alignItems: 'center',
		backgroundColor: isactive === 'true' ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg-tertiary)',
		//borderRightColor: isactive === 'true' ? 'var(--epods--color-bg-primary)' : 'var(--epods--color-bg-tertiary)',
		boxShadow: isactive === 'true' ? '-5px 0px 0px 0px var(--epods--color-bg-primary) inset' : 'none',
		color: isactive === 'true' ? 'var(--epods--color-text-primary-action)' : 'var(--epods--color-text-button-tertiary)',
		fontSize: 'var(--epods--font-size-h5)',
		fontFamily: 'var(--epods--font-base-semibold)',
		fontWeight: 'normal',
		lineHeight: 'var(--epods--line-height-h5)',
		textDecoration: 'none',

		':hover': {
			textDecoration: 'none',
			color: isactive === 'true' ? 'var(--epods--color-text-button-tertiary)' : 'var(--epods--color-text-button-tertiary-hover)',
			boxShadow: isactive === 'true' ? '-5px 0px 0px 0px var(--epods--color-bg-primary) inset' : 'none',
			//borderRightColor: isactive === 'true' ? 'var(--epods--color-bg-primary)' : 'var(--epods--color-bg-toggle-hover)',
			backgroundColor: 'var(--epods--color-bg-toggle-hover)',
		},
		':focus': {
			...focusRingOutline,
			outlineOffset: '-2px',
			borderRadius: 'var(--epods--border-radius)'
		},
	};
}

export const STYLES: Record<string, StyleObject> = {
	CONTAINER: {
		display: 'flex',
		height: '100%',
		flexDirection: 'column',
		backgroundColor: 'var(--epods--color-bg)',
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
		backgroundColor: 'var(--epods--color-bg)',
		// trick to make "fake" borders collapse
		marginTop: '1px',
		//outline: `1px solid var(--epods--color-border-light)`,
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
		color: 'inherit',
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
		color: 'inherit',
	},
	COLLAPSE_BUTTON_CONTAINER: {
		// trick to make "fake" borders collapse
		marginTop: '1px',
		//outline: `1px solid var(--epods--color-border-light)`,
	},
};
