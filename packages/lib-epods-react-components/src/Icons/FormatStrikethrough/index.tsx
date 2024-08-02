import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatStrikethrough'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 426v86h768v-86h-768zM214 854h596v-128h-212v-128h-172v128h-212v128zM426 214v128h172v-128h-172z"
        />
      </SvgIcon>
    );
  })
);

export const FormatStrikethrough = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatStrikethrough'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 426v86h768v-86h-768zM214 854h596v-128h-212v-128h-172v128h-212v128zM426 214v128h172v-128h-172z"
        />
      </SvgIcon>
    );
  })
);
