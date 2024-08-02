import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TabUnselected'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 128v86h84v-86h-84zM554 128v86h86v-86h-86zM896 470v84h86v-84h-86zM896 128v86h86c0-46-40-86-86-86zM214 810v86h84v-86h-84zM214 128v86h84v-86h-84zM384 810v86h86v-86h-86zM896 298v86h86v-86h-86zM896 896c46 0 86-40 86-86v-170h-428v256h342zM128 128c-46 0-86 40-86 86h86v-86zM42 298v86h86v-86h-86zM384 128v86h86v-86h-86zM42 810c0 46 40 86 86 86v-86h-86zM42 470v84h86v-84h-86zM42 640v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const TabUnselected = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TabUnselected'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 128v86h84v-86h-84zM554 128v86h86v-86h-86zM896 470v84h86v-84h-86zM896 128v86h86c0-46-40-86-86-86zM214 810v86h84v-86h-84zM214 128v86h84v-86h-84zM384 810v86h86v-86h-86zM896 298v86h86v-86h-86zM896 896c46 0 86-40 86-86v-170h-428v256h342zM128 128c-46 0-86 40-86 86h86v-86zM42 298v86h86v-86h-86zM384 128v86h86v-86h-86zM42 810c0 46 40 86 86 86v-86h-86zM42 470v84h86v-84h-86zM42 640v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
