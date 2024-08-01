import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SyncProblem'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 470v256h84v-256h-84zM896 854l-100-102c62-62 100-146 100-240 0-160-108-292-256-330v88c100 34 170 130 170 242 0 70-28 134-74 180l-96-94v256h256zM470 298v86h84v-86h-84zM128 512c0 160 108 292 256 330v-88c-100-34-170-130-170-242 0-70 28-134 74-180l96 94v-256h-256l100 102c-62 62-100 146-100 240z"
        />
      </SvgIcon>
    );
  })
);

export const SyncProblem = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SyncProblem'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 470v256h84v-256h-84zM896 854l-100-102c62-62 100-146 100-240 0-160-108-292-256-330v88c100 34 170 130 170 242 0 70-28 134-74 180l-96-94v256h256zM470 298v86h84v-86h-84zM128 512c0 160 108 292 256 330v-88c-100-34-170-130-170-242 0-70 28-134 74-180l96 94v-256h-256l100 102c-62 62-100 146-100 240z"
        />
      </SvgIcon>
    );
  })
);
