import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Details'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896.002l-432-767.998h864l-432 767.998zM554.592 644.002l243.378-429.997h-243.378v429.997zM469.408 644.002v-429.997h-243.382l243.382 429.997z"
        />
      </SvgIcon>
    );
  })
);

export const Details = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Details'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896.002l-432-767.998h864l-432 767.998zM554.592 644.002l243.378-429.997h-243.378v429.997zM469.408 644.002v-429.997h-243.382l243.382 429.997z"
        />
      </SvgIcon>
    );
  })
);
