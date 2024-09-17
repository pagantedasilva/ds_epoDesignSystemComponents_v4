import React from 'react';
import { useStyletron } from '@epo/epods-react-components';

export type LabelProps = {
  children?: React.ReactNode;
  variant?: 'regular' | 'promotional' | 'social-media';
  position?: 'left' | 'right';
  labelText?: string; 
  mediaIcon?: string; 
} & React.ComponentPropsWithRef<'span'>;

export const Label = React.forwardRef<HTMLSpanElement, LabelProps>((props, ref) => {
  const { variant = 'regular', position, children, ...rest } = props;

  const [useCss] = useStyletron();

  const LabelVariantsStyles = {
    regular: {
      borderStyle: 'solid',
      borderColor: 'var(--epods--color-corporate-cool-grey-15)',
      borderRadius: 'pill',
      backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
      color: 'var(--epods--color-corporate-cool-grey-15)',
      fontSize: '16px',
      fontWeight: 'regular',
    },
    promotional: {
      borderStyle: 'solid',
      borderColor: 'var(--epods--color-corporate-neutral-white)',
      borderRadius: 'pill',
      backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
      color: 'var(--epods--color-corporate-neutral-white)',
      fontSize: '16px',
      fontWeight: 'regular',
    },
    'social-media': { 
      borderStyle: 'solid',
      borderColor: 'var(--epods--color-corporate-blue-500)', 
      borderRadius: 'pill',
      backgroundColor: 'var(--epods--color-corporate-blue-100)',
      color: 'var(--epods--color-corporate-white)', 
      fontSize: '18px', 
      fontWeight: 'bold', 
    },
  };

  const appliedStyles = LabelVariantsStyles[variant] || LabelVariantsStyles['regular'];

  return (
    <span ref={ref} className={useCss(appliedStyles)} {...rest}>
      {children}
    </span>
  );
});
