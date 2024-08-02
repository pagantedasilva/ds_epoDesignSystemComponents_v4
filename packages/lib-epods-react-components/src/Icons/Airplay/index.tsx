import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Airplay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 896c46 0 86-40 86-86v-512c0-46-40-84-86-84h-170v84h170v512h-768v-512h170v-84h-170c-46 0-86 38-86 84v512c0 46 40 86 86 86h768zM256 86l256 256 256-256h-512z"
        />
      </SvgIcon>
    );
  })
);

export const Airplay = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Airplay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 896c46 0 86-40 86-86v-512c0-46-40-84-86-84h-170v84h170v512h-768v-512h170v-84h-170c-46 0-86 38-86 84v512c0 46 40 86 86 86h768zM256 86l256 256 256-256h-512z"
        />
      </SvgIcon>
    );
  })
);
