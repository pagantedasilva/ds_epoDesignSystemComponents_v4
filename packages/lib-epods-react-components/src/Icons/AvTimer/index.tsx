import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AvTimer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 512c0 24 18 42 42 42s44-18 44-42-20-42-44-42-42 18-42 42zM768 512c0-24-18-42-42-42s-44 18-44 42 20 42 44 42 42-18 42-42zM470 896h42c212 0 384-172 384-384s-172-384-384-384-384 172-384 384c0 126 60 236 154 306v2l290-290-60-60-232 230c-42-52-66-116-66-188 0-166 132-298 298-298s298 132 298 298c0 150-112 276-256 296v-82h-84v170zM470 298c0 24 18 44 42 44s42-20 42-44-18-42-42-42-42 18-42 42z"
        />
      </SvgIcon>
    );
  })
);

export const AvTimer = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AvTimer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 512c0 24 18 42 42 42s44-18 44-42-20-42-44-42-42 18-42 42zM768 512c0-24-18-42-42-42s-44 18-44 42 20 42 44 42 42-18 42-42zM470 896h42c212 0 384-172 384-384s-172-384-384-384-384 172-384 384c0 126 60 236 154 306v2l290-290-60-60-232 230c-42-52-66-116-66-188 0-166 132-298 298-298s298 132 298 298c0 150-112 276-256 296v-82h-84v170zM470 298c0 24 18 44 42 44s42-20 42-44-18-42-42-42-42 18-42 42z"
        />
      </SvgIcon>
    );
  })
);
