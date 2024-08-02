import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VideogameAsset'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 512c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM662 384c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM470 470v84h-128v128h-86v-128h-128v-84h128v-128h86v128h128zM896 768c46 0 86-40 86-86v-340c0-46-40-86-86-86h-768c-46 0-86 40-86 86v340c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const VideogameAsset = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VideogameAsset'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 512c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM662 384c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM470 470v84h-128v128h-86v-128h-128v-84h128v-128h86v128h128zM896 768c46 0 86-40 86-86v-340c0-46-40-86-86-86h-768c-46 0-86 40-86 86v340c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
