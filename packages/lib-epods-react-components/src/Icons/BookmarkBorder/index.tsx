import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BookmarkBorder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 256v554h-428v-554l214 94zM726 896c46 0 84-40 84-86v-682l-298 128-298-128v682c0 46 38 86 84 86h428z"
        />
      </SvgIcon>
    );
  })
);

export const BookmarkBorder = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BookmarkBorder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 256v554h-428v-554l214 94zM726 896c46 0 84-40 84-86v-682l-298 128-298-128v682c0 46 38 86 84 86h428z"
        />
      </SvgIcon>
    );
  })
);
