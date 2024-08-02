import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SyncDisabled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 854l-102-102c62-62 102-146 102-240 0-66-20-128-52-180l-64 62c18 36 30 76 30 118 0 70-30 134-76 180l-94-94v256h256zM122 794l54 54 670-672-54-54-100 100c-30-18-62-32-96-40v88c12 4 24 10 34 16l-344 344c-18-36-30-76-30-118 0-70 30-134 76-180l94 94v-256h-256l102 102c-62 62-102 146-102 240 0 66 20 128 52 180zM426 754c-12-4-22-10-32-16l-62 64c30 18 60 32 94 40v-88z"
        />
      </SvgIcon>
    );
  })
);

export const SyncDisabled = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SyncDisabled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 854l-102-102c62-62 102-146 102-240 0-66-20-128-52-180l-64 62c18 36 30 76 30 118 0 70-30 134-76 180l-94-94v256h256zM122 794l54 54 670-672-54-54-100 100c-30-18-62-32-96-40v88c12 4 24 10 34 16l-344 344c-18-36-30-76-30-118 0-70 30-134 76-180l94 94v-256h-256l102 102c-62 62-102 146-102 240 0 66 20 128 52 180zM426 754c-12-4-22-10-32-16l-62 64c30 18 60 32 94 40v-88z"
        />
      </SvgIcon>
    );
  })
);
