import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoSizeSelectSmall'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 896v-86h-84v86h84zM470 896v-86h-86v86h86zM128 554v-84h-86v84h86zM128 896v-86h-86c0 42 44 86 86 86zM810 214v-86h-84v86h84zM810 896v-86h-84v86h84zM640 214v-86h-86v86h86zM128 726v-86h-86v86h86zM128 128c-46 0-86 40-86 86v170h428v-256h-342zM896 896c42 0 86-44 86-86h-86v86zM982 726v-86h-86v86h86zM640 896v-86h-86v86h86zM982 214c0-42-44-86-86-86v86h86zM982 554v-84h-86v84h86zM982 384v-86h-86v86h86z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoSizeSelectSmall = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoSizeSelectSmall'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 896v-86h-84v86h84zM470 896v-86h-86v86h86zM128 554v-84h-86v84h86zM128 896v-86h-86c0 42 44 86 86 86zM810 214v-86h-84v86h84zM810 896v-86h-84v86h84zM640 214v-86h-86v86h86zM128 726v-86h-86v86h86zM128 128c-46 0-86 40-86 86v170h428v-256h-342zM896 896c42 0 86-44 86-86h-86v86zM982 726v-86h-86v86h86zM640 896v-86h-86v86h86zM982 214c0-42-44-86-86-86v86h86zM982 554v-84h-86v84h86zM982 384v-86h-86v86h86z"
        />
      </SvgIcon>
    );
  })
);
