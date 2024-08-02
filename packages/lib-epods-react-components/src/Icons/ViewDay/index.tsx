import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewDay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 896h810v-128h-810v128zM854 682c24 0 42-18 42-42v-256c0-24-18-42-42-42h-726c-24 0-42 18-42 42v256c0 24 18 42 42 42h726zM86 128v128h810v-128h-810z"
        />
      </SvgIcon>
    );
  })
);

export const ViewDay = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewDay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 896h810v-128h-810v128zM854 682c24 0 42-18 42-42v-256c0-24-18-42-42-42h-726c-24 0-42 18-42 42v256c0 24 18 42 42 42h726zM86 128v128h810v-128h-810z"
        />
      </SvgIcon>
    );
  })
);
