import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cake'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 640c70 0 128-58 128-128v-66c0-46-38-84-84-84-22 0-42 8-58 24l-92 92-92-92c-32-32-86-32-118 0l-90 92-92-92c-16-16-36-24-58-24-46 0-84 38-84 84v66c0 70 58 128 128 128h214v86h84v-86h214zM708 342c28-28 64-44 104-44 32 0 60 10 84 26v-196c0-24-18-42-42-42h-684c-24 0-42 18-42 42v196c24-16 52-26 84-26 40 0 76 16 104 44l46 46 46-46c56-56 152-56 208 0l46 46zM512 768c-46 0-86 40-86 86 0 16 6 32 14 44l72 126 72-126c8-12 14-28 14-44 0-46-38-86-86-86z"
        />
      </SvgIcon>
    );
  })
);

export const Cake = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cake'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 640c70 0 128-58 128-128v-66c0-46-38-84-84-84-22 0-42 8-58 24l-92 92-92-92c-32-32-86-32-118 0l-90 92-92-92c-16-16-36-24-58-24-46 0-84 38-84 84v66c0 70 58 128 128 128h214v86h84v-86h214zM708 342c28-28 64-44 104-44 32 0 60 10 84 26v-196c0-24-18-42-42-42h-684c-24 0-42 18-42 42v196c24-16 52-26 84-26 40 0 76 16 104 44l46 46 46-46c56-56 152-56 208 0l46 46zM512 768c-46 0-86 40-86 86 0 16 6 32 14 44l72 126 72-126c8-12 14-28 14-44 0-46-38-86-86-86z"
        />
      </SvgIcon>
    );
  })
);
