import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatItalic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 854h342v-128h-120l-144-342h94v-128h-342v128h120l144 342h-94v128z"
        />
      </SvgIcon>
    );
  })
);

export const FormatItalic = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatItalic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 854h342v-128h-120l-144-342h94v-128h-342v128h120l144 342h-94v128z"
        />
      </SvgIcon>
    );
  })
);
