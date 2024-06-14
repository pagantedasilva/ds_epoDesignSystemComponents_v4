import { StyleObject } from 'src/Themes';

import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../styles';

export const rootStyles: StyleObject = {
	width: '52px',
	marginLeft: 'var(--epods--space-inset-negative-s3)',
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	border: 0,
	padding: 0,
	backgroundColor: 'var(--epods--corporateheader-root-background-color)',
	zIndex: 2,
	[CorporateHeaderXLBreakpoint]: {
		display: 'none',
	},
};
