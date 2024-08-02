import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DescriptionOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 938.667l256-256v-512c0-46.933-38.4-85.333-85.333-85.333h-512.427c-46.933 0-84.907 38.4-84.907 85.333v682.667c0 46.933 38.4 85.333 85.333 85.333h341.333zM682.667 512v-85.333h-341.333v85.333h341.333zM682.667 341.333v-85.333h-341.333v85.333h341.333zM256 170.667h512v469.333h-213.333v213.333h-298.667v-682.667z"
        />
      </SvgIcon>
    );
  })
);

export const DescriptionOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DescriptionOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 938.667l256-256v-512c0-46.933-38.4-85.333-85.333-85.333h-512.427c-46.933 0-84.907 38.4-84.907 85.333v682.667c0 46.933 38.4 85.333 85.333 85.333h341.333zM682.667 512v-85.333h-341.333v85.333h341.333zM682.667 341.333v-85.333h-341.333v85.333h341.333zM256 170.667h512v469.333h-213.333v213.333h-298.667v-682.667z"
        />
      </SvgIcon>
    );
  })
);
