import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 470v-86h-256v170c0 48 38 86 84 86h86v86h-170v84h170c46 0 86-36 86-84v-86c0-48-40-86-86-86h-86v-84h172zM896 298v598h-598v-598h598zM896 982c46 0 86-40 86-86v-598c0-46-40-84-86-84h-598c-46 0-84 38-84 84v598c0 46 38 86 84 86h598zM128 810v-682h682v-86h-682c-46 0-86 40-86 86v682h86z"
        />
      </SvgIcon>
    );
  })
);

export const FilterB = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterB'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 470v-86h-256v170c0 48 38 86 84 86h86v86h-170v84h170c46 0 86-36 86-84v-86c0-48-40-86-86-86h-86v-84h172zM896 298v598h-598v-598h598zM896 982c46 0 86-40 86-86v-598c0-46-40-84-86-84h-598c-46 0-84 38-84 84v598c0 46 38 86 84 86h598zM128 810v-682h682v-86h-682c-46 0-86 40-86 86v682h86z"
        />
      </SvgIcon>
    );
  })
);
