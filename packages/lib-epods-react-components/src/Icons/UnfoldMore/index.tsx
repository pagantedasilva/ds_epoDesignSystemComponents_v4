import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'UnfoldMore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 248l136 136 60-60-196-196-196 196 60 60zM512 776l-136-136-60 60 196 196 196-196-60-60z"
        />
      </SvgIcon>
    );
  })
);

export const UnfoldMore = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'UnfoldMore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 248l136 136 60-60-196-196-196 196 60 60zM512 776l-136-136-60 60 196 196 196-196-60-60z"
        />
      </SvgIcon>
    );
  })
);
