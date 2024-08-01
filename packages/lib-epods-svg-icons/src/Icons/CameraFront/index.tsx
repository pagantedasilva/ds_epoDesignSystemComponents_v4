import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraFront'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 938v-448c0 72 142 108 214 108s214-36 214-108v448h-428zM726 1024c46 0 84-40 84-86v-596c0-46-38-86-84-86h-300l128-128-128-128v86h-212v84h212v86h-128c-46 0-84 40-84 86v596c0 46 38 86 84 86h428zM512 682c-46 0-84 40-84 86s38 86 84 86 86-40 86-86-40-86-86-86zM598 170h212v-84h-212v84z"
        />
      </SvgIcon>
    );
  })
);

export const CameraFront = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CameraFront'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 938v-448c0 72 142 108 214 108s214-36 214-108v448h-428zM726 1024c46 0 84-40 84-86v-596c0-46-38-86-84-86h-300l128-128-128-128v86h-212v84h212v86h-128c-46 0-84 40-84 86v596c0 46 38 86 84 86h428zM512 682c-46 0-84 40-84 86s38 86 84 86 86-40 86-86-40-86-86-86zM598 170h212v-84h-212v84z"
        />
      </SvgIcon>
    );
  })
);
