import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';

export const CorporateNavigatorMDBreakpoint = '@media screen and (max-width: 768px)';
export const CorporateNavigatorSMBreakpoint = '@media screen and (max-width: 300px)';

export const carouselNavigatorStyles: StyleObject = {
  backgroundColor: 'var(--epods--color-text-button)',
  height: '36px',
  padding:
    'var(--epods--primecarousel-root-padding-top) var(--epods--primecarousel-root-padding-right) var(--epods--primecarousel-root-padding-bottom) var(--epods--primecarousel-root-padding-left)',
  gap: '1px',

  [CorporateNavigatorSMBreakpoint]: {
    gap: 'var(--epods--space-inset-xxs)',
  },
};

export const labelWrapperPadding: StyleObject = {
  padding: 'var(--epods--space-inset-xxs) 6px var(--epods--space-inset-xxs) 0',

  [CorporateNavigatorSMBreakpoint]: {
    gap: 'var(--epods--space-inset-xxs)',
  },
};

export const labelWrapper: (isActive: boolean) => StyleObject = (isActive) => ({
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: 'var(--epods--border-radius)',
  maxWidth: '160px',
  justifyContent: 'start',

  [CorporateNavigatorSMBreakpoint]: {
    boxShadow: 'none',
  },

  [CorporateNavigatorMDBreakpoint]: {
    maxWidth: '36px',
  },

  '&:focus:not(:active)': {
    boxShadow: isActive ? '0 0 5px #00D3FF' : '0 4px 8px rgba(0, 0, 0, 0.1)',
    border: '2px solid #00D3FF',
    borderRadius: isActive ? 'none' : 'var(--epods--border-radius)',
  },
});

export const labelStyles: (
  isActive: boolean,
  index: number,
  totalLabels?: number,
  mediaQuery?: boolean
) => StyleObject = (isActive, index) => ({
  gap: 'var(--epods--space-inset-xs2)',
  backgroundColor: isActive ? 'var(--epods--color-corporate-info-bg)' : 'var(--epods--color-text-button)',
  ...paddingSize(
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xs2)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xs2)'
  ),
  cursor: 'pointer',
  border: 'none',
  borderTop: isActive ? '2px solid var(--epods--color-signal-info-icon)' : 'none',
  borderRadius: index === 0 ? 'var(--epods--border-radius) 0 0 var(--epods--border-radius)' : '0',

  '&:hover': {
    backgroundColor: isActive ? 'var(--epods--color-signal-info-icon)' : 'var(--epods--color-corporate-info-bg)',
  },

  [CorporateNavigatorSMBreakpoint]: {
    padding: 'var(--epods--space-inset-xxs)',
  },
  [CorporateNavigatorMDBreakpoint]: {
    justifyContent: 'center',
  },
});

export const labelContentStyles: StyleObject = {
  [CorporateNavigatorMDBreakpoint]: {
    display: 'none',
  },
  overflow: 'hidden',
  whiteSpace: 'normal',

  // Webkit-specific properties (camelCase)
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
};

export const circleStyles: (isActive: boolean, mediaQuery?: boolean) => StyleObject = (
  isActive,
  mediaQuery = true
) => ({
  backgroundColor: isActive ? 'var(--epods--color-signal-info-icon)' : 'var(--epods--color-text-button)',
  border: `1px solid ${isActive ? 'var(--epods--color-signal-info-icon)' : 'var(--epods--color-corporate-neutral-black)'}`,
  borderRadius: '50%',
  width: '16px',
  height: '16px',
  fontSize: '12px',
  fontWeight: '100',
  fontFamily: 'var(--epods--font-base-bold)',
  color: isActive ? 'var(--epods--color-text-button)' : 'var(--epods--color-corporate-neutral-black)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: '0',

  ...(mediaQuery && {
    [CorporateNavigatorSMBreakpoint]: {
      border: 'none',
      width: isActive ? '20px' : '12px',
      height: isActive ? '20px' : '12px',
      color: 'var(--epods--color-corporate-neutral-black)',
      backgroundColor: 'var(--epods--color-corporate-neutral-black)',
    },
  }),
});

export const circleTextStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base)',
  fontSize: '12px',
  lineHeight: '0px',
};

export const labelTextStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base-semibold)',
  fontSize: '10px',
  color: 'var(--epods--color-corporate-neutral-black)',
};

export const pauseButtonContainerStyles: StyleObject = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '36px',
  height: '36px',
  backgroundColor: 'var(--epods--color-text-button)',
  color: 'var(--epods--color-corporate-primary-blue-40)',
  border: 'none',
  cursor: 'pointer',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: '0 var(--epods--border-radius) var(--epods--border-radius) 0',

  '&:focus': {
    border: '2px solid #00D3FF',
  },
};

export const pauseButtonCircleStyles: (isActive: boolean) => StyleObject = (isActive) => ({
  backgroundColor: isActive ? 'var(--epods--color-signal-info-icon)' : 'var(--epods--color-text-button)',
  border: '1px solid var(--epods--color-signal-info-icon)',
  borderRadius: '50%',
  width: '16px',
  height: '16px',
  fontSize: '12px',
  color: isActive ? 'var(--epods--color-text-button)' : 'var(--epods--color-corporate-neutral-black)',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',

  '&:hover': {
    backgroundColor: 'var(--epods--color-signal-info-icon)',
  },

  [CorporateNavigatorSMBreakpoint]: {
    gap: 'var(--epods--space-inset-xxs)',
    width: '16px',
    height: '16px',
    boxShadow: 'none',
    borderRadius: '50%',
  },
});

export const circlePauseButtonTextStyles: (isActive: boolean) => StyleObject = (isActive) => ({
  color: isActive ? 'var(--epods--color-text-button)' : 'var(--epods--color-signal-info-icon)',
});
