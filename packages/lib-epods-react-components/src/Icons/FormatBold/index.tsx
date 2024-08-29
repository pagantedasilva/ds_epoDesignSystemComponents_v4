import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatBold'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M576 362c36 0 64 28 64 64s-28 64-64 64h-150v-128h150zM426 746v-128h128c36 0 64 28 64 64s-28 64-64 64h-128zM666 564c56-26 92-82 92-146 0-90-68-162-158-162h-302v598h268c96 0 170-76 170-172 0-44-28-90-70-118z"
        />
      </SvgIcon>
    );
  })
);

export const FormatBold = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatBold'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M576 362c36 0 64 28 64 64s-28 64-64 64h-150v-128h150zM426 746v-128h128c36 0 64 28 64 64s-28 64-64 64h-128zM666 564c56-26 92-82 92-146 0-90-68-162-158-162h-302v598h268c96 0 170-76 170-172 0-44-28-90-70-118z"
        />
      </SvgIcon>
    );
  })
);
