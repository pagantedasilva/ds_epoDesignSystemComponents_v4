import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FaultMode'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M597.333 896l-85.333 85.333h-341.333c-47.128 0-85.333-38.205-85.333-85.333v0-512c0-47.128 38.205-85.333 85.333-85.333v0h298.667v-128l170.667 170.667-170.667 170.667v-128h-298.667v512h426.667zM896 597.333v-469.333c0-47.128-38.205-85.333-85.333-85.333v0h-469.333c-47.128 0-85.333 38.205-85.333 85.333v0 85.333h85.333v-85.333h469.333v384h-213.333v213.333h-256v-256h-85.333v256c0 47.128 38.205 85.333 85.333 85.333v0h341.333l213.333-213.333z" />
      </SvgIcon>
    );
  })
);

export const FaultMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FaultMode'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M597.333 896l-85.333 85.333h-341.333c-47.128 0-85.333-38.205-85.333-85.333v0-512c0-47.128 38.205-85.333 85.333-85.333v0h298.667v-128l170.667 170.667-170.667 170.667v-128h-298.667v512h426.667zM896 597.333v-469.333c0-47.128-38.205-85.333-85.333-85.333v0h-469.333c-47.128 0-85.333 38.205-85.333 85.333v0 85.333h85.333v-85.333h469.333v384h-213.333v213.333h-256v-256h-85.333v256c0 47.128 38.205 85.333 85.333 85.333v0h341.333l213.333-213.333z" />
      </SvgIcon>
    );
  })
);
