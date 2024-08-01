import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalMovies'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 640v86h-86v-86h86zM768 470v84h-86v-84h86zM768 298v86h-86v-86h86zM342 640v86h-86v-86h86zM342 470v84h-86v-84h86zM342 298v86h-86v-86h86zM768 896h86v-768h-86v86h-86v-86h-340v86h-86v-86h-86v768h86v-86h86v86h340v-86h86v86z"
        />
      </SvgIcon>
    );
  })
);

export const LocalMovies = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalMovies'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 640v86h-86v-86h86zM768 470v84h-86v-84h86zM768 298v86h-86v-86h86zM342 640v86h-86v-86h86zM342 470v84h-86v-84h86zM342 298v86h-86v-86h86zM768 896h86v-768h-86v86h-86v-86h-340v86h-86v-86h-86v768h86v-86h86v86h340v-86h86v86z"
        />
      </SvgIcon>
    );
  })
);
