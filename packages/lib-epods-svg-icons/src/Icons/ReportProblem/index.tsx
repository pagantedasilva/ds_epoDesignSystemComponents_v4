import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReportProblem'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 426v172h-84v-172h84zM554 256v86h-84v-86h84zM42 128l470 810 470-810h-940z"
        />
      </SvgIcon>
    );
  })
);

export const ReportProblem = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReportProblem'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 426v172h-84v-172h84zM554 256v86h-84v-86h84zM42 128l470 810 470-810h-940z"
        />
      </SvgIcon>
    );
  })
);
