import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SystemUpdateAlt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 874c46 0 86-38 86-84v-598c0-46-40-86-86-86h-768c-46 0-86 40-86 86v598c0 46 40 84 86 84h256v-84h-256v-598h768v598h-256v84h256zM512 320l-170 170h128v384h84v-384h128z"
        />
      </SvgIcon>
    );
  })
);

export const SystemUpdateAlt = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SystemUpdateAlt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 874c46 0 86-38 86-84v-598c0-46-40-86-86-86h-768c-46 0-86 40-86 86v598c0 46 40 84 86 84h256v-84h-256v-598h768v598h-256v84h256zM512 320l-170 170h128v384h84v-384h128z"
        />
      </SvgIcon>
    );
  })
);
