import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlaylistPlay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 470l212-128-212-128v256zM86 384v86h554v-86h-554zM810 810v-84h-724v84h724zM810 640v-86h-724v86h724z"
        />
      </SvgIcon>
    );
  })
);

export const PlaylistPlay = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlaylistPlay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 470l212-128-212-128v256zM86 384v86h554v-86h-554zM810 810v-84h-724v84h724zM810 640v-86h-724v86h724z"
        />
      </SvgIcon>
    );
  })
);
