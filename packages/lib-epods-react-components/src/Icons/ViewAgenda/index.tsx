import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewAgenda'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 896c24 0 42-18 42-42v-256c0-24-18-44-42-44h-726c-24 0-42 20-42 44v256c0 24 18 42 42 42h726zM854 470c24 0 42-20 42-44v-256c0-24-18-42-42-42h-726c-24 0-42 18-42 42v256c0 24 18 44 42 44h726z"
        />
      </SvgIcon>
    );
  })
);

export const ViewAgenda = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewAgenda'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 896c24 0 42-18 42-42v-256c0-24-18-44-42-44h-726c-24 0-42 20-42 44v256c0 24 18 42 42 42h726zM854 470c24 0 42-20 42-44v-256c0-24-18-42-42-42h-726c-24 0-42 18-42 42v256c0 24 18 44 42 44h726z"
        />
      </SvgIcon>
    );
  })
);
