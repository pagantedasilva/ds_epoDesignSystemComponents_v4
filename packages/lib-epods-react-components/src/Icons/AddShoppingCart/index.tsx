import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddShoppingCart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M306 394c0-6 4-10 10-10h494v-86h-512c-46 0-84 40-84 86 0 14 4 28 10 40l58 106-154 324h-86v84h140c27.003-56.33 53.665-113.001 80-170 34.063-71.271 67.603-143.063 102-214h300c54.786 99.881 110.533 198.8 164 300l74-42-164-298c-14-26-42-44-74-44h-318l-38-70zM726 256c46 0 84-40 84-86s-38-84-84-84-86 38-86 84 40 86 86 86zM298 256c46 0 86-40 86-86s-40-84-86-84-84 38-84 84 38 86 84 86zM470 640v128h-128v86h128v128h84v-128h128v-86h-128v-128h-84z"
        />
      </SvgIcon>
    );
  })
);

export const AddShoppingCart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddShoppingCart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M306 394c0-6 4-10 10-10h494v-86h-512c-46 0-84 40-84 86 0 14 4 28 10 40l58 106-154 324h-86v84h140c27.003-56.33 53.665-113.001 80-170 34.063-71.271 67.603-143.063 102-214h300c54.786 99.881 110.533 198.8 164 300l74-42-164-298c-14-26-42-44-74-44h-318l-38-70zM726 256c46 0 84-40 84-86s-38-84-84-84-86 38-86 84 40 86 86 86zM298 256c46 0 86-40 86-86s-40-84-86-84-84 38-84 84 38 86 84 86zM470 640v128h-128v86h128v128h84v-128h128v-86h-128v-128h-84z"
        />
      </SvgIcon>
    );
  })
);
