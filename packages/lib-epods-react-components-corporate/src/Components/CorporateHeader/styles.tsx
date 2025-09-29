import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';

export const CorporateHeaderMDBreakpoint = 768;
export const CorporateHeaderLGBreakpoint = '@media screen and (min-width: 1024px)';
export const CorporateHeaderXLBreakpoint = '@media screen and (min-width: 1700px)';

export const CorporateHeaderMDBreakpointMedia = {
  min: (px: number) => `@media screen and (min-width: ${px}px)`,
  max: (px: number) => `@media screen and (max-width: ${px - 1}px)`,
};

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
  zIndex: 'var(--epods--corporateheader-web-root-zindex)',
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

export const rootInnerCommonStyles: StyleObject = {
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

export const rootInnerStyles: StyleObject = {
  ...rootInnerCommonStyles,
  ...paddingSize(
    'var(--epods--corporateheader-root-y-padding)',
    'var(--epods--corporateheader-root-x-padding)',
    'var(--epods--corporateheader-root-y-padding)',
    'var(--epods--corporateheader-root-x-padding)'
  ),
  [CorporateHeaderXLBreakpoint]: {
    maxWidth: 'var(--epods--corporateheader-root-maxwidth)',
  },
};
