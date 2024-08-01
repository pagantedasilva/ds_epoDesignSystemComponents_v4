import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AssignmentLate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 810c24 0 42 20 42 44s-18 42-42 42-42-18-42-42 18-44 42-44zM554 426v256h-84v-256h84zM554 256v86h-84v-86h84zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h178c18 50 64 86 120 86s102-36 120-86h178z"
        />
      </SvgIcon>
    );
  })
);

export const AssignmentLate = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AssignmentLate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 810c24 0 42 20 42 44s-18 42-42 42-42-18-42-42 18-44 42-44zM554 426v256h-84v-256h84zM554 256v86h-84v-86h84zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h178c18 50 64 86 120 86s102-36 120-86h178z"
        />
      </SvgIcon>
    );
  })
);
