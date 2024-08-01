import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsRun'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M422 198l-298 58 16 86 210-42 68 346-78-30v-146h-84v200l222 94c12 0 22 4 34 4 30 0 54-16 72-42l42-68c34-60 102-102 184-102v-86c-94 0-178 42-234 106l-26-128 90-84v-320h-86v256l-90 84zM576 790c-46 0-86 40-86 86s40 84 86 84 84-38 84-84-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);

export const DirectionsRun = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsRun'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M422 198l-298 58 16 86 210-42 68 346-78-30v-146h-84v200l222 94c12 0 22 4 34 4 30 0 54-16 72-42l42-68c34-60 102-102 184-102v-86c-94 0-178 42-234 106l-26-128 90-84v-320h-86v256l-90 84zM576 790c-46 0-86 40-86 86s40 84 86 84 84-38 84-84-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);
