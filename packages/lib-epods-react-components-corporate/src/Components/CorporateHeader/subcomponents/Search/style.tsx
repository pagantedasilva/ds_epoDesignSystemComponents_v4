import { StyleObject } from 'src/Themes';

export const rootStyles: StyleObject = {
	position: 'relative',
	zIndex: 1,
	height: '36px',
	width: '36px',
};

export const activeStyles: StyleObject = {
	maxWidth: 'calc(100vw - 92px - var(--epods--corporateheader-root-x-padding))',
};

export const inactiveStyles: StyleObject = {
	maxWidth: '0',
	borderColor: 'transparent',
};

export const inputWrapperStyles: StyleObject = {
	position: 'absolute',
	right: '0',
	width: 'calc(100vw - 92px - var(--epods--corporateheader-root-x-padding))',
	height: '100%',
	borderRadius: 'var(--epods--border-radius)',
	border: '1px solid var(--epods--color-corporate-cool-grey-87)',
	display: 'flex',
	transition: '0.5s',
};

export const inputStyles: StyleObject = {
	paddingLeft: '12px',
	paddingRight: '40px',
	width: '100%',
	height: '100%',
	border: 'none',
};

export const buttonStyles: StyleObject = {
	position: 'absolute',
	right: '1px',
	zIndex: 1,
	top: '50%',
	transform: 'translateY(-50%)',
};
