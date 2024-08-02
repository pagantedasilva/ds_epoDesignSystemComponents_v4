import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Replay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 810c188 0 342-152 342-340s-154-342-342-342-342 154-342 342h86c0-142 114-256 256-256s256 114 256 256-114 256-256 256v-172l-214 214 214 214v-172z"
        />
      </SvgIcon>
    );
  })
);

export const Replay = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Replay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 810c188 0 342-152 342-340s-154-342-342-342-342 154-342 342h86c0-142 114-256 256-256s256 114 256 256-114 256-256 256v-172l-214 214 214 214v-172z"
        />
      </SvgIcon>
    );
  })
);
