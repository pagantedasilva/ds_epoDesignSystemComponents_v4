import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Folder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 854l86-86h342c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256z"
        />
      </SvgIcon>
    );
  })
);

export const Folder = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Folder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 854l86-86h342c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256z"
        />
      </SvgIcon>
    );
  })
);
