import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'UnfoldLess'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M708 794l-196-196-196 196 60 60 136-136 136 136zM316 230l196 196 196-196-60-60-136 136-136-136z"
        />
      </SvgIcon>
    );
  })
);

export const UnfoldLess = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'UnfoldLess'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M708 794l-196-196-196 196 60 60 136-136 136 136zM316 230l196 196 196-196-60-60-136 136-136-136z"
        />
      </SvgIcon>
    );
  })
);
