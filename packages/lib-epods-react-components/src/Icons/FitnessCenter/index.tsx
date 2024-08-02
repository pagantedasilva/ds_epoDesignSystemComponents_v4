import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FitnessCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M878 390l60-62-90-90 60-62-60-60-62 60-90-90-62 60-60-60-62 60 152 152-366 366-152-152-60 62 60 60-60 62 90 90-60 62 60 60 62-60 90 90 62-60 60 60 62-60-152-152 366-366 152 152 60-62z"
        />
      </SvgIcon>
    );
  })
);

export const FitnessCenter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FitnessCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M878 390l60-62-90-90 60-62-60-60-62 60-90-90-62 60-60-60-62 60 152 152-366 366-152-152-60 62 60 60-60 62 90 90-60 62 60 60 62-60 90 90 62-60 60 60 62-60-152-152 366-366 152 152 60-62z"
        />
      </SvgIcon>
    );
  })
);
