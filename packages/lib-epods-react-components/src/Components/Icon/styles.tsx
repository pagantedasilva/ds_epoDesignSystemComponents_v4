export const sizes: { [key: string]: string } = {
  'x-small': 'var(--epods--icon-x-small)',
  small: 'var(--epods--icon-small)',
  medium: 'var(--epods--icon-medium)',
  large: 'var(--epods--icon-large)',
  'x-large': 'var(--epods--icon-x-large)',
};

export const colors: { [key: string]: string } = {
  success: 'var(--epods--color-signal-success-icon)',
  error: 'var(--epods--color-signal-error-icon)',
  warning: 'var(--epods--color-signal-warning-icon)',
  info: 'var(--epods--color-signal-info-icon)',
  /** @deprecated use 'success' */
  validated: 'var(--epods--color-signal-success-icon)',
  /** @deprecated use 'info' */
  information: 'var(--epods--color-signal-info-icon)',
};

export const clearIconStyle = {
  paddingTop: '0',
  paddingBottom: '0',
  paddingLeft: '0',
  paddingRight: '0',
};
