import { CorporateHeaderMDBreakpointMedia, CorporateHeaderMDBreakpoint } from '../../styles';
import { StyleObject } from 'src/Themes';

export const burgerButtonRootStyles: StyleObject = {
  [CorporateHeaderMDBreakpointMedia.min(CorporateHeaderMDBreakpoint)]: {
    display: 'none',
  },
};
