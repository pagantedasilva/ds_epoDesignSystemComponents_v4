import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Eject'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 810l284-426h-568zM214 298h596v-84h-596v84z" />
      </SvgIcon>
    );
  })
);

export const Eject = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Eject'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 810l284-426h-568zM214 298h596v-84h-596v84z" />
      </SvgIcon>
    );
  })
);
