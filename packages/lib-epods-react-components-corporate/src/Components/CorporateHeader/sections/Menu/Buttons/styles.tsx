import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../../styles';

const rootXLStyles: StyleObject = {
	top: 'unset',
	zIndex: '-2',
	backgroundColor: 'var(--epods--corporateheader-menu-background-color-xl)',
	paddingTop: '64px',
	paddingBottom: '64px',
	[CorporateHeaderXLBreakpoint]: {
		display: 'none',
	},
};

export const rootStyles: StyleObject = {
	paddingTop: 'var(--epods--space-inset-m2)',
	paddingRight: 'var(--epods--space-inset-m)',
	paddingBottom: 'var(--epods--space-inset-m2)',
	paddingLeft: 'var(--epods--space-inset-m)',
	height: '100%',
	backgroundColor: 'var(--epods--color-corporate-cool-grey-97)',
	position: 'absolute',
	width: '100%',
	transition: 'transform 0.5s',
	top: '0',
	right: '0',
	zIndex: '1',
};

export const closedRootStyles: StyleObject = {
	overflow: 'hidden',
	transform: 'translateX(100%)',
	[CorporateHeaderXLBreakpoint]: {
		bottom: '0',
		transform: 'translateX(0)',
		...rootXLStyles,
	},
};
export const openedRootStyles: StyleObject = {
	transform: 'translateX(0)',
	[CorporateHeaderXLBreakpoint]: {
		bottom: '0',
		transform: 'translateY(100%)',
		...rootXLStyles,
	},
};
