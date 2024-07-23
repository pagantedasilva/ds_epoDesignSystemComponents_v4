import { StyleObject } from 'src/Themes';

export const rootStyles: StyleObject = {
	display: 'flex',
};

export const inputRootStyles: StyleObject = {
	borderTopRightRadius: 0,
	borderBottomRightRadius: 0,
};

export const SearchFieldStyles: StyleObject = {
	color: 'var(--epods--color-corporate-cool-grey-15)',
	height: 'var(--epods--SearchField-height)',
	fontSize: 'var(--epods--font-size-h5)',
	lineHeight: 'var(--epods--line-height-h5)',
	paddingLeft: 'var(--epods--SearchField-padding-x)',
	paddingRight: 'var(--epods--SearchField-padding-x)',
	paddingTop: 'var(--epods--SearchField-padding-y)',
	paddingBottom: 'var(--epods--SearchField-padding-y)',
};

export const buttonRootStyles: StyleObject = {
	borderBottomLeftRadius: 0,
	borderTopLeftRadius: 0,
};
