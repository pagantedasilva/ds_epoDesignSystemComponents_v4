import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tablet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256v512h-596v-512h596zM896 854c46 0 86-40 86-86l-2-512c0-46-38-86-84-86h-768c-46 0-86 40-86 86v512c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const Tablet = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tablet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256v512h-596v-512h596zM896 854c46 0 86-40 86-86l-2-512c0-46-38-86-84-86h-768c-46 0-86 40-86 86v512c0 46 40 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
