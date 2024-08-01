import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SortByAlpha'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M672 336h260v-68h-364v54l252 366h-250v68h354v-54zM212 442h166l-84 222zM260 756h70l192-488h-78l-40 104h-218l-40-104h-78zM438 198h198l-100-100zM638 826h-202l100 100z"
        />
      </SvgIcon>
    );
  })
);

export const SortByAlpha = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SortByAlpha'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M672 336h260v-68h-364v54l252 366h-250v68h354v-54zM212 442h166l-84 222zM260 756h70l192-488h-78l-40 104h-218l-40-104h-78zM438 198h198l-100-100zM638 826h-202l100 100z"
        />
      </SvgIcon>
    );
  })
);
