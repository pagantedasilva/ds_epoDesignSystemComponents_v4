import { StyleObject } from 'src/Themes';
import { SearchFieldProps } from './types';
// import { borderColor, borderRadius, borderWidth } from '../../Utilities/utils/Theming';

export const iconVariant = variant => (variant === 'large' ? '36px' : '24px');

export const iconColor = props => {
	if (props.disabled && props.variant === 'large') {
		return 'var(--epods--color-corporate-cool-grey-97)';
	} else if (props.disabled && !(props.variant === 'large')) {
		return 'var(--epods--color-corporate-cool-grey-73)';
	} else if (props.variant === 'large') {
		return 'var(--epods--color-corporate-cool-grey-97)';
	} else {
		return 'var(--epods--color-corporate-cool-grey-15)';
	}
};

export const rootStyles = (props: SearchFieldProps): StyleObject => {
	return {
		...(props.variant === 'large'
			? {
					height: '52px',
			  }
			: {
					height: '36px',
			  }),
		display: 'flex',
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

export const inputRootStyles = (props: SearchFieldProps): StyleObject => {
	return {
		height: '100%',
		borderTopRightRadius: 0,
		borderBottomRightRadius: 0,
		...inputBorderColorStyles(props),
	};
};

const inputBorderColorStyles = (props: SearchFieldProps): StyleObject => {
	let borderColor = 'var(--epods--color-corporate-cool-grey-78) !important';
	return {
		borderTopColor: borderColor,
		borderRightColor: borderColor,
		borderBottomColor: borderColor,
		borderLeftColor: borderColor,
	};
};

export const buttonRootStyles = (props: SearchFieldProps): StyleObject => {
	return {
		height: '100%',
		borderBottomLeftRadius: 0,
		borderTopLeftRadius: 0,
		...(props.variant === 'large' ? { minWidth: '52px' } : { minWidth: '36px' }),
		...buttonBackgroundColorStyles(props),
	};
};

const buttonBackgroundColorStyles = props => {
	if (props.disabled && props.variant === 'large') {
		return { backgroundColor: 'var(--epods--color-corporate-primary-blue-88)' };
	} else if (props.disabled && !(props.variant === 'large')) {
		return { backgroundColor: 'var(--epods--color-corporate-cool-grey-97) !important' };
	} else if (props.variant === 'large') {
		return { backgroundColor: 'var(--epods--color-corporate-primary-blue-40)' };
	} else {
		return { backgroundColor: 'var(--epods--color-corporate-cool-grey-78)' };
	}
};
