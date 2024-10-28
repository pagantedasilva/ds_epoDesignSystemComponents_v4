import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';

export const CorporateHeaderMDBreakpoint = '@media screen and (min-width: 768px)';
export const CorporateHeaderLGBreakpoint = '@media screen and (min-width: 1024px)';
export const CorporateHeaderXLBreakpoint = '@media screen and (min-width: 1700px)';

export const focusElementStyles: StyleObject = {
  ':focus': {
    outline: 'none',
    boxShadow: '0 0 0 4px #00D3FF66, #00D3FF66 0 0 0 2px',
  },
};

export const insetFocusElementStyles: StyleObject = {
  ':focus-within': {
    outline: 'none',
    boxShadow: 'inset 0 0 0 2px #00D3FF66, inset #00D3FF66 0 0 0 4px',
  },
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
  display: 'flex',
  justifyContent: 'space-between',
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
