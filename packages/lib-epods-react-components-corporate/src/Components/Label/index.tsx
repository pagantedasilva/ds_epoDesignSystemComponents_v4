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
  const { variant = 'regular', position = 'left', children, className, ...rest } = props;

  const [useCss] = useStyletron();

  const LabelAlignmentBorderRadius = {
    left: '0px 4px 4px 0px',
    right: '4px 0px 0px 4px',
  };

  const LabelVariantsStyles = {
    regular: {
      color: 'var(--epods--color-corporate-neutral-white)',
      backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
      paddingTop: '3px',
      paddingRight: '12px',
      paddingBottom: '5px',
      paddingLeft: '12px',
      fontSize: '12px',
      lineHeight: '18px',
      fontWeight: 'regular',
      maxHeight: '24px',
    },
    promotional: {
      color: 'var(--epods--color-corporate-neutral-white)',
      backgroundColor: 'var(--epods--color-corporate-primary-blue-40)',
      paddingTop: '4px',
      paddingRight: '16px',
      paddingBottom: '5px',
      paddingLeft: '16px',
      fontSize: '14px',
      lineHeight: '22px',
      fontWeight: 'regular',
      maxHeight: '28px',
    },
    'social-media': {
      color: 'var(--epods--color-corporate-white)',
      backgroundColor: 'yellow',
      fontSize: '18px',
    },
  };

  const LabelAlignmentStyles = {
    left: {
      display: 'flex',
      justifyContent: 'flex-start',
    },
    right: {
      display: 'flex',
      justifyContent: 'flex-end',
    },
  };

  const appliedStyles = {
    ...LabelVariantsStyles[variant],
  };
  const alignmentStyles = {
    ...LabelAlignmentStyles[position],
  };

  return (
    // <span className={useCss(alignmentStyles)}>
      <span
        ref={ref}
        className={`${className} ${useCss(appliedStyles)}`}
        style={{ borderRadius: LabelAlignmentBorderRadius[position] }}
        {...rest}
      >
        {children}
      </span>
    // </span>
    
  );
});
