import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WarningOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768.427l321.28-555.093h-642.56l321.28 555.093zM512 938.667l-469.333-810.667h938.667l-469.333 810.667zM554.667 341.333h-85.333v-85.333h85.333v85.333zM554.667 597.333h-85.333v-170.667h85.333v170.667z"
        />
      </SvgIcon>
    );
  })
);

export const WarningOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WarningOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768.427l321.28-555.093h-642.56l321.28 555.093zM512 938.667l-469.333-810.667h938.667l-469.333 810.667zM554.667 341.333h-85.333v-85.333h85.333v85.333zM554.667 597.333h-85.333v-170.667h85.333v170.667z"
        />
      </SvgIcon>
    );
  })
);
