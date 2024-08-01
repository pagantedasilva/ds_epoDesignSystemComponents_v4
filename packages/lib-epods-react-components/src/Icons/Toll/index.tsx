import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Toll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 512c0-112 70-208 170-242v-88c-148 38-256 170-256 330s108 292 256 330v-88c-100-34-170-130-170-242zM640 256c142 0 256 114 256 256s-114 256-256 256-256-114-256-256 114-256 256-256zM640 854c188 0 342-154 342-342s-154-342-342-342-342 154-342 342 154 342 342 342z"
        />
      </SvgIcon>
    );
  })
);

export const Toll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Toll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 512c0-112 70-208 170-242v-88c-148 38-256 170-256 330s108 292 256 330v-88c-100-34-170-130-170-242zM640 256c142 0 256 114 256 256s-114 256-256 256-256-114-256-256 114-256 256-256zM640 854c188 0 342-154 342-342s-154-342-342-342-342 154-342 342 154 342 342 342z"
        />
      </SvgIcon>
    );
  })
);
