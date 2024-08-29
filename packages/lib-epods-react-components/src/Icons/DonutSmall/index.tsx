import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DonutSmall'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 390c42 12 66 44 80 80h304c-20-202-170-364-384-384v304zM634 554c-14 36-38 68-80 80v304c214-20 364-182 384-384h-304zM470 634c-42-18-86-66-86-122s44-104 86-122v-304c-214 22-384 204-384 426s170 404 384 426v-304z"
        />
      </SvgIcon>
    );
  })
);

export const DonutSmall = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DonutSmall'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 390c42 12 66 44 80 80h304c-20-202-170-364-384-384v304zM634 554c-14 36-38 68-80 80v304c214-20 364-182 384-384h-304zM470 634c-42-18-86-66-86-122s44-104 86-122v-304c-214 22-384 204-384 426s170 404 384 426v-304z"
        />
      </SvgIcon>
    );
  })
);
