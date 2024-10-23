import { StyleObject } from 'src/Themes';

export const datePickerStyle: StyleObject = {
  display: 'flex',
  flexDirecton: 'column',
  rowGap: 'var(--epods--space-inset-xxs)',
};

export const labelTextStyle: StyleObject = {
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
  color: 'var(--epods--color-corporate-cool-grey-15)'
};

export const warningMessageStyle: StyleObject = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-xxs)',
};

export const warningMessageTextStyle: StyleObject = {
  fontSize: 'var(--epods--font-size-c6)',
  lineHeight: 'var(--epods--line-height-c6)',
  color: 'var(--epods--color-corporate-error-text)',
};