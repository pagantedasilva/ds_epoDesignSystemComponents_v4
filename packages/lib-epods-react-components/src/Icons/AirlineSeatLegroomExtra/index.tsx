import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatLegroomExtra'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M974 288c18-32 2-72-30-88l-158-72-146 298h-298c-70 0-128 58-128 128v342h256v-256h150c32 0 62-18 76-48l144-298 48 22c32 14 70 2 86-28zM170 512c0-70 58-128 128-128h256v-86h-256c-118 0-212 96-212 214v384h84v-384z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatLegroomExtra = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatLegroomExtra'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M974 288c18-32 2-72-30-88l-158-72-146 298h-298c-70 0-128 58-128 128v342h256v-256h150c32 0 62-18 76-48l144-298 48 22c32 14 70 2 86-28zM170 512c0-70 58-128 128-128h256v-86h-256c-118 0-212 96-212 214v384h84v-384z"
        />
      </SvgIcon>
    );
  })
);
