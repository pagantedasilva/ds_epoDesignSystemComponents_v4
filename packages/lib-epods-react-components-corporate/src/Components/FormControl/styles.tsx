import { StyleObject } from 'src/Themes';
import { CaptionProps, FormControlProps } from './types';

export const baseOverridenStyles: (props: FormControlProps) => StyleObject = (props) => {
  const { disabled } = props;
  return {
    color: disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-label) ',
    fontFamily: 'var(--epods--font-base)',
    fontSize: 'var(--epods--font-size-c5s)',
    lineHeight: 'var(--epods--line-height-c5s)',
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
    fontFamily: 'var(--epods--font-base)',
    fontSize: 'var(--epods--font-size-c6)',
    lineHeight: 'var(--epods--line-height-c6)',
    marginTop: 'var(--epods--space-inset-xxs)',
  };
};
