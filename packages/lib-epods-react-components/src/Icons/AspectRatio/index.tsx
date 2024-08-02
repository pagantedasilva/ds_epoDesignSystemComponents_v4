import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AspectRatio'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 212v600h-768v-600h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768zM298 640v-128h-84v214h212v-86h-128zM810 512v-214h-212v86h128v128h84z"
        />
      </SvgIcon>
    );
  })
);

export const AspectRatio = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AspectRatio'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 212v600h-768v-600h768zM896 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-768c-46 0-86 40-86 86v596c0 46 40 86 86 86h768zM298 640v-128h-84v214h212v-86h-128zM810 512v-214h-212v86h128v128h84z"
        />
      </SvgIcon>
    );
  })
);
