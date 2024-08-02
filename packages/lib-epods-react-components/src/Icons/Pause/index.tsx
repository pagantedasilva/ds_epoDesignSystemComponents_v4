import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pause'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 810h170v-596h-170v596zM256 214v596h170v-596h-170z"
        />
      </SvgIcon>
    );
  })
);

export const Pause = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pause'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 810h170v-596h-170v596zM256 214v596h170v-596h-170z"
        />
      </SvgIcon>
    );
  })
);
