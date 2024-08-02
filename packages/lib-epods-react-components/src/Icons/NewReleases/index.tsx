import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewReleases'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 470v256h-84v-256h84zM554 298v86h-84v-86h84zM982 512l-104-118 14-158-154-34-80-136-146 62-146-62-80 134-154 36 14 158-104 118 104 120-14 156 154 34 80 136 146-62 146 62 80-136 154-34-14-158z"
        />
      </SvgIcon>
    );
  })
);

export const NewReleases = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewReleases'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 470v256h-84v-256h84zM554 298v86h-84v-86h84zM982 512l-104-118 14-158-154-34-80-136-146 62-146-62-80 134-154 36 14 158-104 118 104 120-14 156 154 34 80 136 146-62 146 62 80-136 154-34-14-158z"
        />
      </SvgIcon>
    );
  })
);
