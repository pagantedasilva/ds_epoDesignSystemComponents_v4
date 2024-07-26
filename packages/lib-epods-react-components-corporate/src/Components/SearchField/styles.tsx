import { StyleObject } from 'src/Themes';
import { SearchFieldProps } from './types';
// import { borderColor, borderRadius, borderWidth } from '../../Utilities/utils/Theming';

export const iconVariant = variant => (variant === 'large' ? '36px' : '24px');

export const iconColor = props => {
	if (props.disabled && props.size === 'large') {
		return 'var(--epods--color-corporate-cool-grey-97)';
	} else if (props.disabled && props.size !== 'large') {
		return 'var(--epods--color-corporate-cool-grey-73)';
	} else if (props.size === 'large') {
		return 'var(--epods--color-corporate-cool-grey-97)';
	} else {
		return 'var(--epods--color-corporate-cool-grey-15)';
	}
};

export const rootStyles = (props: SearchFieldProps): StyleObject => {
	return {
		...(props.size === 'large'
			? {
					height: '52px',
			  }
			: {
					height: '36px',
			  }),
		display: 'flex',
		borderRadius: '4px',
		':focus-within': {
			outline: 'solid 1px var(--epods--color-corporate-focus-inverted)',
			outlineOffset: '-1px',
			boxShadow:
				'0 0 0px 4px var(--epods--color-corporate-focus), 0 0 0px 1px var(--epods--color-corporate-focus-inverted)',
		},
	};
};

// export const SearchFieldStyles: StyleObject = {
// 	color: 'var(--epods--color-corporate-cool-grey-15)',
// 	height: 'var(--epods--SearchField-height)',
// 	fontvariant: 'var(--epods--font-variant-h5)',
// 	lineHeight: 'var(--epods--line-height-h5)',
// 	paddingLeft: 'var(--epods--SearchField-padding-x)',
// 	paddingRight: 'var(--epods--SearchField-padding-x)',
// 	paddingTop: 'var(--epods--SearchField-padding-y)',
// 	paddingBottom: 'var(--epods--SearchField-padding-y)',
// };

export const inputRootStyles = (props: SearchFieldProps, overrideArgs: any): StyleObject => {
	const { $isFocused } = overrideArgs;
	return {
		height: '100%',
		borderTopRightRadius: 0,
		borderBottomRightRadius: 0,
		...inputBorderColorStyles(props, $isFocused),
	};
};

const inputBorderColorStyles = (props: SearchFieldProps, $isFocused: boolean): StyleObject => {
	let borderColor = 'var(--epods--color-corporate-cool-grey-78) !important';
	if (props.disabled) {
		borderColor = 'var(--epods--color-corporate-cool-grey-73) !important';
	}
	if ($isFocused) {
		return {
			borderTopColor: borderColor,
			borderRightColor: 'transparent !important',
			borderBottomColor: borderColor,
			borderLeftColor: borderColor,
		};
	}
	return {
		borderTopColor: borderColor,
		borderRightColor: borderColor,
		borderBottomColor: borderColor,
		borderLeftColor: borderColor,
	};
};

export const buttonRootStyles = (props: SearchFieldProps, overrideArgs: any): StyleObject => {
	return {
		height: '100%',
		borderBottomLeftRadius: 0,
		borderTopLeftRadius: 0,
		...(props.size === 'large' ? { minWidth: '52px' } : { minWidth: '36px' }),
		...buttonBackgroundColorStyles(props),
	};
};

const buttonBackgroundColorStyles = props => {
	if (props.disabled && props.size === 'large') {
		return { backgroundColor: 'var(--epods--color-corporate-primary-blue-88)' };
	} else if (props.disabled && props.size !== 'large') {
		return { backgroundColor: 'var(--epods--color-corporate-cool-grey-97) !important' };
	} else if (props.size === 'large') {
		return { backgroundColor: 'var(--epods--color-corporate-primary-blue-40)' };
	} else {
		return { backgroundColor: 'var(--epods--color-corporate-cool-grey-78)' };
	}
};
