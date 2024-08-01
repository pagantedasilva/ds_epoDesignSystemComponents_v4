import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneLocked'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M820 854v20c0 40-34 74-74 74s-72-34-72-74v-20h146zM854 854c24 0 42-20 42-44v-170c0-24-18-42-42-42h-214c-24 0-42 18-42 42v170c0 24 18 44 42 44v20c0 58 48 108 106 108s108-50 108-108v-20zM854 362c24 0 42-18 42-42v-150c0-24-18-42-42-42-400 0-726 326-726 726 0 24 18 42 42 42h150c24 0 42-18 42-42 0-54 8-104 24-152 4-14 2-32-10-44l-94-94c62-122 162-220 282-282l94 94c12 12 30 14 44 10 48-16 98-24 152-24z"
        />
      </SvgIcon>
    );
  })
);

export const PhoneLocked = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneLocked'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M820 854v20c0 40-34 74-74 74s-72-34-72-74v-20h146zM854 854c24 0 42-20 42-44v-170c0-24-18-42-42-42h-214c-24 0-42 18-42 42v170c0 24 18 44 42 44v20c0 58 48 108 106 108s108-50 108-108v-20zM854 362c24 0 42-18 42-42v-150c0-24-18-42-42-42-400 0-726 326-726 726 0 24 18 42 42 42h150c24 0 42-18 42-42 0-54 8-104 24-152 4-14 2-32-10-44l-94-94c62-122 162-220 282-282l94 94c12 12 30 14 44 10 48-16 98-24 152-24z"
        />
      </SvgIcon>
    );
  })
);
