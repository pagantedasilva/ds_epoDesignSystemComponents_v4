import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewCarousel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 768h170v-470h-170v470zM86 298v470h170v-470h-170zM298 214v640h428v-640h-428z"
        />
      </SvgIcon>
    );
  })
);

export const ViewCarousel = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewCarousel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 768h170v-470h-170v470zM86 298v470h170v-470h-170zM298 214v640h428v-640h-428z"
        />
      </SvgIcon>
    );
  })
);
