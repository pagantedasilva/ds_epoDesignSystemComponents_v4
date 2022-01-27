import { borderRadius, borderWidth, paddingSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { focusRing } from '../..//Themes/base/focusRing';

const backgroundColors: { [key: string]: string } = {
	indigo: 'var(--epods--color-bg-tag-indigo)',
	cyan: 'var(--epods--color-bg-tag-cyan)',
	'blue-grey': 'var(--epods--color-bg-tag-bluegrey)',
	outline: 'var(--epods--color-bg-tag-outline)',
};
const closableHoverColors: { [key: string]: string } = {
	indigo: 'var(--epods--color-bg-tag-indigo-hover)',
	cyan: 'var(--epods--color-bg-tag-cyan-hover)',
	'blue-grey': 'var(--epods--color-bg-tag-bluegrey-hover)',
	outline: 'var(--epods--color-bg-tag-outline-hover)',
};
const closableClickColors: { [key: string]: string } = {
	indigo: 'var(--epods--color-bg-tag-indigo-active)',
	cyan: 'var(--epods--color-bg-tag-cyan-active)',
	'blue-grey': 'var(--epods--color-bg-tag-bluegrey-active)',
	outline: 'var(--epods--color-bg-tag-outline-active)',
};

export const getTextColor = (theme: string) => {
	if (theme === 'outline') return 'var(--epods--color-text-tag-outline)';

	return 'var(--epods--color-text-tag)';
};

export const getDisabledBackgroundColor = (theme: string) => {
	if (theme === 'outline') return 'var(--epods--color-bg-tag-outline-disabled)';

	return 'var(--epods--color-bg-tag-disabled)';
};

export const getDisabledTextColor = (theme: string) => {
	if (theme === 'outline') return 'var(--epods--color-text-tag-outline-disabled)';

	return 'var(--epods--color-text-tag-disabled)';
};

export const tagDefaultStyles = (props: IDummyProps) => {
	const { theme } = props;

	const BG = props?.kind
		? { backgroundColor: props.customColor }
		: {
				...borderWidth('0px'),
				backgroundColor: props.disabled
					? getDisabledBackgroundColor(theme)
					: props.customColor || backgroundColors[theme],
				':hover': {
					boxShadow: 'none',
				},
		  };

	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '24px',
		paddingRight: props.closeable || props.closeable === undefined ? 0 : 'var(--epods--space-inset-s)',
		...BG,
	};
};

export const tagOutlinedStyles = (props: IDummyProps, $theme: typeof Theme) => {
	const { theme } = props;

	return {
		...borderWidth('1px'),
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
		width: '32px',
		height: props.theme === 'outline' ? '22px' : '24px',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '6px', '0', '2px'),
		borderLeftWidth: props.theme === 'outline' ? '1px' : '0',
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
