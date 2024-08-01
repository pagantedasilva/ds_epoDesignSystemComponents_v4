import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationCity'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 384v86h-84v-86h84zM810 214v84h-84v-84h84zM554 726v84h-84v-84h84zM554 554v86h-84v-86h84zM554 384v86h-84v-86h84zM554 214v84h-84v-84h84zM298 554v86h-84v-86h84zM298 384v86h-84v-86h84zM298 214v84h-84v-84h84zM640 554h256v-426h-768v598h256v84l128 128 128-128v-256z"
        />
      </SvgIcon>
    );
  })
);

export const LocationCity = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationCity'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 384v86h-84v-86h84zM810 214v84h-84v-84h84zM554 726v84h-84v-84h84zM554 554v86h-84v-86h84zM554 384v86h-84v-86h84zM554 214v84h-84v-84h84zM298 554v86h-84v-86h84zM298 384v86h-84v-86h84zM298 214v84h-84v-84h84zM640 554h256v-426h-768v598h256v84l128 128 128-128v-256z"
        />
      </SvgIcon>
    );
  })
);
