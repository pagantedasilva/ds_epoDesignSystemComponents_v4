import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PresentToAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 512h-84l170 170 170-170h-84v-170h-172v170zM896 212v600h-768v-600h768zM896 896c48 0 86-38 86-86v-596c0-48-38-86-86-86h-768c-48 0-86 38-86 86v596c0 48 38 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const PresentToAll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PresentToAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 512h-84l170 170 170-170h-84v-170h-172v170zM896 212v600h-768v-600h768zM896 896c48 0 86-38 86-86v-596c0-48-38-86-86-86h-768c-48 0-86 38-86 86v596c0 48 38 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
