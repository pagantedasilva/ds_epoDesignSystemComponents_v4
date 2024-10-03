import { StyleObject } from 'src/Themes';
import { CaptionProps, FormControlProps } from './types';

export const baseOverridenStyles: (props: FormControlProps) => StyleObject = (props) => {
  const { disabled } = props;
  return {
    color: disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-label) ',
    fontFamily: 'var(--epods--fcontrol-label-font-family)',
    fontSize: 'var(--epods--fcontrol-default-label-font-size)',
    lineHeight: 'var(--epods--fcontrol-default-label-line-height-size)',
    marginBottom: 'var(--epods--space-inset-xxs)',
  };
};

export const labelWrapperStyles: StyleObject = {
  display: 'inline-flex',
  gap: 'var(--epods--space-inset-xxs)',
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
    fontFamily: 'var(--epods--fcontrol-caption-font-family)',
    fontSize: 'var(--epods--fcontrol-default-caption-font-size)',
    lineHeight: 'var(--epods--fcontrol-default-caption-line-height-size)',
    marginTop: 'var(--epods--space-inset-xxs)',
  };
};
