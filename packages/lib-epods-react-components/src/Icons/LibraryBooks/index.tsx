import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LibraryBooks'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726v84h-426v-84h426zM640 384v86h-256v-86h256zM810 554v86h-426v-86h426zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512zM170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84z"
        />
      </SvgIcon>
    );
  })
);

export const LibraryBooks = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LibraryBooks'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726v84h-426v-84h426zM640 384v86h-256v-86h256zM810 554v86h-426v-86h426zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512zM170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84z"
        />
      </SvgIcon>
    );
  })
);
