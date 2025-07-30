import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const LocalPolice = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPolice'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 981.333l-384-170.667v-256c0-236.8 163.84-458.24 384-512 220.16 53.76 384 275.2 384 512v256l-384 170.667zM618.667 486.827l38.4-165.547-145.067 87.467-145.067-87.467 38.4 165.12-128 110.507 168.96 14.507 65.707 155.733 65.707-155.307 168.96-14.507-128-110.507z"
        />
      </SvgIcon>
    );
  })
);
