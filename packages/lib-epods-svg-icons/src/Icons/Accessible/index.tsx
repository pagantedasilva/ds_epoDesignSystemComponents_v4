import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Accessible'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M548 256h88c-20-98-106-170-210-170-118 0-212 94-212 212 0 104 72 190 170 210v-88c-50-18-86-66-86-122 0-70 58-128 128-128 56 0 104 36 122 86zM426 636c0 59.978 66.716 113.020 128 78h2v-2c10-4 18-10 26-18l56-62c42-46 106-78 172-78v-84c-74 0-156 36-212 82v-146h128c46 0 84-40 84-86v-234h-84v212h-214c-46 0-86 40-86 86v252zM426 854c0 48 38 84 86 84s86-36 86-84-38-86-86-86-86 38-86 86z"
        />
      </SvgIcon>
    );
  })
);

export const Accessible = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Accessible'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M548 256h88c-20-98-106-170-210-170-118 0-212 94-212 212 0 104 72 190 170 210v-88c-50-18-86-66-86-122 0-70 58-128 128-128 56 0 104 36 122 86zM426 636c0 59.978 66.716 113.020 128 78h2v-2c10-4 18-10 26-18l56-62c42-46 106-78 172-78v-84c-74 0-156 36-212 82v-146h128c46 0 84-40 84-86v-234h-84v212h-214c-46 0-86 40-86 86v252zM426 854c0 48 38 84 86 84s86-36 86-84-38-86-86-86-86 38-86 86z"
        />
      </SvgIcon>
    );
  })
);
