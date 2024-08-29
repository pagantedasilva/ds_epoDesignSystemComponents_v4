import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuClose'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 357.973l-60.16-59.307-213.76 213.333 213.76 213.333 60.16-59.307-151.893-154.027 151.893-154.027zM128 768h554.667v-85.333h-554.667v85.333zM128 469.333v85.333h426.667v-85.333h-426.667zM128 256v85.333h554.667v-85.333h-554.667z"
        />
      </SvgIcon>
    );
  })
);

export const MenuClose = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuClose'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 357.973l-60.16-59.307-213.76 213.333 213.76 213.333 60.16-59.307-151.893-154.027 151.893-154.027zM128 768h554.667v-85.333h-554.667v85.333zM128 469.333v85.333h426.667v-85.333h-426.667zM128 256v85.333h554.667v-85.333h-554.667z"
        />
      </SvgIcon>
    );
  })
);
