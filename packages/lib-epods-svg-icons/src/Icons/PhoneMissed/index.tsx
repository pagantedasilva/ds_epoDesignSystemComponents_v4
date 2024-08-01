import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneMissed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M1012 312c8-8 12-18 12-30s-4-22-12-30l-106-106c-8-8-18-12-30-12s-22 4-30 12c-34 32-72 60-114 80-14 6-24 22-24 38v132c-62 20-128 30-196 30s-134-10-196-30v-132c0-18-10-34-24-40-42-20-80-46-114-78-8-8-18-12-30-12s-22 4-30 12l-106 106c-8 8-12 18-12 30s4 22 12 30c130 124 306 200 500 200s370-76 500-200zM278 790v-150h-64v256h256v-64h-150l192-192 256 256 42-42-298-300z"
        />
      </SvgIcon>
    );
  })
);

export const PhoneMissed = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneMissed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M1012 312c8-8 12-18 12-30s-4-22-12-30l-106-106c-8-8-18-12-30-12s-22 4-30 12c-34 32-72 60-114 80-14 6-24 22-24 38v132c-62 20-128 30-196 30s-134-10-196-30v-132c0-18-10-34-24-40-42-20-80-46-114-78-8-8-18-12-30-12s-22 4-30 12l-106 106c-8 8-12 18-12 30s4 22 12 30c130 124 306 200 500 200s370-76 500-200zM278 790v-150h-64v256h256v-64h-150l192-192 256 256 42-42-298-300z"
        />
      </SvgIcon>
    );
  })
);
