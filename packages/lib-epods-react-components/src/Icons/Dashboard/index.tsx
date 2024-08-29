import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dashboard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 896h342v-256h-342v256zM554 128v426h342v-426h-342zM128 128v256h342v-256h-342zM128 470v426h342v-426h-342z"
        />
      </SvgIcon>
    );
  })
);

export const Dashboard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dashboard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 896h342v-256h-342v256zM554 128v426h342v-426h-342zM128 128v256h342v-256h-342zM128 470v426h342v-426h-342z"
        />
      </SvgIcon>
    );
  })
);
