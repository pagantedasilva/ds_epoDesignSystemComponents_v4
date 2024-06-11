import { StyleObject } from 'src/Themes';

import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../styles';

export const rootStyles: StyleObject = {
	border: 0,
	padding: 0,
	background: 'none',
	zIndex: 1,
	[CorporateHeaderXLBreakpoint]: {
		display: 'none',
	},
};
