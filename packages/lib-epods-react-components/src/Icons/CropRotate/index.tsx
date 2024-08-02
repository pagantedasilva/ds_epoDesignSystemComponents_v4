import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropRotate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 342h512v-86h-86v-86h-86v86h-340c-48 0-86 40-86 86v340h-86v86h86v86h86v-512zM682 426v256h-256v86h256c46 0 86-38 86-86v-256h-86zM514 1024c268 0 488-208 510-470h-64c-16 160-114 296-254 362l-58-56-162 162c10 0 18 2 28 2zM318 108l58 56 162-162c-10 0-18-2-28-2-268 0-488 208-510 470h64c16-160 114-296 254-362z"
        />
      </SvgIcon>
    );
  })
);

export const CropRotate = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropRotate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 342h512v-86h-86v-86h-86v86h-340c-48 0-86 40-86 86v340h-86v86h86v86h86v-512zM682 426v256h-256v86h256c46 0 86-38 86-86v-256h-86zM514 1024c268 0 488-208 510-470h-64c-16 160-114 296-254 362l-58-56-162 162c10 0 18 2 28 2zM318 108l58 56 162-162c-10 0-18-2-28-2-268 0-488 208-510 470h64c16-160 114-296 254-362z"
        />
      </SvgIcon>
    );
  })
);
