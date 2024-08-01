import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WorkGroup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 470c100 0 300-50 300-150v-106h-256v106c0 64-34 112-84 148 14 2 28 2 40 2zM342 470c100 0 298-50 298-150v-106h-598v106c0 100 200 150 300 150zM342 554c-70 0-128 58-128 128s58 128 128 128 126-58 126-128-56-128-126-128zM682 554c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);

export const WorkGroup = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WorkGroup'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 470c100 0 300-50 300-150v-106h-256v106c0 64-34 112-84 148 14 2 28 2 40 2zM342 470c100 0 298-50 298-150v-106h-598v106c0 100 200 150 300 150zM342 554c-70 0-128 58-128 128s58 128 128 128 126-58 126-128-56-128-126-128zM682 554c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);
