import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderOpen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256v426h-684v-426h684zM854 768c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);

export const FolderOpen = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderOpen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 256v426h-684v-426h684zM854 768c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);
