import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Iso'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298h-214v64h214v-64zM810 214v596l-596-596h596zM234 704v-64h86v-86h64v86h86v64h-86v86h-64v-86h-86zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const Iso = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Iso'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298h-214v64h214v-64zM810 214v596l-596-596h596zM234 704v-64h86v-86h64v86h86v64h-86v86h-64v-86h-86zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
