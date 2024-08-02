import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LineStyle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 854h768v-172h-768v172zM554 512v86h342v-86h-342zM128 512v86h342v-86h-342zM810 170v86h86v-86h-86zM640 170v86h86v-86h-86zM470 170v86h84v-86h-84zM298 170v86h86v-86h-86zM128 170v86h86v-86h-86zM682 342v84h214v-84h-214zM406 342v84h212v-84h-212zM128 342v84h214v-84h-214z"
        />
      </SvgIcon>
    );
  })
);

export const LineStyle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LineStyle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 854h768v-172h-768v172zM554 512v86h342v-86h-342zM128 512v86h342v-86h-342zM810 170v86h86v-86h-86zM640 170v86h86v-86h-86zM470 170v86h84v-86h-84zM298 170v86h86v-86h-86zM128 170v86h86v-86h-86zM682 342v84h214v-84h-214zM406 342v84h212v-84h-212zM128 342v84h214v-84h-214z"
        />
      </SvgIcon>
    );
  })
);
