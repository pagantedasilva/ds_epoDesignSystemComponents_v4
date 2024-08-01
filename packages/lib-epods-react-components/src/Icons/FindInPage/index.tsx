import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FindInPage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 470c0 70 58 128 128 128s128-58 128-128-58-128-128-128-128 58-128 128zM854 188l-164 164c22 34 36 74 36 118 0 118-96 212-214 212s-214-94-214-212 96-214 214-214c44 0 84 14 118 36l188-190c-14-10-30-16-50-16h-512c-46 0-86 38-86 84l2 684c0 46 38 84 84 84h342l256-256v-494z"
        />
      </SvgIcon>
    );
  })
);

export const FindInPage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FindInPage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 470c0 70 58 128 128 128s128-58 128-128-58-128-128-128-128 58-128 128zM854 188l-164 164c22 34 36 74 36 118 0 118-96 212-214 212s-214-94-214-212 96-214 214-214c44 0 84 14 118 36l188-190c-14-10-30-16-50-16h-512c-46 0-86 38-86 84l2 684c0 46 38 84 84 84h342l256-256v-494z"
        />
      </SvgIcon>
    );
  })
);
