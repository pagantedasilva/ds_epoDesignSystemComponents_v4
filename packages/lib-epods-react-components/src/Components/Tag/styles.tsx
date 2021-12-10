import { borderRadius, borderWidth, paddingSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { focusRing } from '../..//Themes/base/focusRing';

const backgroundColors: { [key: string]: string } = {
	indigo: 'var(--epods--tag-background-indigo)',
	cyan: 'var(--epods--tag-background-cyan)',
	'blue-grey': 'var(--epods--tag-background-blue-grey)',
	outline: 'var(--epods--tag-background-outline)',
};
const closableHoverColors: { [key: string]: string } = {
	indigo: 'var(--epods--tag-closable-hover-indigo)',
	cyan: 'var(--epods--tag-closable-hover-cyan)',
	'blue-grey': 'var(--epods--tag-closable-hover-blue-grey)',
	outline: 'var(--epods--tag-closable-hover-outline)',
};
const closableClickColors: { [key: string]: string } = {
	indigo: 'var(--epods--tag-closable-click-indigo)',
	cyan: 'var(--epods--tag-closable-click-cyan)',
	'blue-grey': 'var(--epods--tag-closable-click-blue-grey)',
	outline: 'var(--epods--tag-closable-click-outline)',
};

export const getTextColor = (theme: string) => {
	if (theme === 'outline') return 'var(--epods--tag-outline-text-color)';

	return 'var(--epods--tag-solid-text-color)';
};

export const getDisabledBackgroundColor = (theme: string) => {
	if (theme === 'outline') return 'var(--epods--tag-outline-background-disabled)';

	return 'var(--epods--tag-solid-background-disabled)';
};

export const getDisabledTextColor = (theme: string) => {
	if (theme === 'outline') return 'var(--epods--tag-outline-text-disabled-color)';

	return 'var(--epods--tag-solid-text-disabled-color)';
};

export const tagDefaultStyles = (props: IDummyProps) => {
	const { theme } = props;

	const BG = props?.kind
		? { backgroundColor: props.customColor }
		: {
				...borderWidth('0rem'),
				backgroundColor: props.disabled
					? getDisabledBackgroundColor(theme)
					: props.customColor || backgroundColors[theme],
				':hover': {
					boxShadow: 'none',
				},
		  };

	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '2.4rem',
		paddingRight: props.closeable || props.closeable === undefined ? 0 : 'var(--epods--space-inset-s)',
		...BG,
	};
};

export const tagOutlinedStyles = (props: IDummyProps, $theme: typeof Theme) => {
	const { theme } = props;

	return {
		...borderWidth('0.1rem'),
		...borderColor(
			props.disabled
				? $theme.tag.tagOutlineTextDisabledColor
				: props.customColor || $theme.tag.tagOutlineTextColor,
		),
		backgroundColor: props.disabled
			? getDisabledBackgroundColor(theme)
			: props.customColor || backgroundColors[theme],
	};
};

export const tagActionStyles = (props: IDummyProps, $variant: string, $theme: typeof Theme, $isFocused: boolean) => {
	const { theme } = props; // theme variants

	const BG = props?.kind
		? {}
		: {
				backgroundColor: props.disabled
					? getDisabledBackgroundColor(theme)
					: props.customColor || backgroundColors[theme],
				':hover': {
					backgroundColor: props.disabled
						? getDisabledBackgroundColor(theme)
						: props.hoverColor || closableHoverColors[theme],
					borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : getTextColor(theme),
				},
				':active': {
					backgroundColor: props.disabled ? getDisabledBackgroundColor(theme) : closableClickColors[theme],
					borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : getTextColor(theme),
				},
				':focus': focusRing,
		  };
	return {
		width: '3.2rem',
		height: props.theme === 'outline' ? '2.2rem' : '2.4rem',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '0.6rem', '0', '0.2rem'),
		borderLeftWidth: props.theme === 'outline' ? '0.1rem' : '0',
		borderLeftStyle: props.theme === 'outline' ? 'solid' : 'unset',
		borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : backgroundColors[theme],
		...BG,
		...($isFocused ? focusRing : {}),
	};
};

export const tagTextStyles = (props: IDummyProps, $theme: typeof Theme) => {
	const { theme } = props;

	return {
		lineHeight: 'var(--epods--line-height-p)',
		fontSize: 'var(--epods--font-size-p)',
		color: props.disabled ? getDisabledTextColor(theme) : props.textColor || getTextColor(theme),
	};
};
