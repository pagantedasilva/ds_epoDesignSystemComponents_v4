import { StyleObject } from 'src/Themes';

import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../styles';

export const rootStyles: StyleObject = {
	width: '84px',
	height: '84px',
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	border: 0,
	padding: 0,
	backgroundColor: 'var(--epods--corporateheader-root-background-color)',
	zIndex: 2,
	transition: 'var(--epods-corporateheader-transition-time)',
	[CorporateHeaderXLBreakpoint]: {
		display: 'none',
	},
};

export const scrolledRootStyles: StyleObject = {
	width: '56px',
	maxHeight: '56px',
	[CorporateHeaderMDBreakpoint]: {
		width: '84px',
		maxHeight: '84px',
	},
};

export const notScrolledRootStyles: StyleObject = {
	maxWidth: '84px',
	maxHeight: '84px',
};
