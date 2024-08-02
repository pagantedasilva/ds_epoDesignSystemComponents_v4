import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardBackspace'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 554v-84h-604l152-154-60-60-256 256 256 256 60-60-152-154h604z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardBackspace = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardBackspace'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 554v-84h-604l152-154-60-60-256 256 256 256 60-60-152-154h604z"
        />
      </SvgIcon>
    );
  })
);
