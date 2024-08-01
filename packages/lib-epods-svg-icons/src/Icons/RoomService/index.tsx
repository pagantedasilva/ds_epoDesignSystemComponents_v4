import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RoomService'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M590 692c166-34 294-176 306-350h-768c12 174 140 316 306 350-4 10-8 22-8 34 0 46 40 84 86 84s86-38 86-84c0-12-4-24-8-34zM86 298h852v-84h-852v84z"
        />
      </SvgIcon>
    );
  })
);

export const RoomService = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RoomService'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M590 692c166-34 294-176 306-350h-768c12 174 140 316 306 350-4 10-8 22-8 34 0 46 40 84 86 84s86-38 86-84c0-12-4-24-8-34zM86 298h852v-84h-852v84z"
        />
      </SvgIcon>
    );
  })
);
