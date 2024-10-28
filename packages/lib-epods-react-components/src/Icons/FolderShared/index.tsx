import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderShared'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v44c0 56-114 84-170 84s-170-28-170-84v-44h340zM640 640c-46 0-86-40-86-86s40-84 86-84 86 38 86 84-40 86-86 86zM854 768c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);

export const FolderShared = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderShared'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v44c0 56-114 84-170 84s-170-28-170-84v-44h340zM640 640c-46 0-86-40-86-86s40-84 86-84 86 38 86 84-40 86-86 86zM854 768c46 0 84-40 84-86v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);
