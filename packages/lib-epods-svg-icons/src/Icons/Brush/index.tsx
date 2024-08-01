import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Brush'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M884 826c16-16 16-44 0-60l-382-382-118 118 382 382c16 16 44 16 60 0zM298 426c70 0 128-58 128-128 0-94-76-170-170-170-64 0-130 34-170 86 36 0 84 28 84 84 0 70 58 128 128 128z"
        />
      </SvgIcon>
    );
  })
);

export const Brush = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Brush'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M884 826c16-16 16-44 0-60l-382-382-118 118 382 382c16 16 44 16 60 0zM298 426c70 0 128-58 128-128 0-94-76-170-170-170-64 0-130 34-170 86 36 0 84 28 84 84 0 70 58 128 128 128z"
        />
      </SvgIcon>
    );
  })
);
