import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint } from '../../styles';

const rootXLStyles: StyleObject = {
	height: '40px',
	paddingTop: '0',
	paddingBottom: '0',
	paddingRight: '0',
	paddingLeft: 'var(--epods--space-inset-m)',
};

export const rootStyles: StyleObject = {
	display: 'flex',
	justifyContent: 'space-between',
	alignItems: 'center',
	width: '100%',
	height: '52px',
	borderTop: 'none',
	borderBottom: '1px solid var(--epods--color-corporate-cool-grey-78)',
	borderRight: 'none',
	borderLeft: 'none',
	paddingTop: '10px',
	paddingBottom: '10px',
	paddingRight: 'var(--epods--space-inset-m)',
	paddingLeft: 'var(--epods--space-inset-m)',
	cursor: 'pointer',
	':hover': {
		backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	},
	[CorporateHeaderXLBreakpoint]: {
		...rootXLStyles,
	},
};

export const rootPreviousStyles: StyleObject = {
	backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	[CorporateHeaderXLBreakpoint]: {
		display: 'none',
		...rootXLStyles,
	},
};

export const rootSelectedStyles: StyleObject = {
	[CorporateHeaderXLBreakpoint]: {
		backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
		...rootXLStyles,
	},
};

export const rootDefaultStyles: StyleObject = {
	backgroundColor: 'unset',
};

export const leftStyles: StyleObject = {
	display: 'flex',
	alignItems: 'center',
	gap: 'var(--epods--space-inset-s)',
};

export const navigationIconStyles: StyleObject = {
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	width: '32px',
	height: '32px',
	borderRadius: '50%',
	[CorporateHeaderXLBreakpoint]: {
		backgroundColor: 'unset',
	},
};

export const prevIconStyles: StyleObject = {
	backgroundColor: 'var(--epods--color-corporate-cool-grey-78)',
	[CorporateHeaderXLBreakpoint]: {
		backgroundColor: 'unset',
	},
};

export const nextIconStyles: StyleObject = {
	backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	[CorporateHeaderXLBreakpoint]: {
		backgroundColor: 'unset',
	},
};

export const textPreviousFalseStyles: StyleObject = {
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: '32px',
	fontFamily: 'var(--epods--font-base-regular)',
	color: 'var(--epods--color-corporate-cool-grey-15)',
	[CorporateHeaderXLBreakpoint]: {
		color: 'var(--epods--color-corporate-cool-grey-29)',
		fontSize: 'var(--epods--font-size-c5)',
	},
};

export const textPreviousStyles: StyleObject = {
	fontSize: 'var(--epods--font-size-c5)',
	lineHeight: '32px',
	fontFamily: 'var(--epods--font-base-semibold)',
	color: 'var(--epods--color-corporate-cool-grey-15)',
	[CorporateHeaderXLBreakpoint]: {
		color: 'var(--epods--color-corporate-cool-grey-29)',
		fontFamily: 'var(--epods--font-base-regular)',
	},
};

export const notificationStyles: StyleObject = {
	color: 'var(--epods--color-corporate-neutral-white)',
	backgroundColor: 'var(--epods--color-corporate-error)',
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: 'var(--epods--font-size-c5s)',
	paddingTop: '3px',
	paddingBottom: '3px',
	paddingRight: '5px',
	paddingLeft: '5px',
	borderRadius: '4px',
};
