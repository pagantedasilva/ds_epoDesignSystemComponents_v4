import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SupervisorAccount'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 470c28 0 64-4 102-12-88-48-102-112-102-148v-96h-298v106c0 100 198 150 298 150zM704 426c78 0 234-38 234-116v-96h-468v96c0 78 156 116 234 116zM384 554c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128zM704 512c-58 0-106 48-106 106s48 108 106 108 106-50 106-108-48-106-106-106z"
        />
      </SvgIcon>
    );
  })
);

export const SupervisorAccount = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SupervisorAccount'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 470c28 0 64-4 102-12-88-48-102-112-102-148v-96h-298v106c0 100 198 150 298 150zM704 426c78 0 234-38 234-116v-96h-468v96c0 78 156 116 234 116zM384 554c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128zM704 512c-58 0-106 48-106 106s48 108 106 108 106-50 106-108-48-106-106-106z"
        />
      </SvgIcon>
    );
  })
);
