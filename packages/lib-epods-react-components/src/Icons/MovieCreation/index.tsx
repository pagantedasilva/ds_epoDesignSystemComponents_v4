import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MovieCreation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854h170v-598c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h44l84-172h128l-84 172h84l86-172h128l-86 172h86l86-172h128z"
        />
      </SvgIcon>
    );
  })
);

export const MovieCreation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MovieCreation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854h170v-598c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h44l84-172h128l-84 172h84l86-172h128l-86 172h86l86-172h128z"
        />
      </SvgIcon>
    );
  })
);
