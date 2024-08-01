import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Bookshelf'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 896v-640h128v640h-128zM512 810.667l170.667-554.667 128 42.667-170.667 554.667-128-42.667zM213.333 810.667v-554.667h128v554.667h-128zM128 213.333v-85.333h768v85.333h-768z"
        />
      </SvgIcon>
    );
  })
);

export const Bookshelf = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Bookshelf'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 896v-640h128v640h-128zM512 810.667l170.667-554.667 128 42.667-170.667 554.667-128-42.667zM213.333 810.667v-554.667h128v554.667h-128zM128 213.333v-85.333h768v85.333h-768z"
        />
      </SvgIcon>
    );
  })
);
