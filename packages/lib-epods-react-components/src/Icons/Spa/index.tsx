import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Spa'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M660 614c-54-30-104-68-148-114-44 46-94 84-148 114 10 118 58 232 150 324 90-90 138-204 146-324zM86 598c190.34 0 343.492-108.446 426-234 82.593 125.685 235.712 234 426 234 0-226-142-418-342-490-28-10-54-16-84-22-30 4-58 12-84 22-200 72-342 264-342 490z"
        />
      </SvgIcon>
    );
  })
);

export const Spa = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Spa'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M660 614c-54-30-104-68-148-114-44 46-94 84-148 114 10 118 58 232 150 324 90-90 138-204 146-324zM86 598c190.34 0 343.492-108.446 426-234 82.593 125.685 235.712 234 426 234 0-226-142-418-342-490-28-10-54-16-84-22-30 4-58 12-84 22-200 72-342 264-342 490z"
        />
      </SvgIcon>
    );
  })
);
