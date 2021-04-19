import { borderRadius, borderWidth, paddingSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const tagDefaultStyles = (props: IDummyProps, $disabled: any, $theme: typeof Theme) => {
	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '2.4rem',
		backgroundColor: $disabled ? $theme.tag.tagDisabledColor : props.customColor,
		':focus': focusRing,
	};
};

export const tagOutlinedStyles = (props: IDummyProps, $theme: typeof Theme) => {
	return {
		...borderWidth('0.1rem'),
		...borderColor(
			props.disabled ? $theme.tag.tagDisabledBorderColor : props.customColor || $theme.tag.tagBorderColor,
		),
		backgroundColor: $theme.tag.tagOutlinedBackgroundColor,
	};
};

export const tagActionStyles = (props: IDummyProps, $variant: string, $theme: typeof Theme) => {
	return {
		width: '3.2rem',
		height: $variant === 'outlined' ? '2.2rem' : '2.4rem',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '0.6rem', '0', '0.2rem'),
		borderLeftWidth: $variant === 'outlined' ? '0.1rem' : '',
		borderLeftStyle: $variant === 'outlined' ? 'solid' : '',
		borderLeftColor: props.disabled ? $theme.tag.tagDisabledInnerBorderColor : $theme.colors.white,

		':hover': {
			backgroundColor: props.disabled ? '' : props.actionHoverColor,
			borderLeftColor: props.disabled
				? $theme.tag.tagDisabledInnerBorderColor
				: props.customColor || $theme.tag.tagInnerBorderColor,
		},
		':active': {
			backgroundColor: props.disabled ? '' : props.actionActiveColor,
		},
	};
};

export const tagTextStyles = (props: IDummyProps, $theme: typeof Theme) => {
	return {
		lineHeight: '2.4rem',
		fontSize: '1.8rem',
		color: props.disabled ? $theme.tag.tagTextColor : props.textColor,
	};
};
