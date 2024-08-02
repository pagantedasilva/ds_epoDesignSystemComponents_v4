import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dns'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 640c46 0 86 40 86 86s-40 84-86 84-84-38-84-84 38-86 84-86zM854 896c24 0 42-18 42-42v-256c0-24-18-44-42-44h-684c-24 0-42 20-42 44v256c0 24 18 42 42 42h684zM298 214c46 0 86 38 86 84s-40 86-86 86-84-40-84-86 38-84 84-84zM854 470c24 0 42-20 42-44v-256c0-24-18-42-42-42h-684c-24 0-42 18-42 42v256c0 24 18 44 42 44h684z"
        />
      </SvgIcon>
    );
  })
);

export const Dns = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dns'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 640c46 0 86 40 86 86s-40 84-86 84-84-38-84-84 38-86 84-86zM854 896c24 0 42-18 42-42v-256c0-24-18-44-42-44h-684c-24 0-42 20-42 44v256c0 24 18 42 42 42h684zM298 214c46 0 86 38 86 84s-40 86-86 86-84-40-84-86 38-84 84-84zM854 470c24 0 42-20 42-44v-256c0-24-18-42-42-42h-684c-24 0-42 18-42 42v256c0 24 18 44 42 44h684z"
        />
      </SvgIcon>
    );
  })
);
