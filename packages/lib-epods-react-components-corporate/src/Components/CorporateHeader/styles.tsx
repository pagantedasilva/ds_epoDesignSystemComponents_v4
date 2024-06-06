import { StyleObject } from 'src/Themes';

export const CorporateHeaderXLBreakpoint = '@media screen and (min-width: 1700px)';

export const rootStyles: StyleObject = {
	position: 'sticky',
	top: '0',
	left: '0',
	display: 'flex',
	justifyContent: 'center',
	overflowX: 'clip',
	zIndex: 'var(--epods--corporateheader-root-zindex)',
};

export const rootWrapperStyles: StyleObject = {
	position: 'absolute',
	top: '0',
	left: '0',
	width: '100%',
	height: '100%',
	backgroundColor: 'var(--epods--corporateheader-root-background-color)',
	zIndex: '-1',
};

export const rootInnerStyles: StyleObject = {
	width: '100%',
	maxWidth: 'var(--epods--corporateheader-root-maxwidth)',
	marginRight: 'var(--epods--corporateheader-root-y-margin)',
	marginLeft: 'var(--epods--corporateheader-root-y-margin)',
	display: 'flex',
	justifyContent: 'space-between',
};

export const logoSectionRootStyles: StyleObject = {
	flexGrow: '1',
	flexBasis: '0',
};

export const tabSectionRootStyles: StyleObject = {
	display: 'none',
	[CorporateHeaderXLBreakpoint]: {
		display: 'flex',
	},
};

export const buttonSectionRootStyles: StyleObject = {
	flexGrow: '1',
	flexBasis: '0',
	display: 'flex',
	justifyContent: 'flex-end',
};

export const hideInMenuStyles: StyleObject = {
	display: 'none',
	[CorporateHeaderXLBreakpoint]: {
		display: 'flex',
	},
};

export const hideButtonStyles: StyleObject = {
	display: 'none',
};

export const showButtonsStyles: StyleObject = {
	display: 'block',
};

export const menuRootStyles: StyleObject = {
	position: 'absolute',
	backgroundColor: 'var(--epods--corporateheader-menu-background-color)',
	width: '100%',
	zIndex: '-2',
	transition: 'transform 0.5s',
	right: '0',
	paddingTop: '42px',
};

export const closedMenuRootStyles: StyleObject = {
	overflow: 'hidden',
	transform: 'translateX(100%)',
	[CorporateHeaderXLBreakpoint]: {
		bottom: '0',
		transform: 'translateX(0)',
	},
};
export const openedMenuRootStyles: StyleObject = {
	transform: 'translateX(0)',
	[CorporateHeaderXLBreakpoint]: {
		bottom: '0',
		transform: 'translateY(100%)',
	},
};
