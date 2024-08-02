import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SlowMotionVideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 512c0-220-168-402-382-424v86c168 22 298 166 298 338s-130 316-298 338v86c214-22 382-204 382-424zM242 182l60 60c48-36 106-60 168-68v-86c-86 8-164 42-228 94zM174 470c8-62 32-120 68-166l-60-62c-52 64-86 142-94 228h86zM242 722c-36-48-60-106-68-168h-86c8 86 42 164 94 228zM470 850c-62-8-120-32-168-68l-60 60c64 52 142 86 228 94v-86zM556 606l126-94c-85.639-63.694-170.958-127.709-256-192z"
        />
      </SvgIcon>
    );
  })
);

export const SlowMotionVideo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SlowMotionVideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 512c0-220-168-402-382-424v86c168 22 298 166 298 338s-130 316-298 338v86c214-22 382-204 382-424zM242 182l60 60c48-36 106-60 168-68v-86c-86 8-164 42-228 94zM174 470c8-62 32-120 68-166l-60-62c-52 64-86 142-94 228h86zM242 722c-36-48-60-106-68-168h-86c8 86 42 164 94 228zM470 850c-62-8-120-32-168-68l-60 60c64 52 142 86 228 94v-86zM556 606l126-94c-85.639-63.694-170.958-127.709-256-192z"
        />
      </SvgIcon>
    );
  })
);
