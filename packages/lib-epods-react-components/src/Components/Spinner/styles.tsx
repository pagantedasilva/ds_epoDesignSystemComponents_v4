import { themeOptions } from './types';

export const activePathThemes: themeOptions = {
  success: 'var(--epods--color-signal-success-icon)',
  warning: 'var(--epods--color-signal-warning-icon)',
  error: 'var(--epods--color-signal-error-icon)',
  default: 'var(--epods--color-bg-primary)',
  inherit: 'var(--epods--color-text-inverted)',
};

export const presetSizes = {
  small: 'var(--epods--spinner-small-size)',
  medium: 'var(--epods--spinner-medium-size)',
  large: 'var(--epods--spinner-large-size)',
};

export const presetBorderSizes = {
  small: 'var(--epods--spinner-small-border)',
  medium: 'var(--epods--spinner-medium-border)',
  large: 'var(--epods--spinner-large-border)',
};

export const spinnerContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: 'fit-content',
};

export const loadingLabelStyle = {
  color: 'var(--epods--color-text-primary)',
  fontSize: '18px',
  lineHeight: '26px',
  marginTop: '18px',
};
