import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Report'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 470v256h-84v-256h84zM512 286c30 0 56 26 56 56s-26 54-56 54-56-24-56-54 26-56 56-56zM672 896l224-224v-320l-224-224h-320l-224 224v320l224 224h320z"
        />
      </SvgIcon>
    );
  })
);

export const Report = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Report'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 470v256h-84v-256h84zM512 286c30 0 56 26 56 56s-26 54-56 54-56-24-56-54 26-56 56-56zM672 896l224-224v-320l-224-224h-320l-224 224v320l224 224h320z"
        />
      </SvgIcon>
    );
  })
);
