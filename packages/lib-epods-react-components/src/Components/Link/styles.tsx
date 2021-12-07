import { styled } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderRadius } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

/**
 *
 * LINK STYLES
 */
export const linkStyles = (disabled: boolean, $theme: typeof Theme) => {
	return {
		textDecoration: 'none',
		fontFamily: $theme.link.linkTextFamily,
		fontWeight: 'normal',
		fontSize: $theme.link.linkTextSize,
		lineHeight: $theme.link.linkTextHeight,
		cursor: disabled ? 'not-allowed' : 'pointer',
		...borderRadius('0rem'),
		borderTopWidth: '0rem',
		borderRightWidth: '0rem',
		borderBottomWidth: '0.1rem',
		borderLeftWidth: '0rem',
		paddingRight: '0',
		paddingLeft: '0',
		borderBottomStyle: 'solid',
		borderBottomColor: 'transparent',
		background: 'transparent',
		color: disabled ? $theme.link.linkDisabled : $theme.colors.linkText,
		display: 'inline-flex',
		':hover': {
			borderBottomWidth: '0.1rem',
            marginBottom: '-0.1rem',
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkHover,
			borderBottomColor: 'unset',
			textDecoration: 'none',
		},
		':active': {
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkActive,
			textDecoration: 'none',
		},
		':visited': {
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkVisited,
			textDecoration: 'none',
		},
	};
};

export const StyledLink = styled<IDummyProps, 'a', typeof Theme>('a', ({ disabled, $theme }) => {
	return {
		textDecoration: 'none',
		fontFamily: $theme.link.linkTextFamily,
		fontWeight: 'normal',
		fontSize: $theme.link.linkTextSize,
		lineHeight: $theme.link.linkTextHeight,
		cursor: disabled ? 'not-allowed' : 'pointer',
		borderBottomWidth: '0.1rem',
		borderBottomStyle: 'solid',
		borderBottomColor: 'transparent',
		color: disabled ? $theme.link.linkDisabled : $theme.colors.linkText,
		':hover': {
			borderBottomWidth: '0.1rem',
            marginBottom: '-0.1rem',
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkHover,
			borderBottomColor: 'unset',
			textDecoration: 'none',
		},
		':active': {
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkActive,
			textDecoration: 'none',
		},
		':visited': {
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkVisited,
			textDecoration: 'none',
		},
	};
});

/** Icons */
export const iconStyles = ({ iconBefore, iconAfter, disabled }: IDummyProps, theme: typeof Theme) => {
	return {
		fontSize: theme.link.iconSize,
		lineHeight: theme.link.linkTextHeight,
		verticalAlign: 'sub', // TODO: @manu review the aligment
		color: disabled ? theme.link.linkDisabled : theme.colors.linkText,
		':hover': {
			color: disabled ? theme.link.linkDisabled : theme.colors.linkHover,
		},
		':active': {
			color: disabled ? theme.link.linkDisabled : theme.colors.linkActive,
		},
		':visited': {
			color: disabled ? theme.link.linkDisabled : theme.colors.linkVisited,
		},
	};
};

export const iconBeforeStyles = (props: IDummyProps, theme: typeof Theme) => {
	return { marginRight: props.children ? theme.link.iconMargin : '0' };
};

export const iconAfterStyles = (props: IDummyProps, theme: typeof Theme) => {
	return { marginLeft: props.children ? theme.link.iconMargin : '0' };
};
