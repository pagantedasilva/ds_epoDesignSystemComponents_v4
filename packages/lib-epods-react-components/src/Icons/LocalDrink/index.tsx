import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalDrink'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M782 682l18 172h-576l18-172h540zM512 214c70 0 128 58 128 128 0 86-128 230-128 230s-128-144-128-230c0-70 58-128 128-128zM128 938h768l-86-778c-6-42-40-74-84-74h-428c-44 0-78 32-84 74z"
        />
      </SvgIcon>
    );
  })
);

export const LocalDrink = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalDrink'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M782 682l18 172h-576l18-172h540zM512 214c70 0 128 58 128 128 0 86-128 230-128 230s-128-144-128-230c0-70 58-128 128-128zM128 938h768l-86-778c-6-42-40-74-84-74h-428c-44 0-78 32-84 74z"
        />
      </SvgIcon>
    );
  })
);
