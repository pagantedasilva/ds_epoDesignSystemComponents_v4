import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Import'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 512l-170.667 170.667v-128h-341.333v-85.333h341.333v-128l170.667 170.667zM853.333 256v512c0 47.36-38.4 85.333-85.333 85.333h-512c-22.632 0-44.337-8.99-60.34-24.994s-24.994-37.708-24.994-60.34v-128h85.333v128h512v-512h-512v128h-85.333v-128c0-22.63 8.99-44.335 24.994-60.339s37.708-24.994 60.34-24.994h512c22.63 0 44.335 8.99 60.339 24.994s24.994 37.709 24.994 60.339z"
        />
      </SvgIcon>
    );
  })
);

export const Import = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Import'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 512l-170.667 170.667v-128h-341.333v-85.333h341.333v-128l170.667 170.667zM853.333 256v512c0 47.36-38.4 85.333-85.333 85.333h-512c-22.632 0-44.337-8.99-60.34-24.994s-24.994-37.708-24.994-60.34v-128h85.333v128h512v-512h-512v128h-85.333v-128c0-22.63 8.99-44.335 24.994-60.339s37.708-24.994 60.34-24.994h512c22.63 0 44.335 8.99 60.339 24.994s24.994 37.709 24.994 60.339z"
        />
      </SvgIcon>
    );
  })
);
