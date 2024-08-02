import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tune'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640v256h86v-86h170v-84h-170v-86h-86zM896 470h-426v84h426v-84zM298 640h86v-256h-86v86h-170v84h170v86zM554 128h-84v256h84v-86h342v-84h-342v-86zM128 810h426v-84h-426v84zM128 298h256v-84h-256v84z"
        />
      </SvgIcon>
    );
  })
);

export const Tune = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tune'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640v256h86v-86h170v-84h-170v-86h-86zM896 470h-426v84h426v-84zM298 640h86v-256h-86v86h-170v84h170v86zM554 128h-84v256h84v-86h342v-84h-342v-86zM128 810h426v-84h-426v84zM128 298h256v-84h-256v84z"
        />
      </SvgIcon>
    );
  })
);
