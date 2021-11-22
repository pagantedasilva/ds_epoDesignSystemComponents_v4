import { borderRadius, borderWidth, paddingSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const tagDefaultStyles = (props: IDummyProps, $disabled: any, $theme: typeof Theme) => {
	const BG = props.kind
		? {}
		: {
				backgroundColor: $disabled ? $theme.tag.tagDisabledColor : props.customColor,
				borderColor: $disabled ? $theme.tag.tagDisabledColor : props.customColor,
				':hover': {
					backgroundColor: props.disabled ? '' : props.hoverColor,
				},
				':active': {
					backgroundColor: props.disabled ? '' : props.activeColor,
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
	return {
		...borderWidth('0.1rem'),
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
				backgroundColor: props.disabled
					? $theme.tag.tagDisabledColor
					: $variant === 'outlined'
					? $theme.tag.tagOutlinedBackgroundColor
					: props.customColor,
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
		width: '3.2rem',
		height: $variant === 'outlined' ? '2.2rem' : '2.4rem',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '0.6rem', '0', '0.2rem'),
		borderLeftWidth: $variant === 'outlined' ? '0.1rem' : '',
		borderLeftStyle: $variant === 'outlined' ? 'solid' : '',
		borderLeftColor: props.disabled ? $theme.tag.tagDisabledInnerBorderColor : $theme.colors.white,
		...BG,
	};
};

export const tagTextStyles = (props: IDummyProps, $theme: typeof Theme) => {
	return {
		lineHeight: 'var(--epods--line-height-p)',
		fontSize: 'var(--epods--font-size-p)',
		color: props.disabled ? $theme.tag.tagTextColor : props.textColor,
	};
};
