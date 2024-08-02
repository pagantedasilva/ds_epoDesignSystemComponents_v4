import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StayCurrentLandscape'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726h-596v-428h596v428zM44 726c0 46 38 84 84 84h768c46 0 86-38 86-84v-428c0-46-40-84-86-84h-768c-46 0-86 38-86 84z"
        />
      </SvgIcon>
    );
  })
);

export const StayCurrentLandscape = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StayCurrentLandscape'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726h-596v-428h596v428zM44 726c0 46 38 84 84 84h768c46 0 86-38 86-84v-428c0-46-40-84-86-84h-768c-46 0-86 38-86 84z"
        />
      </SvgIcon>
    );
  })
);
