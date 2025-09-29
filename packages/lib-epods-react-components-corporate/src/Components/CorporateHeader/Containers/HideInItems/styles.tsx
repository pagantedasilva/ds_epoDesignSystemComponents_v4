import { CorporateHeaderMDBreakpointMedia, CorporateHeaderMDBreakpoint, rootInnerCommonStyles } from '../../styles';
import { StyleObject } from 'src/Themes';

export const hideInItemStyles: StyleObject = {
  ...rootInnerCommonStyles,
  [CorporateHeaderMDBreakpointMedia.max(CorporateHeaderMDBreakpoint)]: {
    display: 'none',
  },
};
