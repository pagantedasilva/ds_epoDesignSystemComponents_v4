import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WbAuto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M440 342h80l-136 384h-86l-136-384h82l30 84h136zM938 726h78l-88-384h-74l-64 260-64-260h-76l-4 18c-56-112-170-190-304-190-188 0-342 154-342 342s154 342 342 342c108 0 204-50 266-128h32l52-270 64 270h68l64-270zM292 484l50 156 48-156h-98z"
        />
      </SvgIcon>
    );
  })
);

export const WbAuto = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WbAuto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M440 342h80l-136 384h-86l-136-384h82l30 84h136zM938 726h78l-88-384h-74l-64 260-64-260h-76l-4 18c-56-112-170-190-304-190-188 0-342 154-342 342s154 342 342 342c108 0 204-50 266-128h32l52-270 64 270h68l64-270zM292 484l50 156 48-156h-98z"
        />
      </SvgIcon>
    );
  })
);
