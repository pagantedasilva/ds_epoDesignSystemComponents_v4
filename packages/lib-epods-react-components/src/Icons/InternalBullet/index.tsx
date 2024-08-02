import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InternalBullet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.667 170.667h682.667v682.667h-682.667v-682.667zM85.333 938.667h853.333v-853.333h-853.333v853.333zM512 341.333c94.255 0 170.667 76.412 170.667 170.667 0 94.257-76.412 170.667-170.667 170.667-94.257 0-170.667-76.41-170.667-170.667 0-94.255 76.41-170.667 170.667-170.667z"
        />
      </SvgIcon>
    );
  })
);

export const InternalBullet = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InternalBullet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.667 170.667h682.667v682.667h-682.667v-682.667zM85.333 938.667h853.333v-853.333h-853.333v853.333zM512 341.333c94.255 0 170.667 76.412 170.667 170.667 0 94.257-76.412 170.667-170.667 170.667-94.257 0-170.667-76.41-170.667-170.667 0-94.255 76.41-170.667 170.667-170.667z"
        />
      </SvgIcon>
    );
  })
);
