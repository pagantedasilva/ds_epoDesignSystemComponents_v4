import { StyleObject } from 'src/Themes';
import { CorporateHeaderMDBreakpoint, CorporateHeaderXLBreakpoint } from '../../styles';

export const rootWrapperStyles: StyleObject = {
  height: 'var(--epods--corporateheader-root-border-bottom-bar-height)',
  width: '100%',
  display: 'flex',
};

export const rootStyles: StyleObject = {
  display: 'flex',
  width: '100%',
  [CorporateHeaderXLBreakpoint]: {
    maxWidth: 'var(--epods--corporateheader-root-maxwidth)',
  },
};

export const leftFillerStyles: StyleObject = {
  height: '100%',
  width: 'auto',
  flexGrow: '1',
  backgroundColor: 'var(--epods--color-corporate-red)',
};

export const rightFillerStyles: StyleObject = {
  height: '100%',
  width: 'auto',
  flexGrow: '1',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
};

export const rightStyles: StyleObject = {
  height: '100%',
  flexGrow: '1',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
};

export const leftStyles: StyleObject = {
  transition: 'var(--epods-corporateheader-transition-time)',
  height: '100%',
  width: 'calc(var(--epods--corporateheader-root-x-padding) + var(--epods--corporateheader-root-x-padding) + 75px)',
  backgroundColor: 'var(--epods--color-corporate-red)',
};

export const scrolledLeftStyles: StyleObject = {
  transition: 'var(--epods-corporateheader-transition-time)',
  height: '100%',
  backgroundColor: 'var(--epods--color-corporate-red)',
  width: 'calc(var(--epods--corporateheader-root-x-padding) + var(--epods--corporateheader-root-x-padding) + 52px)',
  [CorporateHeaderMDBreakpoint]: {
    width: 'calc(var(--epods--corporateheader-root-x-padding) + var(--epods--corporateheader-root-x-padding) + 75px)',
  },
};
