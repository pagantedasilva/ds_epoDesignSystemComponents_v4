import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { relative } from 'path';
import { StyleObject } from 'src/Themes';

export const CorporateNavigatorMDBreakpoint = '@media screen and (max-width: 768px)';
export const CorporateNavigatorSMBreakpoint = '@media screen and (max-width: 300px)';

export const carouselNavigatorStyles: StyleObject = {
  backgroundColor: '#FFFFFF',
  height: '36px',
  padding:
    'var(--epods--primecarousel-root-padding-top) var(--epods--primecarousel-root-padding-right) var(--epods--primecarousel-root-padding-bottom) var(--epods--primecarousel-root-padding-left)',
  gap: '1px',

  [CorporateNavigatorSMBreakpoint]: {
    gap: '4px',
  },
};
export const labelWrapperPadding: StyleObject = {
  padding: '4px 6px 4px 0',

  [CorporateNavigatorSMBreakpoint]: {
    gap: '4px',
  },
};

export const labelWrapper: (isActive: boolean) => StyleObject = (isActive) => ({
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: '4px',
  maxWidth: '160px',

  [CorporateNavigatorSMBreakpoint]: {
    boxShadow: 'none',
  },

  '&:focus:not(:active)': {
    boxShadow: isActive ? '0 0 5px #00D3FF' : '0 4px 8px rgba(0, 0, 0, 0.1)',
    border: '2px solid #00D3FF',
    borderRadius: isActive ? 'none' : '4px',
  },
});

export const labelStyles: (
  isActive: boolean,
  index: number,
  totalLabels?: number,
  mediaQuery?: boolean
) => StyleObject = (isActive, index, totalLabels, mediaQuery) => ({
  gap: 'var(--epods--space-inset-xs2)',
  backgroundColor: isActive ? '#ECF2F9' : '#FFFFFF',
  ...paddingSize(
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xs2)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xs2)'
  ),
  cursor: 'pointer',
  border: 'none',
  borderTop: isActive ? '2px solid #0262CA' : 'none',
  borderRadius: index === 0 ? '4px 0 0 4px' : '0',
  //minWidth: '116px',

  '&:hover': {
    backgroundColor: isActive ? '#0262CA' : '#ECF2F9',
  },

  [CorporateNavigatorSMBreakpoint]: {
    padding: '4px',
  },
});

export const labelContentStyles: StyleObject = {
  [CorporateNavigatorMDBreakpoint]: {
    display: 'none',
  },
  //display: 'block',
  overflow: 'hidden',
  whiteSpace: 'normal',

  // Webkit-specific properties (camelCase)
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',

  '&:hover': {
    backgroundColor: 'cyan',
  },
};

export const circleStyles: (isActive: boolean, mediaQuery?: boolean) => StyleObject = (
  isActive,
  mediaQuery = true
) => ({
  backgroundColor: isActive ? '#0262CA' : '#FFFFFF',
  border: '1px solid #000',
  borderRadius: '50%',
  width: '16px',
  height: '16px',
  fontSize: '12px',
  fontWeight: '100',
  fontFamily: 'var(--epods--font-base-bold)',
  color: isActive ? '#FFFFFF' : '#000',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: '0',

  '&:hover': {
    backgroundColor: 'cyan',
  },

  ...(mediaQuery && {
    [CorporateNavigatorSMBreakpoint]: {
      border: 'none',
      width: isActive ? '20px' : '12px',
      height: isActive ? '20px' : '12px',
      color: 'black',
      backgroundColor: 'black',
    },
  }),
});

export const circleTextStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base)',
  fontSize: '12px',
  lineHeight: '0px',
  fontWeight: '100',
};

export const labelTextStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base-semibold)',
  fontSize: '10px',
  fontWeight: '100',
  color: '#000',
};

export const pauseButtonContainerStyles: StyleObject = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '36px',
  height: '36px',
  backgroundColor: '#FFFFFF',
  color: 'var(--epods--color-corporate-primary-blue-40)',
  border: 'none',
  cursor: 'pointer',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: '0 4px 4px 0',

  '&:focus': {
    border: '2px solid #00D3FF',
  },
};

export const pauseButtonCircleStyles: (isActive: boolean) => StyleObject = (isActive) => ({
  backgroundColor: isActive ? '#0262CA' : '#FFFFFF',
  border: '1px solid #0262CA',
  borderRadius: '50%',
  width: '16px',
  height: '16px',
  fontSize: '12px',
  fontWeight: 'bold',
  color: isActive ? '#FFFFFF' : '#000',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',

  '&:hover': {
    backgroundColor: '#0262CA',
  },

  [CorporateNavigatorSMBreakpoint]: {
    gap: '4px',
    width: '16px',
    height: '16px',
    boxShadow: 'none',
    borderRadius: '50%',
  },
});

export const circlePauseButtonTextStyles: (isActive: boolean) => StyleObject = (isActive) => ({
  color: isActive ? '#FFFFFF' : '#0262CA',
});
