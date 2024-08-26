import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GridOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 170h62l-62 62v-62zM598 170v148l-24 24h-148v-172h172zM342 426v148l-24 24h-148v-172h172zM342 170v172h-172v-172h172zM170 744v-62h62zM426 488v-62h62zM54 970l916-916-54-54-86 86h-660c-46 0-84 38-84 84v660l-86 86zM682 854v-172h172v172h-172zM342 854h-62l-86 84h660c46 0 84-38 84-84v-660l-84 86v62h-62l-86 84h148v172h-172v-148l-84 86v62h-62l-86 84h148v172h-172v-148l-84 86v62z"
        />
      </SvgIcon>
    );
  })
);

export const GridOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'GridOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 170h62l-62 62v-62zM598 170v148l-24 24h-148v-172h172zM342 426v148l-24 24h-148v-172h172zM342 170v172h-172v-172h172zM170 744v-62h62zM426 488v-62h62zM54 970l916-916-54-54-86 86h-660c-46 0-84 38-84 84v660l-86 86zM682 854v-172h172v172h-172zM342 854h-62l-86 84h660c46 0 84-38 84-84v-660l-84 86v62h-62l-86 84h148v172h-172v-148l-84 86v62h-62l-86 84h148v172h-172v-148l-84 86v62z"
        />
      </SvgIcon>
    );
  })
);
