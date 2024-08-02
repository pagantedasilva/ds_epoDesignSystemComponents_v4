import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalMall'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 470c118 0 214 94 214 212h-86c0-70-58-128-128-128s-128 58-128 128h-86c0-118 96-212 214-212zM512 896c-70 0-128-58-128-128h256c0 70-58 128-128 128zM810 768c46 0 86-40 86-86v-512c0-46-40-84-86-84h-596c-46 0-86 38-86 84v512c0 46 40 86 86 86h84c0 118 96 214 214 214s214-96 214-214h84z"
        />
      </SvgIcon>
    );
  })
);

export const LocalMall = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalMall'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 470c118 0 214 94 214 212h-86c0-70-58-128-128-128s-128 58-128 128h-86c0-118 96-212 214-212zM512 896c-70 0-128-58-128-128h256c0 70-58 128-128 128zM810 768c46 0 86-40 86-86v-512c0-46-40-84-86-84h-596c-46 0-86 38-86 84v512c0 46 40 86 86 86h84c0 118 96 214 214 214s214-96 214-214h84z"
        />
      </SvgIcon>
    );
  })
);
