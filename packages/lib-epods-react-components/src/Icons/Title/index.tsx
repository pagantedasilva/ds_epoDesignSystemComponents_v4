import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Title'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M214 854h596v-128h-234v-512h-128v512h-234v128z" />
      </SvgIcon>
    );
  })
);

export const Title = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Title'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M214 854h596v-128h-234v-512h-128v512h-234v128z" />
      </SvgIcon>
    );
  })
);
