import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArchiveVariant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-170.667h-768v170.667zM170.667 682.667h682.667v-554.667h-682.667v554.667zM405.333 554.667c-11.782 0-21.333-9.551-21.333-21.333v0-64h256v64c0 11.782-9.551 21.333-21.333 21.333v0h-213.333z"
        />
      </SvgIcon>
    );
  })
);

export const ArchiveVariant = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArchiveVariant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 896h768v-170.667h-768v170.667zM170.667 682.667h682.667v-554.667h-682.667v554.667zM405.333 554.667c-11.782 0-21.333-9.551-21.333-21.333v0-64h256v64c0 11.782-9.551 21.333-21.333 21.333v0h-213.333z"
        />
      </SvgIcon>
    );
  })
);
