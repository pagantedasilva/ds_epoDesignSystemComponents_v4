import { StyleObject } from 'src/Themes';
import { CaptionProps, FormControlProps } from './types';

export const baseOverridenStyles: (props: FormControlProps) => StyleObject = (props) => {
  const { disabled } = props;
  return {
    color: disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-label) ',
    fontFamily: 'var(--epods--fcontrol-label-font-family)',
    fontSize: 'var(--epods--fcontrol-default-label-font-size)',
    lineHeight: 'var(--epods--fcontrol-default-label-line-height-size)',
    fontWeight: 'var(--epods--fcontrol-default-label-font-weight-size)',
  };
};

export const buttonStyles: StyleObject = {
  marginLeft: 'var(--epods--space-inset-xxs)',
  background: 'transparent',
  border: 'none',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--epods--fcontrol-icon-border-radius)',
  width: 'var(--epods--icon-x-small)',
  height: 'var(--epods--icon-x-small)',
};

export const iconStyles = (disabled: boolean): StyleObject => {
  return {
    background: disabled
      ? 'var(--epods--fcontrol-icon-background-color-disabled)'
      : 'var(--epods--fcontrol-icon-background-color)',
    borderRadius: 'var(--epods--fcontrol-icon-border-radius)',
    display: 'flex !important',
    justifyContent: 'center',
    alignItems: 'center',
    width: 'var(--epods--fcontrol-icon-bg-width) !important',
    height: 'var(--epods--fcontrol-icon-bg-height) !important',
  };
};

export const captionStyles: (props: CaptionProps) => StyleObject = (props) => {
  const { error, disabled } = props;

  const color = () => {
    if (error) {
      return 'var(--epods--color-signal-error-text)';
    } else if (disabled) {
      return 'var(--epods--color-text-disabled)';
    } else {
      return 'var(--epods--color-text-caption)';
    }
  };

  return {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--epods--space-inset-xxs)',
    color: color(),
    fontWeight: 'var(--epods--fcontrol-default-caption-font-weight-size)',
    fontFamily: 'var(--epods--fcontrol-caption-font-family)',
    fontSize: 'var(--epods--fcontrol-default-caption-font-size, var(--epods--fcontrol-mini-caption-font-size))',
    lineHeight: 'var(--epods--fcontrol-default-caption-line-height-size)',
    marginTop: 'var(--epods--fcontrol-caption-margin-top)',
    marginBottom: 'var(--epods--fcontrol-caption-margin-bottom)',
  };
};
