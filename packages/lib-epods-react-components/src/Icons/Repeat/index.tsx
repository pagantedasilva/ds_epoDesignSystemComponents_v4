import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Repeat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298v172h84v-256h-512v-128l-170 170 170 170v-128h428zM298 726v-172h-84v256h512v128l170-170-170-170v128h-428z"
        />
      </SvgIcon>
    );
  })
);

export const Repeat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Repeat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298v172h84v-256h-512v-128l-170 170 170 170v-128h428zM298 726v-172h-84v256h512v128l170-170-170-170v128h-428z"
        />
      </SvgIcon>
    );
  })
);
