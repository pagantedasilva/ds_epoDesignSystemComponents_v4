import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M406 554v64c0 34-30 56-64 56s-64-22-64-56v-64h128zM460 554c26 0 52-24 52-54v-150c0-26-26-52-56-52h-234c-26 0-52 26-52 56v150c0 26 26 50 52 50v64c0 60 60 108 120 108s118-48 118-108v-64zM810 982c46 0 86-40 86-86v-768c0-46-40-86-86-86h-426c-46 0-86 40-86 86v128h86v-86h426v684h-426v-86h-86v128c0 46 40 86 86 86h426z"
        />
      </SvgIcon>
    );
  })
);

export const PhonelinkLock = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M406 554v64c0 34-30 56-64 56s-64-22-64-56v-64h128zM460 554c26 0 52-24 52-54v-150c0-26-26-52-56-52h-234c-26 0-52 26-52 56v150c0 26 26 50 52 50v64c0 60 60 108 120 108s118-48 118-108v-64zM810 982c46 0 86-40 86-86v-768c0-46-40-86-86-86h-426c-46 0-86 40-86 86v128h86v-86h426v684h-426v-86h-86v128c0 46 40 86 86 86h426z"
        />
      </SvgIcon>
    );
  })
);
