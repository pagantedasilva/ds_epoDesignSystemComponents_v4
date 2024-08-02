import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Speaker'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 512c70 0 128-58 128-128s-58-128-128-128-128 58-128 128 58 128 128 128zM512 170c118 0 214 96 214 214s-96 214-214 214-214-96-214-214 96-214 214-214zM512 854c-48 0-86-40-86-86s38-86 86-86c46 0 86 40 86 86s-40 86-86 86zM726 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-428c-46 0-84 38-84 84v684c0 46 38 84 84 84h428z"
        />
      </SvgIcon>
    );
  })
);

export const Speaker = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Speaker'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 512c70 0 128-58 128-128s-58-128-128-128-128 58-128 128 58 128 128 128zM512 170c118 0 214 96 214 214s-96 214-214 214-214-96-214-214 96-214 214-214zM512 854c-48 0-86-40-86-86s38-86 86-86c46 0 86 40 86 86s-40 86-86 86zM726 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-428c-46 0-84 38-84 84v684c0 46 38 84 84 84h428z"
        />
      </SvgIcon>
    );
  })
);
