import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PregnantWoman'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 470v-172h-128v-212h-128v212h-84v300c0 70 58 128 128 128s128-58 128-128c50-20 84-70 84-128zM384 854c0 48 38 84 86 84s84-36 84-84-36-86-84-86-86 38-86 86z"
        />
      </SvgIcon>
    );
  })
);

export const PregnantWoman = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PregnantWoman'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 470v-172h-128v-212h-128v212h-84v300c0 70 58 128 128 128s128-58 128-128c50-20 84-70 84-128zM384 854c0 48 38 84 86 84s84-36 84-84-36-86-84-86-86 38-86 86z"
        />
      </SvgIcon>
    );
  })
);
