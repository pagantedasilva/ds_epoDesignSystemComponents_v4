import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SmokingRooms'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M684 588c80 0 148-56 148-134v-70h-64v56c0 56-40 86-84 86h-66c-78 0-142 66-142 144s64 142 142 142v-64c-44 0-78-30-78-74s34-86 78-86h66zM804 694c80-38 134-120 134-214v-96h-64v96c0 96-74 172-170 172v64c44 0 78 36 78 80s-34 78-78 78v64c78 0 142-64 142-142 0-40-16-76-42-102zM768 342h64v-128h-64v128zM874 342h64v-128h-64v128zM86 342h640v-128h-640v128z"
        />
      </SvgIcon>
    );
  })
);

export const SmokingRooms = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SmokingRooms'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M684 588c80 0 148-56 148-134v-70h-64v56c0 56-40 86-84 86h-66c-78 0-142 66-142 144s64 142 142 142v-64c-44 0-78-30-78-74s34-86 78-86h66zM804 694c80-38 134-120 134-214v-96h-64v96c0 96-74 172-170 172v64c44 0 78 36 78 80s-34 78-78 78v64c78 0 142-64 142-142 0-40-16-76-42-102zM768 342h64v-128h-64v128zM874 342h64v-128h-64v128zM86 342h640v-128h-640v128z"
        />
      </SvgIcon>
    );
  })
);
