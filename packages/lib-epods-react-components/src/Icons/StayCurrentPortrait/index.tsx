import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StayCurrentPortrait'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v596h-428v-596h428zM726 980c46 0 84-38 84-84v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86z"
        />
      </SvgIcon>
    );
  })
);

export const StayCurrentPortrait = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StayCurrentPortrait'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v596h-428v-596h428zM726 980c46 0 84-38 84-84v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86z"
        />
      </SvgIcon>
    );
  })
);
