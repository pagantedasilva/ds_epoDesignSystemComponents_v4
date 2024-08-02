import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint } from '../../styles';

export const tabSectionRootStyles: StyleObject = {
  display: 'none',
  [CorporateHeaderXLBreakpoint]: {
    display: 'flex',
    alignItems: 'center',
  },
};
