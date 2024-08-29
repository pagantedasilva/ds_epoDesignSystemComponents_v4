import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkRing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 170v684h-428v-684h428zM598 982c46 0 84-40 84-86v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86h428zM768 606c52-56 52-132 0-184l-42 44c22 30 22 68 0 98zM858 696c106-102 106-266 0-364l-44 44c76 82 76 200 0 276z"
        />
      </SvgIcon>
    );
  })
);

export const PhonelinkRing = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhonelinkRing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 170v684h-428v-684h428zM598 982c46 0 84-40 84-86v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86h428zM768 606c52-56 52-132 0-184l-42 44c22 30 22 68 0 98zM858 696c106-102 106-266 0-364l-44 44c76 82 76 200 0 276z"
        />
      </SvgIcon>
    );
  })
);
