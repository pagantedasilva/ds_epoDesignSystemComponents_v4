import { borderRadius, borderWidth, paddingSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const tagDefaultStyles = (props: IDummyProps, $disabled: any, $theme: typeof Theme) => {
	const BG = props.kind
		? {}
		: {
				backgroundColor: $disabled ? $theme.tag.tagDisabledColor : props.customColor,
				':hover': {
					backgroundColor: props.disabled ? '' : props.hoverColor,
					borderLeftColor: props.disabled
						? $theme.tag.tagDisabledInnerBorderColor
						: props.customColor || $theme.tag.tagInnerBorderColor,
				},
				':active': {
					backgroundColor: props.disabled ? '' : props.activeColor,
				},
		  };
	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '24px',
		...BG,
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
	const BG = props.kind
		? {}
		: {
				backgroundColor: props.disabled ? $theme.tag.tagDisabledColor : props.customColor,
				':hover': {
					backgroundColor: props.disabled ? '' : props.hoverColor,
					borderLeftColor: props.disabled
						? $theme.tag.tagDisabledInnerBorderColor
						: props.customColor || $theme.tag.tagInnerBorderColor,
					filter: 'brightness(90%) saturate(2)',
				},
				':active': {
					backgroundColor: props.disabled ? '' : props.activeColor,
					filter: 'brightness(80%) saturate(2)',
				},
		  };
	return {
		width: '32px',
		height: $variant === 'outlined' ? '22px' : '24px',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '6px', '0', '2px'),
		borderLeftWidth: $variant === 'outlined' ? '1px' : '',
		borderLeftStyle: $variant === 'outlined' ? 'solid' : '',
		borderLeftColor: props.disabled ? $theme.tag.tagDisabledInnerBorderColor : $theme.colors.white,
		...BG,
	};
};

export const tagTextStyles = (props: IDummyProps, $theme: typeof Theme) => {
	return {
		lineHeight: '24px',
		fontSize: '18px',
		color: props.disabled ? $theme.tag.tagTextColor : props.textColor,
	};
};
