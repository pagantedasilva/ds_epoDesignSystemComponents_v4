import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WifiLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 342v64c0 36-28 64-64 64s-64-28-64-64v-64h128zM982 342c24 0 42-20 42-44v-170c0-24-18-42-42-42h-214c-24 0-42 18-42 42v170c0 24 18 44 42 44v64c0 58 48 106 106 106s108-48 108-106v-64zM874 618c-118 0-212-94-212-212v-122l-150-198-512 682c142 108 320 170 512 170s370-62 512-170l-114-152c-12 2-24 2-36 2z"
        />
      </SvgIcon>
    );
  })
);

export const WifiLock = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WifiLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 342v64c0 36-28 64-64 64s-64-28-64-64v-64h128zM982 342c24 0 42-20 42-44v-170c0-24-18-42-42-42h-214c-24 0-42 18-42 42v170c0 24 18 44 42 44v64c0 58 48 106 106 106s108-48 108-106v-64zM874 618c-118 0-212-94-212-212v-122l-150-198-512 682c142 108 320 170 512 170s370-62 512-170l-114-152c-12 2-24 2-36 2z"
        />
      </SvgIcon>
    );
  })
);
