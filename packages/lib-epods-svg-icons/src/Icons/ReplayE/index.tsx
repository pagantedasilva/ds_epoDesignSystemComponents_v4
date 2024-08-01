import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReplayE'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M504 444c-3.584-1.434-14-4.805-14-8 0-4-4-6-4-6h-30l10 94h102v-30h-74l-4-38s4 0 4 4 6 2 6 6 4 0 8 0h8c8 0 18-2 22-6s12-8 16-12c8.873-8.873 18-27.257 18-46 0-8 0-18-4-22s-6-14-14-22-12-8-16-12-18-4-26-4-18 0-22 4-12 4-20 8c-11.191 5.596-18 22.554-18 38h34c0-14.809 10.59-20 26-20 4 0 8 0 12 4l10 8s4 8 4 12v26l-4 8-10 10s-8 4-12 4h-8zM512 810c188 0 342-152 342-340s-154-342-342-342-342 154-342 342h86c0-140 116-256 256-256s256 116 256 256-116 256-256 256v-172l-214 214 214 214v-172z"
        />
      </SvgIcon>
    );
  })
);

export const ReplayE = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReplayE'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M504 444c-3.584-1.434-14-4.805-14-8 0-4-4-6-4-6h-30l10 94h102v-30h-74l-4-38s4 0 4 4 6 2 6 6 4 0 8 0h8c8 0 18-2 22-6s12-8 16-12c8.873-8.873 18-27.257 18-46 0-8 0-18-4-22s-6-14-14-22-12-8-16-12-18-4-26-4-18 0-22 4-12 4-20 8c-11.191 5.596-18 22.554-18 38h34c0-14.809 10.59-20 26-20 4 0 8 0 12 4l10 8s4 8 4 12v26l-4 8-10 10s-8 4-12 4h-8zM512 810c188 0 342-152 342-340s-154-342-342-342-342 154-342 342h86c0-140 116-256 256-256s256 116 256 256-116 256-256 256v-172l-214 214 214 214v-172z"
        />
      </SvgIcon>
    );
  })
);
