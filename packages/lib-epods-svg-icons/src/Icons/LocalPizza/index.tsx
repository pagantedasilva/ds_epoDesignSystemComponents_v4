import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPizza'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 384c46 0 86 40 86 86s-40 84-86 84-86-38-86-84 40-86 86-86zM298 726c0-46 40-86 86-86s86 40 86 86-40 84-86 84-86-38-86-84zM512 938c152 0 290-66 384-170l-384-682-384 682c94 104 232 170 384 170z"
        />
      </SvgIcon>
    );
  })
);

export const LocalPizza = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPizza'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 384c46 0 86 40 86 86s-40 84-86 84-86-38-86-84 40-86 86-86zM298 726c0-46 40-86 86-86s86 40 86 86-40 84-86 84-86-38-86-84zM512 938c152 0 290-66 384-170l-384-682-384 682c94 104 232 170 384 170z"
        />
      </SvgIcon>
    );
  })
);
