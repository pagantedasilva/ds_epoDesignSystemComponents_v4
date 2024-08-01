import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatListBulleted'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 810h598v-84h-598v84zM298 470v84h598v-84h-598zM298 214v84h598v-84h-598zM170 320c36 0 64-30 64-64s-30-64-64-64-64 30-64 64 28 64 64 64zM170 832c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM170 576c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64z"
        />
      </SvgIcon>
    );
  })
);

export const FormatListBulleted = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatListBulleted'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 810h598v-84h-598v84zM298 470v84h598v-84h-598zM298 214v84h598v-84h-598zM170 320c36 0 64-30 64-64s-30-64-64-64-64 30-64 64 28 64 64 64zM170 832c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM170 576c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64z"
        />
      </SvgIcon>
    );
  })
);
