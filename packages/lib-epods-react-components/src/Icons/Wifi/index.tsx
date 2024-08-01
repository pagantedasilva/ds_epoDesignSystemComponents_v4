import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wifi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 470c166 164 432 164 596 0l-84-86c-118 118-310 118-428 0zM384 298c70 70 186 70 256 0l-128-128zM42 640c260 258 682 258 940 0l-86-86c-212 212-556 212-768 0z"
        />
      </SvgIcon>
    );
  })
);

export const Wifi = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wifi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 470c166 164 432 164 596 0l-84-86c-118 118-310 118-428 0zM384 298c70 70 186 70 256 0l-128-128zM42 640c260 258 682 258 940 0l-86-86c-212 212-556 212-768 0z"
        />
      </SvgIcon>
    );
  })
);
