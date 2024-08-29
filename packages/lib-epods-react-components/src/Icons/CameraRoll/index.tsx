import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraRoll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 640v86h-86v-86h86zM854 256v86h-86v-86h86zM682 640v86h-84v-86h84zM682 256v86h-84v-86h84zM512 640v86h-86v-86h86zM512 256v86h-86v-86h86zM598 810h340v-640h-340c0-46-40-84-86-84h-342c-46 0-84 38-84 84v640c0 46 38 86 84 86h44v42c0 24 18 44 42 44h170c24 0 44-20 44-44v-42h42c46 0 86-40 86-86z"
        />
      </SvgIcon>
    );
  })
);

export const CameraRoll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraRoll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 640v86h-86v-86h86zM854 256v86h-86v-86h86zM682 640v86h-84v-86h84zM682 256v86h-84v-86h84zM512 640v86h-86v-86h86zM512 256v86h-86v-86h86zM598 810h340v-640h-340c0-46-40-84-86-84h-342c-46 0-84 38-84 84v640c0 46 38 86 84 86h44v42c0 24 18 44 42 44h170c24 0 44-20 44-44v-42h42c46 0 86-40 86-86z"
        />
      </SvgIcon>
    );
  })
);
