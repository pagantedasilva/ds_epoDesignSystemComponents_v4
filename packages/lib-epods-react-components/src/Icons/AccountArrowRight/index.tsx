import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountArrowRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 682.667c0 94.293 76.373 170.667 170.667 170.667s170.667-76.373 170.667-170.667-76.373-170.667-170.667-170.667-170.667 76.373-170.667 170.667zM426.667 426.667c-188.587 0-341.333-76.373-341.333-170.667v-85.333h473.173c-2.133 14.080-3.84 28.16-3.84 42.667 0 69.973 28.16 133.547 74.24 180.053-56.747 20.907-126.293 33.28-202.24 33.28zM981.333 213.333l-128 128v-85.333h-170.667v-85.333h170.667v-85.333l128 128z"
        />
      </SvgIcon>
    );
  })
);

export const AccountArrowRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountArrowRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 682.667c0 94.293 76.373 170.667 170.667 170.667s170.667-76.373 170.667-170.667-76.373-170.667-170.667-170.667-170.667 76.373-170.667 170.667zM426.667 426.667c-188.587 0-341.333-76.373-341.333-170.667v-85.333h473.173c-2.133 14.080-3.84 28.16-3.84 42.667 0 69.973 28.16 133.547 74.24 180.053-56.747 20.907-126.293 33.28-202.24 33.28zM981.333 213.333l-128 128v-85.333h-170.667v-85.333h170.667v-85.333l128 128z"
        />
      </SvgIcon>
    );
  })
);
