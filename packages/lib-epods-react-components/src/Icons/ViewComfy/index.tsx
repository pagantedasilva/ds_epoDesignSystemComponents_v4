import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewComfy'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 810h170v-170h-170v170zM768 214v170h170v-170h-170zM554 214v170h172v-170h-172zM342 214v170h170v-170h-170zM128 214v170h170v-170h-170zM768 426v172h170v-172h-170zM554 810h172v-170h-172v170zM342 640v170h170v-170h-170zM554 426v172h172v-172h-172zM342 426v172h170v-172h-170zM128 426v172h170v-172h-170zM128 640v170h170v-170h-170z"
        />
      </SvgIcon>
    );
  })
);

export const ViewComfy = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewComfy'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 810h170v-170h-170v170zM768 214v170h170v-170h-170zM554 214v170h172v-170h-172zM342 214v170h170v-170h-170zM128 214v170h170v-170h-170zM768 426v172h170v-172h-170zM554 810h172v-170h-172v170zM342 640v170h170v-170h-170zM554 426v172h172v-172h-172zM342 426v172h170v-172h-170zM128 426v172h170v-172h-170zM128 640v170h170v-170h-170z"
        />
      </SvgIcon>
    );
  })
);
