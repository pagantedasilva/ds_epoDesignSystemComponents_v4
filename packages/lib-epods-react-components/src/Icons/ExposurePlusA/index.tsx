import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposurePlusA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256h-86v454l-128-44v72l200 72h14v-554zM426 726v-172h172v-84h-172v-172h-84v172h-172v84h172v172h84z"
        />
      </SvgIcon>
    );
  })
);

export const ExposurePlusA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposurePlusA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256h-86v454l-128-44v72l200 72h14v-554zM426 726v-172h172v-84h-172v-172h-84v172h-172v84h172v172h84z"
        />
      </SvgIcon>
    );
  })
);
