import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderColor'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M0 170h1024v-170h-1024v170zM884 852l-84-84-160 160 84 84c16 16 44 16 60 0l100-100c16-16 16-44 0-60zM758 726l-428-428h-160v160l428 428z"
        />
      </SvgIcon>
    );
  })
);

export const BorderColor = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderColor'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M0 170h1024v-170h-1024v170zM884 852l-84-84-160 160 84 84c16 16 44 16 60 0l100-100c16-16 16-44 0-60zM758 726l-428-428h-160v160l428 428z"
        />
      </SvgIcon>
    );
  })
);
