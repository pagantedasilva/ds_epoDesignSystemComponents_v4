import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Home'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 170h-212v342h-128l426 384 426-384h-128v-342h-212v256h-172v-256z"
        />
      </SvgIcon>
    );
  })
);

export const Home = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Home'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 170h-212v342h-128l426 384 426-384h-128v-342h-212v256h-172v-256z"
        />
      </SvgIcon>
    );
  })
);
