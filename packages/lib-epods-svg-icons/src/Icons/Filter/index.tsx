import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Filter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 298v598h-598v-598h598zM896 982c46 0 86-40 86-86v-598c0-46-40-84-86-84h-598c-46 0-84 38-84 84v598c0 46 38 86 84 86h598zM128 810v-682h682v-86h-682c-46 0-86 40-86 86v682h86zM680 584l152-200h-470l118 150 84-100z"
        />
      </SvgIcon>
    );
  })
);

export const Filter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Filter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 298v598h-598v-598h598zM896 982c46 0 86-40 86-86v-598c0-46-40-84-86-84h-598c-46 0-84 38-84 84v598c0 46 38 86 84 86h598zM128 810v-682h682v-86h-682c-46 0-86 40-86 86v682h86zM680 584l152-200h-470l118 150 84-100z"
        />
      </SvgIcon>
    );
  })
);
