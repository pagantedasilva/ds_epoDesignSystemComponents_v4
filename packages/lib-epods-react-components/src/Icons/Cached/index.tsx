import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cached'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 512h128l-170-170-172 170h128c0 188 154 342 342 342 66 0 130-20 182-54l-62-62c-36 20-76 30-120 30-142 0-256-114-256-256zM810 682l172-170h-128c0-188-154-342-342-342-66 0-130 20-182 54l62 62c36-20 76-30 120-30 142 0 256 114 256 256h-128z"
        />
      </SvgIcon>
    );
  })
);

export const Cached = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cached'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 512h128l-170-170-172 170h128c0 188 154 342 342 342 66 0 130-20 182-54l-62-62c-36 20-76 30-120 30-142 0-256-114-256-256zM810 682l172-170h-128c0-188-154-342-342-342-66 0-130 20-182 54l62 62c36-20 76-30 120-30 142 0 256 114 256 256h-128z"
        />
      </SvgIcon>
    );
  })
);
