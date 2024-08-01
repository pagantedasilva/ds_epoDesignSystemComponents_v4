import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Limitation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M382.994 758.272h89.087v-427.008h208.896v-75.264h-297.983v502.272z"
        />
      </SvgIcon>
    );
  })
);

export const Limitation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Limitation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M382.994 758.272h89.087v-427.008h208.896v-75.264h-297.983v502.272z"
        />
      </SvgIcon>
    );
  })
);
