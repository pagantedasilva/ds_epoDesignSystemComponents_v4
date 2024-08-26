import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatLineSpacing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 470v84h512v-84h-512zM426 214v84h512v-84h-512zM426 810h512v-84h-512v84zM256 726v-428h106l-148-148-150 148h106v428h-106l150 148 148-148h-106z"
        />
      </SvgIcon>
    );
  })
);

export const FormatLineSpacing = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatLineSpacing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 470v84h512v-84h-512zM426 214v84h512v-84h-512zM426 810h512v-84h-512v84zM256 726v-428h106l-148-148-150 148h106v428h-106l150 148 148-148h-106z"
        />
      </SvgIcon>
    );
  })
);
