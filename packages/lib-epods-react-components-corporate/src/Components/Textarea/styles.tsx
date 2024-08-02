import { StyleObject } from 'src/Themes';
import { TextareaProps } from './types';

export const baseOverridenStyles: (props: TextareaProps) => StyleObject = (props) => {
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
