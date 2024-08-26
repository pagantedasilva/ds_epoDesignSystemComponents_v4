import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberManualRecord'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 512c0 188 154 342 342 342s342-154 342-342-154-342-342-342-342 154-342 342z"
        />
      </SvgIcon>
    );
  })
);

export const FiberManualRecord = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberManualRecord'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 512c0 188 154 342 342 342s342-154 342-342-154-342-342-342-342 154-342 342z"
        />
      </SvgIcon>
    );
  })
);
