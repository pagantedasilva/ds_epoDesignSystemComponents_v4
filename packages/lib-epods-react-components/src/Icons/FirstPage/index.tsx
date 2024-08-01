import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FirstPage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 768h86v-512h-86v512zM786 316l-60-60-256 256 256 256 60-60-196-196z"
        />
      </SvgIcon>
    );
  })
);

export const FirstPage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FirstPage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 768h86v-512h-86v512zM786 316l-60-60-256 256 256 256 60-60-196-196z"
        />
      </SvgIcon>
    );
  })
);
