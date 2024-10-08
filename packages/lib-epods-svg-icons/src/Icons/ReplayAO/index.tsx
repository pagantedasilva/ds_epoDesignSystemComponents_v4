import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const ReplayAO = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReplayAO'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M564 376c0-6.531 12.65-14 20-14 4 0 10 0 14 4l8 10s4 8 4 12v86c0 0-4 8-4 12 0 5.505-16.424 14-22 14-4 0-8-2-12-6l-8-8s-6-8-6-12v-86s6-8 6-12zM648 418c0-12 0-26-4-34l-12-26s-14-12-22-12-18-4-26-4-18 0-26 4-12 8-20 12c-13.488 6.744-18 39.492-18 60v30c0 12 0 26 4 34l14 26s12 12 20 12 18 4 26 4 18 0 26-4 14-8 22-12 8-14 12-26 4-22 4-34v-30zM466 342h-40v140l-42-12v30l76 24h6v-182zM512 810c188 0 342-152 342-340s-154-342-342-342-342 154-342 342h86c0-140 116-256 256-256s256 116 256 256-116 256-256 256v-172l-214 214 214 214v-172z" />
      </SvgIcon>
    );
  })
);
