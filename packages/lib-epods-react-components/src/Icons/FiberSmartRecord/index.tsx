import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberSmartRecord'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 842c148-38 256-170 256-330s-108-292-256-330v88c100 34 170 130 170 242s-70 208-170 242v88zM42 512c0 188 154 342 342 342s342-154 342-342-154-342-342-342-342 154-342 342z"
        />
      </SvgIcon>
    );
  })
);

export const FiberSmartRecord = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FiberSmartRecord'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 842c148-38 256-170 256-330s-108-292-256-330v88c100 34 170 130 170 242s-70 208-170 242v88zM42 512c0 188 154 342 342 342s342-154 342-342-154-342-342-342-342 154-342 342z"
        />
      </SvgIcon>
    );
  })
);
