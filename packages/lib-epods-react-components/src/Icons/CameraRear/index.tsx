import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraRear'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768c46 0 84 40 84 86s-38 84-84 84-86-38-86-84 38-86 86-86zM726 1024c46 0 84-40 84-86v-596c0-46-38-86-84-86h-300l128-128-128-128v86h-212v84h212v86h-128c-46 0-84 40-84 86v596c0 46 38 86 84 86h428zM598 170h212v-84h-212v84z"
        />
      </SvgIcon>
    );
  })
);

export const CameraRear = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraRear'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768c46 0 84 40 84 86s-38 84-84 84-86-38-86-84 38-86 86-86zM726 1024c46 0 84-40 84-86v-596c0-46-38-86-84-86h-300l128-128-128-128v86h-212v84h212v86h-128c-46 0-84 40-84 86v596c0 46 38 86 84 86h428zM598 170h212v-84h-212v84z"
        />
      </SvgIcon>
    );
  })
);
