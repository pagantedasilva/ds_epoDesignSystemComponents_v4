import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderSpecial'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M766 298l-34 142 110 96-144 12-58 134-58-134-144-12 110-96-34-142 126 74zM854 768c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);

export const FolderSpecial = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderSpecial'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M766 298l-34 142 110 96-144 12-58 134-58-134-144-12 110-96-34-142 126 74zM854 768c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);
