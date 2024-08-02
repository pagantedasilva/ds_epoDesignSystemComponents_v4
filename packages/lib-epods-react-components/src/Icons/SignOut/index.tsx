import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignOut'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M725.333 682.667l-60.16-60.16 67.413-67.84h-348.587v-85.333h348.587l-67.413-67.413 60.16-60.587 170.667 170.667-170.667 170.667zM213.333 810.667h298.667v85.333h-298.667c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-46.933 38.4-85.333 85.333-85.333h298.667v85.333h-298.667v597.333z"
        />
      </SvgIcon>
    );
  })
);

export const SignOut = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignOut'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M725.333 682.667l-60.16-60.16 67.413-67.84h-348.587v-85.333h348.587l-67.413-67.413 60.16-60.587 170.667 170.667-170.667 170.667zM213.333 810.667h298.667v85.333h-298.667c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-46.933 38.4-85.333 85.333-85.333h298.667v85.333h-298.667v597.333z"
        />
      </SvgIcon>
    );
  })
);
