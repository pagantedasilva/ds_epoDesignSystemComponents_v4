import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterIPlus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 640v256h-598v-598h598v256h-86v-84h-84v84h-86v86h86v86h84v-86h86zM896 982c46 0 86-40 86-86v-598c0-46-40-84-86-84h-598c-46 0-84 38-84 84v598c0 46 38 86 84 86h598zM470 640h42v42h-42v-42zM598 512c0-48-40-86-86-86h-128v86h128v42h-42c-46 0-86 38-86 86v42c0 48 40 86 86 86h42c46 0 86-38 86-86v-170zM128 810v-682h682v-86h-682c-46 0-86 40-86 86v682h86z"
        />
      </SvgIcon>
    );
  })
);

export const FilterIPlus = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterIPlus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 640v256h-598v-598h598v256h-86v-84h-84v84h-86v86h86v86h84v-86h86zM896 982c46 0 86-40 86-86v-598c0-46-40-84-86-84h-598c-46 0-84 38-84 84v598c0 46 38 86 84 86h598zM470 640h42v42h-42v-42zM598 512c0-48-40-86-86-86h-128v86h128v42h-42c-46 0-86 38-86 86v42c0 48 40 86 86 86h42c46 0 86-38 86-86v-170zM128 810v-682h682v-86h-682c-46 0-86 40-86 86v682h86z"
        />
      </SvgIcon>
    );
  })
);
