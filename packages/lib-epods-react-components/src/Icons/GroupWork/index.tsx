import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GroupWork'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 278c58 0 108 48 108 106s-50 106-108 106-106-48-106-106 48-106 106-106zM406 682c0-58 48-106 106-106s106 48 106 106-48 108-106 108-106-50-106-108zM342 278c58 0 106 48 106 106s-48 106-106 106-108-48-108-106 50-106 108-106zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const GroupWork = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GroupWork'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 278c58 0 108 48 108 106s-50 106-108 106-106-48-106-106 48-106 106-106zM406 682c0-58 48-106 106-106s106 48 106 106-48 108-106 108-106-50-106-108zM342 278c58 0 106 48 106 106s-48 106-106 106-108-48-108-106 50-106 108-106zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
