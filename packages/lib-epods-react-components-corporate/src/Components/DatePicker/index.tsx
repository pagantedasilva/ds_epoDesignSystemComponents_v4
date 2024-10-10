import React from 'react';
import { useStyletron } from '@epo/epods-react-components';
import { Datepicker as BaseDatepicker } from '@epo/epods-react-components/lib/Components/Datepicker';

export type DatePickerProps = {
  children?: React.ReactNode;
  variant?: 'variantOne' | 'variant 2';
  position?: 'left' | 'right';
  DatePickerText?: string;
} & React.ComponentPropsWithRef<'span'>;

export const DatePicker = React.forwardRef<HTMLSpanElement, DatePickerProps>((props, ref) => {
  const { variant = 'regular', DatePickerText = 'hola', position = 'left', children, ...rest } = props;

  const [useCss] = useStyletron();

  const DatePickerAlignmentBorderRadius = {
    left: '0px 4px 4px 0px',
    right: '4px 0px 0px 4px',
  };

  const DatePickerVariantsStyles = {
    variantOne: {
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
    'variant 2': {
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
  };

  const DatePickerAlignmentStyles = {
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
    ...DatePickerVariantsStyles[variant],
  };
  const alignmentStyles = {
    ...DatePickerAlignmentStyles[position],
  };

  return (
    <>
      <BaseDatepicker
        range
        monthsShown={2}
        // onChange={myOnChange}
        // value={value}
        // mountNode={ref.current}
        overrides={{
          Input: {
            props: {
              placeholder: 'dd.mm.yyyy',
            },
          },
        }}
      />
    </>
  );
});
