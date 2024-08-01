import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BullhornOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 682.667h-341.333c-47.128 0-85.333-38.205-85.333-85.333v0-170.667c0-47.128 38.205-85.333 85.333-85.333v0h42.667v-170.667c0-23.564 19.103-42.667 42.667-42.667v0h85.333c23.564 0 42.667 19.103 42.667 42.667v0 170.667h128l213.333-170.667v682.667l-213.333-170.667zM640 358.4l-85.333 68.267h-384v170.667h384l85.333 68.267v-307.2zM917.333 512c0-72.96-40.96-139.093-106.667-170.667v341.333c65.28-32 106.667-98.133 106.667-170.667z"
        />
      </SvgIcon>
    );
  })
);

export const BullhornOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BullhornOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 682.667h-341.333c-47.128 0-85.333-38.205-85.333-85.333v0-170.667c0-47.128 38.205-85.333 85.333-85.333v0h42.667v-170.667c0-23.564 19.103-42.667 42.667-42.667v0h85.333c23.564 0 42.667 19.103 42.667 42.667v0 170.667h128l213.333-170.667v682.667l-213.333-170.667zM640 358.4l-85.333 68.267h-384v170.667h384l85.333 68.267v-307.2zM917.333 512c0-72.96-40.96-139.093-106.667-170.667v341.333c65.28-32 106.667-98.133 106.667-170.667z"
        />
      </SvgIcon>
    );
  })
);
