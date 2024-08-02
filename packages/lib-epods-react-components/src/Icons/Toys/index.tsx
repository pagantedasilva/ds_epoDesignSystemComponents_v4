import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Toys'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 512c0-128-106-234-234-234s-236 106-236 234h470zM512 512c-128 0-234 106-234 234s106 236 234 236v-470zM512 512c128 0 234-106 234-234s-106-236-234-236v470zM512 512c0 128 106 234 234 234s236-106 236-234h-470z"
        />
      </SvgIcon>
    );
  })
);

export const Toys = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Toys'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 512c0-128-106-234-234-234s-236 106-236 234h470zM512 512c-128 0-234 106-234 234s106 236 234 236v-470zM512 512c128 0 234-106 234-234s-106-236-234-236v470zM512 512c0 128 106 234 234 234s236-106 236-234h-470z"
        />
      </SvgIcon>
    );
  })
);
