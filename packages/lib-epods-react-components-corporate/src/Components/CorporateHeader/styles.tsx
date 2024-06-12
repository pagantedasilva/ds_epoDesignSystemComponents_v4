import { StyleObject } from 'src/Themes';
import { paddingSize } from '@epo/epods-react-components-neutral/src/Utilities/utils/Theming';

export const CorporateHeaderMDBreakpoint = '@media screen and (min-width: 768px)';
export const CorporateHeaderLGBreakpoint = '@media screen and (min-width: 1024px)';
export const CorporateHeaderXLBreakpoint = '@media screen and (min-width: 1700px)';

export const rootStyles: StyleObject = {
	position: 'sticky',
	top: '0',
	left: '0',
	width: '100%',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	flexDirection: 'column',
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
	// marginRight: 'var(--epods--corporateheader-root-y-margin)',
	// marginLeft: 'var(--epods--corporateheader-root-y-margin)',
	display: 'flex',
	justifyContent: 'space-between',
	...paddingSize(
		'var(--epods--corporateheader-root-y-padding)',
		'var(--epods--corporateheader-root-x-padding)',
		'var(--epods--corporateheader-root-y-padding)',
		'var(--epods--corporateheader-root-x-padding)',
	),
};

export const tabSectionRootStyles: StyleObject = {
	display: 'none',
	[CorporateHeaderXLBreakpoint]: {
		display: 'flex',
		alignItems: 'center',
	},
};

export const buttonSectionRootStyles: StyleObject = {
	flexGrow: '1',
	flexBasis: '0',
	display: 'flex',
	justifyContent: 'flex-end',
	alignItems: 'center',
	gap: 'var(--epods--space-inset-s)',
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
