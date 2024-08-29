import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RemoveShoppingCart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 256c46 0 86-40 86-86s-40-84-86-84-84 38-84 84 38 86 84 86zM664 470l-384 384h574c24 0 42-20 42-44 0-8-2-14-6-20l-152-276c-14-26-42-44-74-44zM316 384h216l-86 86h-100l-38-70-2-6c0-6 4-10 10-10zM970 54l-54-54-122 122c-16-22-40-36-68-36-46 0-86 38-86 84 0 28 14 54 36 70l-60 58h-318c-46 0-84 40-84 86 0 14 4 28 10 40l58 106-94 198-188 188 54 54z"
        />
      </SvgIcon>
    );
  })
);

export const RemoveShoppingCart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RemoveShoppingCart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 256c46 0 86-40 86-86s-40-84-86-84-84 38-84 84 38 86 84 86zM664 470l-384 384h574c24 0 42-20 42-44 0-8-2-14-6-20l-152-276c-14-26-42-44-74-44zM316 384h216l-86 86h-100l-38-70-2-6c0-6 4-10 10-10zM970 54l-54-54-122 122c-16-22-40-36-68-36-46 0-86 38-86 84 0 28 14 54 36 70l-60 58h-318c-46 0-84 40-84 86 0 14 4 28 10 40l58 106-94 198-188 188 54 54z"
        />
      </SvgIcon>
    );
  })
);
