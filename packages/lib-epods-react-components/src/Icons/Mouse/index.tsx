import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Mouse'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 978v-338h-300c0 174 132 318 300 338zM170 384v170h684v-170c0-188-154-342-342-342s-342 154-342 342zM554 978c168-20 300-164 300-338h-300v338z"
        />
      </SvgIcon>
    );
  })
);

export const Mouse = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Mouse'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 978v-338h-300c0 174 132 318 300 338zM170 384v170h684v-170c0-188-154-342-342-342s-342 154-342 342zM554 978c168-20 300-164 300-338h-300v338z"
        />
      </SvgIcon>
    );
  })
);
