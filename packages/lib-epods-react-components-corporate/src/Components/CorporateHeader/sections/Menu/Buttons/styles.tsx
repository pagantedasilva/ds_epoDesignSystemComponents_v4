import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../../styles';

export const rootStyles: StyleObject = {
  paddingTop: 'var(--epods--space-inset-m2)',
  paddingRight: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-m2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  height: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-97)',
  position: 'absolute',
  width: '100%',
  transition: 'transform var(--epods-corporateheader-transition-time)',
  top: '0',
  right: '0',
  zIndex: '1',
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-m2)',
  [CorporateHeaderXLBreakpoint]: {
    display: 'none',
  },
};

export const closedRootStyles: StyleObject = {
  overflow: 'hidden',
  transform: 'translateX(100%)',
};
export const openedRootStyles: StyleObject = {
  transform: 'translateX(0)',
};
