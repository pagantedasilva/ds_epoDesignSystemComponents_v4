import { StyleObject } from 'src/Themes';
import { CorporateHeaderMDBreakpoint } from '../../styles';

export const rootStyles: StyleObject = {
  flexGrow: '1',
  flexBasis: '0',
  display: 'flex',
  gap: 'var(--epods--space-inset-m)',
  alignItems: 'center',
};

export const titleStyles: StyleObject = {
  display: 'none',
  [CorporateHeaderMDBreakpoint]: {
    display: 'block',
    fontSize: 'var(--epods--corporateheader-title-font-size)',
    lineHeight: 'var(--epods--corporateheader-title-line-height)',
    color: 'var(--epods--corporateheader-title-color)',
    textTransform: 'uppercase',
    textWrap: 'nowrap',
  },
};
