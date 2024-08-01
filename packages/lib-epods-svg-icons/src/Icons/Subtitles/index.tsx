import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subtitles'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 426v86h-428v-86h428zM854 256v86h-172v-86h172zM598 256v86h-428v-86h428zM170 512v-86h172v86h-172zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);

export const Subtitles = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subtitles'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 426v86h-428v-86h428zM854 256v86h-172v-86h172zM598 256v86h-428v-86h428zM170 512v-86h172v86h-172zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);
