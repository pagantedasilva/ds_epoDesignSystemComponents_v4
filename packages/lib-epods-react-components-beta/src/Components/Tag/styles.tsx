import { borderRadius, borderWidth, paddingSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

<<<<<<< HEAD
export const tagDefaultStyles = (props: IDummyProps, $disabled: any) => {
	console.log('');
	const _bg = $disabled ? { backgroundColor: ColorPalette.grey100 } : {};
	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '24px',
		..._bg,
=======
export const tagDefaultStyles = (props: IDummyProps, $disabled: any, $theme: typeof Theme) => {
	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '24px',
		backgroundColor: $disabled ? $theme.tag.tagDisabledColor : props.customColor,
		':focus': focusRing,
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
	};
};

export const tagOutlinedStyles = (props: IDummyProps, $theme: typeof Theme) => {
	return {
		...borderWidth('1px'),
		...borderColor(
			props.disabled ? $theme.tag.tagDisabledBorderColor : props.customColor || $theme.tag.tagBorderColor,
		),
		backgroundColor: $theme.tag.tagOutlinedBackgroundColor,
	};
};

export const tagActionStyles = (props: IDummyProps, $variant: string, $theme: typeof Theme) => {
	return {
		width: '32px',
		height: $variant === 'outlined' ? '22px' : '24px',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '6px', '0', '2px'),
		borderLeftWidth: $variant === 'outlined' ? '1px' : '',
		borderLeftStyle: $variant === 'outlined' ? 'solid' : '',
		borderLeftColor: props.disabled
			? $theme.tag.tagDisabledInnerBorderColor
			: props.customColor || $theme.tag.tagInnerBorderColor,

		':hover': {
			backgroundColor: props.disabled ? '' : props.actionHoverColor,
		},
		':active': {
			backgroundColor: props.disabled ? '' : props.actionActiveColor,
		},
	};
};

<<<<<<< HEAD
export const tagTextStyles = (props: IDummyProps, $disabled: boolean) => {
	console.log(props.textColor);
	const _color = $disabled ? { color: ColorPalette.blueGrey200 } : { color: props.textColor };
	return {
		lineHeight: '24px',
		fontSize: '18px',
		..._color,
=======
export const tagTextStyles = (props: IDummyProps, $theme: typeof Theme) => {
	return {
		lineHeight: '24px',
		fontSize: '18px',
		color: props.disabled ? $theme.tag.tagTextColor : props.textColor,
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
	};
};
