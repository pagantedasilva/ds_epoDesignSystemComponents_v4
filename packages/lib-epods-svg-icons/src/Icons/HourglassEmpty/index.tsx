import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HourglassEmpty'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 534l170 170v150h-340v-150zM682 320l-170 170-170-170v-150h340v150zM256 938h512v-256l-170-170 170-170v-256h-512v256l170 170-170 170v256z"
        />
      </SvgIcon>
    );
  })
);

export const HourglassEmpty = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HourglassEmpty'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 534l170 170v150h-340v-150zM682 320l-170 170-170-170v-150h340v150zM256 938h512v-256l-170-170 170-170v-256h-512v256l170 170-170 170v256z"
        />
      </SvgIcon>
    );
  })
);
