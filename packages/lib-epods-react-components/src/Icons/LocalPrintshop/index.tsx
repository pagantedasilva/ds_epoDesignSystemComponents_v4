import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPrintshop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 896v-170h-512v170h512zM810 512c24 0 44 18 44 42s-20 44-44 44-42-20-42-44 18-42 42-42zM682 214v212h-340v-212h340zM810 682c70 0 128-58 128-128v-256h-170v-170h-512v170h-170v256c0 70 58 128 128 128h596z"
        />
      </SvgIcon>
    );
  })
);

export const LocalPrintshop = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPrintshop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 896v-170h-512v170h512zM810 512c24 0 44 18 44 42s-20 44-44 44-42-20-42-44 18-42 42-42zM682 214v212h-340v-212h340zM810 682c70 0 128-58 128-128v-256h-170v-170h-512v170h-170v256c0 70 58 128 128 128h596z"
        />
      </SvgIcon>
    );
  })
);
