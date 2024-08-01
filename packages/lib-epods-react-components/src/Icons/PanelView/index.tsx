import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanelView'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 128v86h86c0-46-40-86-86-86zM810 470v84h86v-84h-86zM640 810v86h86v-86h-86zM810 298v86h86v-86h-86zM470 42v940h84v-940h-84zM810 896c46 0 86-40 86-86h-86v86zM128 810c0 46 40 86 86 86h170v-86h-170v-596h170v-86h-170c-46 0-86 40-86 86v596zM810 640v86h86v-86h-86zM640 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const PanelView = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanelView'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 128v86h86c0-46-40-86-86-86zM810 470v84h86v-84h-86zM640 810v86h86v-86h-86zM810 298v86h86v-86h-86zM470 42v940h84v-940h-84zM810 896c46 0 86-40 86-86h-86v86zM128 810c0 46 40 86 86 86h170v-86h-170v-596h170v-86h-170c-46 0-86 40-86 86v596zM810 640v86h86v-86h-86zM640 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
