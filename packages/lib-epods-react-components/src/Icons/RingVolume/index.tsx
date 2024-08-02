import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RingVolume'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M274 606c0 0-148 148-152 150l60 62 152-152zM554 938v-212h-84v212h84zM902 756c-4-2-152-150-152-150l-60 60 152 152zM1012 312c8-8 12-18 12-30s-4-22-12-30l-106-106c-8-8-18-12-30-12s-22 4-30 12c-34 32-72 60-114 80-14 6-24 22-24 38v132c-62 20-128 30-196 30s-134-10-196-30v-132c0-18-10-34-24-40-42-20-80-46-114-78-8-8-18-12-30-12s-22 4-30 12l-106 106c-8 8-12 18-12 30s4 22 12 30c130 124 306 200 500 200s370-76 500-200z"
        />
      </SvgIcon>
    );
  })
);

export const RingVolume = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RingVolume'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M274 606c0 0-148 148-152 150l60 62 152-152zM554 938v-212h-84v212h84zM902 756c-4-2-152-150-152-150l-60 60 152 152zM1012 312c8-8 12-18 12-30s-4-22-12-30l-106-106c-8-8-18-12-30-12s-22 4-30 12c-34 32-72 60-114 80-14 6-24 22-24 38v132c-62 20-128 30-196 30s-134-10-196-30v-132c0-18-10-34-24-40-42-20-80-46-114-78-8-8-18-12-30-12s-22 4-30 12l-106 106c-8 8-12 18-12 30s4 22 12 30c130 124 306 200 500 200s370-76 500-200z"
        />
      </SvgIcon>
    );
  })
);
