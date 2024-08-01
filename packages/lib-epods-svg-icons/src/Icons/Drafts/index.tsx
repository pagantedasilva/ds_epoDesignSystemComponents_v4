import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Drafts'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 470l352 220-352 206-352-206zM938 682v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v426c0 30 16 60 40 74l386 226 386-226c24-14 40-44 40-74z"
        />
      </SvgIcon>
    );
  })
);

export const Drafts = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Drafts'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 470l352 220-352 206-352-206zM938 682v-426c0-46-38-86-84-86h-684c-46 0-84 40-84 86v426c0 30 16 60 40 74l386 226 386-226c24-14 40-44 40-74z"
        />
      </SvgIcon>
    );
  })
);
