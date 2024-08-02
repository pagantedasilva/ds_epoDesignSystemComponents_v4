import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896h172v-512h-172v512zM640 896c46 0 86-40 86-86v-426c0-24-10-44-26-60l-280-282-46 46c-12 12-18 26-18 44v14l42 196h-270c-46 0-86 38-86 84l2 4h-2v82c0 12 2 22 6 32l130 300c12 30 42 52 78 52h384z"
        />
      </SvgIcon>
    );
  })
);

export const ThumbDown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ThumbDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896h172v-512h-172v512zM640 896c46 0 86-40 86-86v-426c0-24-10-44-26-60l-280-282-46 46c-12 12-18 26-18 44v14l42 196h-270c-46 0-86 38-86 84l2 4h-2v82c0 12 2 22 6 32l130 300c12 30 42 52 78 52h384z"
        />
      </SvgIcon>
    );
  })
);
