import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberNew'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M874 426v214h-52v-192h-48v150h-54v-150h-48v192h-54v-214c0-24 20-42 44-42h170c24 0 42 18 42 42zM576 586v54h-170v-256h170v54h-106v46h106v54h-106v48h106zM362 384v256h-52v-150l-108 150h-52v-256h52v150l110-150h50zM854 854c48 0 84-38 84-86v-512c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);

export const FiberNew = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberNew'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M874 426v214h-52v-192h-48v150h-54v-150h-48v192h-54v-214c0-24 20-42 44-42h170c24 0 42 18 42 42zM576 586v54h-170v-256h170v54h-106v46h106v54h-106v48h106zM362 384v256h-52v-150l-108 150h-52v-256h52v150l110-150h50zM854 854c48 0 84-38 84-86v-512c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);
