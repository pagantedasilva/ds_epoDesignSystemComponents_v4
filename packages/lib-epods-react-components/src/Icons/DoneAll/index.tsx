import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DoneAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M18 452l60 60 238-238-60-60zM948 786l62-60-512-512-240 238 62 60 178-178zM768 726l-270-272-60 60 270 272z"
        />
      </SvgIcon>
    );
  })
);

export const DoneAll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DoneAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M18 452l60 60 238-238-60-60zM948 786l62-60-512-512-240 238 62 60 178-178zM768 726l-270-272-60 60 270 272z"
        />
      </SvgIcon>
    );
  })
);
