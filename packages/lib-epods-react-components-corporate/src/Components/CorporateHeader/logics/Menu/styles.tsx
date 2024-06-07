import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../styles';

const rootXLStyles: StyleObject = {
	zIndex: '-1',
};

export const rootStyles: StyleObject = {
	position: 'absolute',
	backgroundColor: 'var(--epods--corporateheader-menu-background-color)',
	width: '100%',
	transition: 'transform 0.5s',
	right: '0',
	paddingTop: '42px',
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

export const contentWrapperStyles: StyleObject = {
	position: 'relative',
	width: '100%',
	height: '100%',
	[CorporateHeaderXLBreakpoint]: {},
};

export const menuCommonStyles: StyleObject = {
	[CorporateHeaderXLBreakpoint]: {},
};

export const showMenuStyles: StyleObject = {
	display: 'block',
	[CorporateHeaderXLBreakpoint]: {},
};

export const showMenu1Styles: StyleObject = {
	display: 'block',
	[CorporateHeaderXLBreakpoint]: {
		display: 'none',
	},
};

export const hideMenuStyles: StyleObject = {
	display: 'none',
	[CorporateHeaderXLBreakpoint]: {
		display: 'block',
	},
};

export const hideMenu1Styles: StyleObject = {
	display: 'none',
};
