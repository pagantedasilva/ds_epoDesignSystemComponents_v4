import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SelectAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 640v-256h256v256h-256zM298 298v428h428v-428h-428zM640 810v86h86v-86h-86zM640 128v86h86v-86h-86zM810 298v86h86v-86h-86zM810 640v86h86v-86h-86zM810 128v86h86c0-46-40-86-86-86zM810 470v84h86v-84h-86zM470 128v86h84v-86h-84zM384 896v-86h-86v86h86zM128 298v86h86v-86h-86zM214 128c-46 0-86 40-86 86h86v-86zM810 896c46 0 86-40 86-86h-86v86zM554 896v-86h-84v86h84zM128 640v86h86v-86h-86zM298 128v86h86v-86h-86zM128 470v84h86v-84h-86zM128 810c0 46 40 86 86 86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const SelectAll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SelectAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 640v-256h256v256h-256zM298 298v428h428v-428h-428zM640 810v86h86v-86h-86zM640 128v86h86v-86h-86zM810 298v86h86v-86h-86zM810 640v86h86v-86h-86zM810 128v86h86c0-46-40-86-86-86zM810 470v84h86v-84h-86zM470 128v86h84v-86h-84zM384 896v-86h-86v86h86zM128 298v86h86v-86h-86zM214 128c-46 0-86 40-86 86h86v-86zM810 896c46 0 86-40 86-86h-86v86zM554 896v-86h-84v86h84zM128 640v86h86v-86h-86zM298 128v86h86v-86h-86zM128 470v84h86v-84h-86zM128 810c0 46 40 86 86 86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
