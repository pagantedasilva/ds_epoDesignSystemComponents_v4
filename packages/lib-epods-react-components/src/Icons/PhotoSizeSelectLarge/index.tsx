import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoSizeSelectLarge'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 214h426l-136 182-106-138-78 92zM42 554h598v-426h-512c-46 0-86 40-86 86v340zM214 896h84v-86h-84v86zM384 896h86v-86h-86v86zM128 896v-86h-86c0 42 44 86 86 86zM726 214h84v-86h-84v86zM726 896h84v-86h-84v86zM42 726h86v-86h-86v86zM896 896c42 0 86-44 86-86h-86v86zM896 726h86v-86h-86v86zM554 896h86v-86h-86v86zM982 214c0-42-44-86-86-86v86h86zM896 554h86v-84h-86v84zM896 384h86v-86h-86v86z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoSizeSelectLarge = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoSizeSelectLarge'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 214h426l-136 182-106-138-78 92zM42 554h598v-426h-512c-46 0-86 40-86 86v340zM214 896h84v-86h-84v86zM384 896h86v-86h-86v86zM128 896v-86h-86c0 42 44 86 86 86zM726 214h84v-86h-84v86zM726 896h84v-86h-84v86zM42 726h86v-86h-86v86zM896 896c42 0 86-44 86-86h-86v86zM896 726h86v-86h-86v86zM554 896h86v-86h-86v86zM982 214c0-42-44-86-86-86v86h86zM896 554h86v-84h-86v84zM896 384h86v-86h-86v86z"
        />
      </SvgIcon>
    );
  })
);
