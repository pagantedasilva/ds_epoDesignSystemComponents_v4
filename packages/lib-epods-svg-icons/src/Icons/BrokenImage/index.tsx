import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrokenImage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 536l128-128v-194c0-46-40-86-86-86h-596c-46 0-86 40-86 86v280l128-128 170 172 172-172zM896 810v-280l-128 128-170-172-172 172-170-172-128 130v194c0 46 40 86 86 86h596c46 0 86-40 86-86z"
        />
      </SvgIcon>
    );
  })
);

export const BrokenImage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrokenImage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 536l128-128v-194c0-46-40-86-86-86h-596c-46 0-86 40-86 86v280l128-128 170 172 172-172zM896 810v-280l-128 128-170-172-172 172-170-172-128 130v194c0 46 40 86 86 86h596c46 0 86-40 86-86z"
        />
      </SvgIcon>
    );
  })
);
