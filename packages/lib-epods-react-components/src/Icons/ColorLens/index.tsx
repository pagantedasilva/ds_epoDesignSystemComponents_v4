import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ColorLens'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M746 512c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM618 682c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM406 682c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM278 512c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 896c212 0 384-154 384-342 0-118-96-212-214-212h-74c-36 0-64-28-64-64 0-16 6-30 16-42s16-28 16-44c0-36-28-64-64-64-212 0-384 172-384 384s172 384 384 384z"
        />
      </SvgIcon>
    );
  })
);

export const ColorLens = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ColorLens'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M746 512c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM618 682c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM406 682c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM278 512c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 896c212 0 384-154 384-342 0-118-96-212-214-212h-74c-36 0-64-28-64-64 0-16 6-30 16-42s16-28 16-44c0-36-28-64-64-64-212 0-384 172-384 384s172 384 384 384z"
        />
      </SvgIcon>
    );
  })
);
