import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OfficeBuilding'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M213.333 896v-768h256v149.333h85.333v-149.333h256v768h-597.333zM298.667 810.667h85.333v-85.333h-85.333v85.333zM469.333 810.667h85.333v-85.333h-85.333v85.333zM640 810.667h85.333v-85.333h-85.333v85.333zM298.667 640h85.333v-85.333h-85.333v85.333zM469.333 640h85.333v-85.333h-85.333v85.333zM640 640h85.333v-85.333h-85.333v85.333zM298.667 469.333h85.333v-85.333h-85.333v85.333zM469.333 469.333h85.333v-85.333h-85.333v85.333zM640 469.333h85.333v-85.333h-85.333v85.333zM298.667 298.667h85.333v-85.333h-85.333v85.333zM640 298.667h85.333v-85.333h-85.333v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const OfficeBuilding = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OfficeBuilding'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M213.333 896v-768h256v149.333h85.333v-149.333h256v768h-597.333zM298.667 810.667h85.333v-85.333h-85.333v85.333zM469.333 810.667h85.333v-85.333h-85.333v85.333zM640 810.667h85.333v-85.333h-85.333v85.333zM298.667 640h85.333v-85.333h-85.333v85.333zM469.333 640h85.333v-85.333h-85.333v85.333zM640 640h85.333v-85.333h-85.333v85.333zM298.667 469.333h85.333v-85.333h-85.333v85.333zM469.333 469.333h85.333v-85.333h-85.333v85.333zM640 469.333h85.333v-85.333h-85.333v85.333zM298.667 298.667h85.333v-85.333h-85.333v85.333zM640 298.667h85.333v-85.333h-85.333v85.333z"
        />
      </SvgIcon>
    );
  })
);
