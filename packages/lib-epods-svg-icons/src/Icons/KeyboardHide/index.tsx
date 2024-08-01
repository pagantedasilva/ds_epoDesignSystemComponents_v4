import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardHide'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 42l-170 172h340zM810 682v86h-84v-86h84zM810 554v86h-84v-86h84zM682 682v86h-84v-86h84zM682 554v86h-84v-86h84zM682 384v86h-340v-86h340zM298 682v86h-84v-86h84zM298 554v86h-84v-86h84zM342 640v-86h84v86h-84zM342 768v-86h84v86h-84zM470 640v-86h84v86h-84zM470 768v-86h84v86h-84zM854 896c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v426c0 46 38 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardHide = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardHide'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 42l-170 172h340zM810 682v86h-84v-86h84zM810 554v86h-84v-86h84zM682 682v86h-84v-86h84zM682 554v86h-84v-86h84zM682 384v86h-340v-86h340zM298 682v86h-84v-86h84zM298 554v86h-84v-86h84zM342 640v-86h84v86h-84zM342 768v-86h84v86h-84zM470 640v-86h84v86h-84zM470 768v-86h84v86h-84zM854 896c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v426c0 46 38 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);
